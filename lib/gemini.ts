import type { ChatMessage } from "./chat";
import { sseJson } from "./sse";

/** Streams a chat reply from the Google Gemini API as plain text chunks. Server only: reads GEMINI_API_KEY. */
const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

type Chunk = {
  candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] }; finishReason?: string }[];
  promptFeedback?: { blockReason?: string };
};

export async function* streamGemini(system: string, messages: ChatMessage[], signal: AbortSignal): AsyncGenerator<string> {
  const base = (process.env.GEMINI_BASE_URL || "https://generativelanguage.googleapis.com").replace(/\/+$/, "");
  const res = await fetch(`${base}/v1beta/models/${encodeURIComponent(MODEL)}:streamGenerateContent?alt=sse`, {
    method: "POST",
    signal,
    headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY ?? "" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
      generationConfig: { maxOutputTokens: 1500 }, // cost cap; replies are a few sentences
    }),
  });
  if (!res.ok || !res.body) {
    const detail = (await res.json().catch(() => null)) as { error?: { status?: string; message?: string } } | null;
    throw new Error(`Gemini HTTP ${res.status} ${detail?.error?.status ?? ""} ${detail?.error?.message ?? ""}`.trim());
  }

  for await (const chunk of sseJson<Chunk>(res.body)) {
    if (chunk.promptFeedback?.blockReason) throw new Error(`Gemini blocked the message: ${chunk.promptFeedback.blockReason}`);
    const candidate = chunk.candidates?.[0];
    for (const part of candidate?.content?.parts ?? []) if (part.text && !part.thought) yield part.text;
    const end = candidate?.finishReason;
    if (end && end !== "STOP" && end !== "MAX_TOKENS") throw new Error(`Gemini stopped: ${end}`);
  }
}
