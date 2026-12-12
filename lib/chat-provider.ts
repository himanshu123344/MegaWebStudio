import type { ChatMessage } from "./chat";
import { streamClaude } from "./claude";
import { streamGemini } from "./gemini";

/** The AI service behind the chat: whichever key is set. Gemini is used when both are. Null hides the chat. */
export function chatProvider(): "gemini" | "claude" | null {
  if (process.env.GEMINI_API_KEY) return "gemini";
  if (process.env.ANTHROPIC_API_KEY) return "claude";
  return null;
}

export async function* streamReply(system: string, messages: ChatMessage[], signal: AbortSignal): AsyncGenerator<string> {
  const stream = chatProvider() === "gemini" ? streamGemini : streamClaude;
  let replied = false;
  for await (const text of stream(system, messages, signal)) {
    replied ||= text.trim() !== "";
    yield text;
  }
  if (!replied) throw new Error("empty reply");
}
