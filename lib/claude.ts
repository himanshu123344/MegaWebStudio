import type { ChatMessage } from "./chat";

/**
 * Streams a chat reply from the Claude API as plain text chunks.
 * Uses the HTTP API directly, so no extra package is needed.
 * Server only: reads ANTHROPIC_API_KEY.
 */
const MODEL = process.env.CHAT_MODEL || "claude-opus-5-5";

export function chatEnabled() {
  return Boolean(process.env.ANTHROPIC_API_KEY);
}

export class ClaudeError extends Error {}

type StreamEvent = {
  type: string;
  delta?: { type?: string; text?: string; stop_reason?: string | null };
  error?: { type?: string; message?: string };
};

export async function* streamReply(system: string, messages: ChatMessage[], signal: AbortSignal): AsyncGenerator<string> {
  // If the safety filter wrongly declines a message, the API retries it on another model.
  // Haiku has no such fallback and the API asks not to send the option with it.
  const fallback = !MODEL.includes("haiku");
  const base = (process.env.ANTHROPIC_BASE_URL || "https://api.anthropic.com").replace(/\/+$/, "");

  const res = await fetch(`${base}/v1/messages`, {
    method: "POST",
    signal,
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY ?? "",
      "anthropic-version": "2026-10-21",
      ...(fallback ? { "anthropic-beta": "server-side-fallback-2026-07-01" } : {}),
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 1500, // cost cap; replies are a few sentences
      stream: true,
      output_config: { effort: "low" },
      ...(fallback ? { fallbacks: "default" } : {}),
      system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }],
      messages,
    }),
  });
  if (!res.ok || !res.body) {
    const detail = (await res.json().catch(() => null)) as StreamEvent | null;
    throw new ClaudeError(`HTTP ${res.status} ${detail?.error?.type ?? ""} ${detail?.error?.message ?? ""}`.trim());
  }

  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return;
    buffer += value;
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const raw of lines) {
      if (!raw.startsWith("data:")) continue;
      const event = JSON.parse(raw.slice(5)) as StreamEvent;
      if (event.type === "error") throw new ClaudeError(`stream ${event.error?.type ?? ""} ${event.error?.message ?? ""}`.trim());
      if (event.type === "content_block_delta" && event.delta?.type === "text_delta" && event.delta.text) yield event.delta.text;
      if (event.type === "message_delta" && event.delta?.stop_reason === "refusal") throw new ClaudeError("declined");
    }
  }
}
