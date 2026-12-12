import type { ChatMessage } from "./chat";
import { sseJson } from "./sse";

/**
 * Streams a chat reply from the Claude API as plain text chunks.
 * Uses the HTTP API directly, so no extra package is needed.
 * Server only: reads ANTHROPIC_API_KEY.
 */
const MODEL = process.env.CHAT_MODEL || "claude-opus-5-5";

type StreamEvent = {
  type: string;
  delta?: { type?: string; text?: string; stop_reason?: string | null };
  error?: { type?: string; message?: string };
};

export async function* streamClaude(system: string, messages: ChatMessage[], signal: AbortSignal): AsyncGenerator<string> {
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
    throw new Error(`Claude HTTP ${res.status} ${detail?.error?.type ?? ""} ${detail?.error?.message ?? ""}`.trim());
  }

  for await (const event of sseJson<StreamEvent>(res.body)) {
    if (event.type === "error") throw new Error(`Claude stream ${event.error?.type ?? ""} ${event.error?.message ?? ""}`.trim());
    if (event.type === "content_block_delta" && event.delta?.type === "text_delta" && event.delta.text) yield event.delta.text;
    if (event.type === "message_delta" && event.delta?.stop_reason === "refusal") throw new Error("Claude declined the message");
  }
}
