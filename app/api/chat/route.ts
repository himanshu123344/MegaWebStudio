import { NextRequest, NextResponse } from "next/server";
import { CHAT_MAX_INPUT, CHAT_MAX_TURNS, type ChatMessage } from "@/lib/chat";
import { chatSystemPrompt } from "@/lib/chat-knowledge";
import { chatProvider, streamReply } from "@/lib/chat-provider";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { getSiteSettings } from "@/lib/site";

const PER_VISITOR = 20; // messages per 10 minutes
const PER_DAY = Number(process.env.CHAT_DAILY_LIMIT) || 300; // all visitors together: caps the bill
const MAX_REPLY = 6000;

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

/** Keep only well-formed recent messages, starting and ending with the visitor. */
function cleanMessages(input: unknown): ChatMessage[] {
  if (!Array.isArray(input)) return [];
  const messages = input.slice(-CHAT_MAX_TURNS).flatMap((m): ChatMessage[] => {
    const role = m?.role === "user" || m?.role === "assistant" ? (m.role as ChatMessage["role"]) : null;
    const content = typeof m?.content === "string" ? m.content.trim() : "";
    if (!role || !content) return [];
    return [{ role, content: content.slice(0, role === "user" ? CHAT_MAX_INPUT : MAX_REPLY) }];
  });
  while (messages[0]?.role === "assistant") messages.shift();
  return messages.at(-1)?.role === "user" ? messages : [];
}

export async function POST(req: NextRequest) {
  if (!chatProvider()) return fail("Chat is not available right now.", 503);
  // Only this site's own pages may use the assistant.
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return fail("Not allowed.", 403);

  const body = await req.json().catch(() => null);
  const messages = cleanMessages(body?.messages);
  if (!messages.length) return fail("Please type a message.", 400);

  if (!(await rateLimit(`chat:${clientIp(req)}`, PER_VISITOR, 10 * 60_000))) {
    return fail("That is a lot of messages. Please wait a few minutes, or use the quote form below.", 429);
  }
  if (!(await rateLimit("chat-all", PER_DAY, 24 * 60 * 60_000))) {
    return fail("The assistant has reached its limit for today. Please use the quote form below and you will get a reply within 24 hours.", 429);
  }

  const { contactPhone } = await getSiteSettings();
  const system = await chatSystemPrompt();
  const abort = new AbortController();
  const signal = AbortSignal.any([abort.signal, req.signal, AbortSignal.timeout(30_000)]);
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const text of streamReply(system, messages, signal)) controller.enqueue(encoder.encode(text));
      } catch (err) {
        if (!req.signal.aborted && !abort.signal.aborted) {
          console.error("[chat]", err instanceof Error ? err.message : err);
          controller.enqueue(encoder.encode(`\n\nSorry, I could not finish that reply. Please use the quote form below or call ${contactPhone}.`));
        }
      }
      try {
        controller.close();
      } catch {
        // The visitor already closed the connection.
      }
    },
    cancel() {
      abort.abort(); // stop paying for a reply nobody is reading
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store, no-transform", "X-Accel-Buffering": "no" },
  });
}
