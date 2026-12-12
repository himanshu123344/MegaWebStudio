"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowUp, X } from "lucide-react";
import ContactForm from "@/app/(site)/contact/ContactForm";
import { CHAT_MAX_INPUT, CHAT_MAX_TURNS, type ChatMessage } from "@/lib/chat";

const STARTERS = ["What does a website cost?", "I need an online store", "Website kitne din me banegi?"];

/** **bold** and [label](/path) only. Links that leave the site are shown as plain text. */
function format(text: string, onNavigate: () => void): ReactNode {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
    if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (!link) return <Fragment key={i}>{part}</Fragment>;
    if (!/^\/(?!\/)/.test(link[2])) return <Fragment key={i}>{link[1]}</Fragment>;
    return (
      <Link key={i} href={link[2]} onClick={onNavigate} className="font-semibold text-violet-700 underline underline-offset-2">
        {link[1]}
      </Link>
    );
  });
}

export default function ChatPanel({
  open,
  services,
  phone,
  onClose,
}: {
  open: boolean;
  services: string[];
  phone: string;
  onClose: () => void;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [view, setView] = useState<"chat" | "quote">("chat");
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open && view === "chat") field.current?.focus();
  }, [open, view]);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, error, view]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || busy) return;
    const history: ChatMessage[] = [...messages, { role: "user", content }];
    setMessages(history);
    setInput("");
    setError("");
    setBusy(true);
    let reply = "";
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-CHAT_MAX_TURNS) }),
      });
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "");
      }
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += value;
        setMessages([...history, { role: "assistant", content: reply.trimStart() }]);
      }
      if (!reply.trim()) throw new Error("");
    } catch (err) {
      const known = err instanceof Error && !(err instanceof TypeError) ? err.message : "";
      setError(known || `The assistant did not answer. Try again, use the quote form, or call ${phone}.`);
      // Put an unanswered question back in the box so it can be sent again.
      if (!reply) {
        setMessages(messages);
        setInput(content);
      }
    } finally {
      setBusy(false);
    }
  };

  // On phones the window covers the page, so following a link closes it.
  const onNavigate = () => {
    if (window.matchMedia("(max-width: 639px)").matches) onClose();
  };
  const waiting = busy && messages.at(-1)?.role === "user";
  const transcript = messages.map((m) => `${m.role === "user" ? "Visitor" : "Assistant"}: ${m.content}`).join("\n\n");

  return (
    <div
      role="dialog"
      aria-label="Chat assistant"
      hidden={!open}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      className={`${open ? "flex" : "hidden"} fixed z-[55] inset-0 sm:inset-auto sm:bottom-5 sm:right-5 sm:w-[390px] sm:h-[min(620px,calc(100dvh-2.5rem))] flex-col overflow-hidden bg-white text-slate-900 sm:rounded-2xl sm:border sm:border-slate-200 shadow-2xl shadow-slate-900/25`}
    >
      <header className="flex items-center gap-3 bg-slate-950 text-white px-4 py-3.5">
        {view === "quote" && (
          <button type="button" onClick={() => setView("chat")} aria-label="Back to chat" className="p-2 -ml-2 rounded-lg hover:bg-white/10 cursor-pointer">
            <ArrowLeft className="w-5 h-5" aria-hidden />
          </button>
        )}
        <div className="min-w-0 flex-1">
          <p className="font-display font-bold leading-tight">{view === "quote" ? "Get a free quote" : "Ask about your project"}</p>
          <p className="text-xs text-slate-300 mt-0.5">{view === "quote" ? "Himanshu replies within 24 hours" : "AI assistant, can make mistakes"}</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close chat" className="p-2 -mr-2 rounded-lg hover:bg-white/10 cursor-pointer">
          <X className="w-5 h-5" aria-hidden />
        </button>
      </header>

      {view === "quote" ? (
        <div className="flex-1 overflow-y-auto overscroll-contain p-5">
          <ContactForm
            services={services}
            compact
            idPrefix="chat-"
            source="Chat Assistant"
            message={transcript && `Chat before the enquiry:\n\n${transcript}`.slice(0, 5000)}
          />
          {transcript && <p className="mt-3 text-xs text-slate-500 text-center">Your chat is sent with the form, so you do not have to repeat yourself.</p>}
        </div>
      ) : (
        <>
          <div ref={log} role="log" aria-live="polite" aria-busy={busy} className="flex-1 overflow-y-auto overscroll-contain px-4 py-5 space-y-3 text-[15px] leading-relaxed">
            <p className="max-w-[88%] w-fit rounded-2xl rounded-bl-md bg-slate-100 px-4 py-2.5">
              Hi! Ask me about websites, apps, SEO or prices. Hindi, Hinglish ya English, jo aasan lage.
            </p>
            {messages.map((m, i) => (
              <p
                key={i}
                className={`max-w-[88%] w-fit whitespace-pre-line break-words rounded-2xl px-4 py-2.5 ${
                  m.role === "user" ? "ml-auto rounded-br-md bg-violet-700 text-white" : "rounded-bl-md bg-slate-100"
                }`}
              >
                {m.role === "user" ? m.content : format(m.content, onNavigate)}
              </p>
            ))}
            {waiting && <p className="w-fit rounded-2xl rounded-bl-md bg-slate-100 px-4 py-2.5 text-slate-500 motion-safe:animate-pulse">Typing…</p>}
            {error && (
              <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm text-rose-700">
                {error}
              </p>
            )}
            {messages.length === 0 && !busy && (
              <div className="flex flex-wrap gap-2 pt-1">
                {STARTERS.map((s) => (
                  <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-violet-200 px-3.5 py-2 text-sm font-semibold text-violet-700 hover:bg-violet-50 transition cursor-pointer">
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-slate-200 p-3">
            <button type="button" onClick={() => setView("quote")} className="mb-2.5 w-full rounded-xl bg-violet-50 py-2.5 text-sm font-bold text-violet-800 hover:bg-violet-100 transition cursor-pointer">
              Get a free quote
            </button>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-end gap-2"
            >
              <label htmlFor="chat-input" className="sr-only">Your message</label>
              {/* 16px text stops iPhones zooming in on focus */}
              <textarea
                id="chat-input"
                ref={field}
                rows={1}
                maxLength={CHAT_MAX_INPUT}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                placeholder="Type your question"
                className="flex-1 max-h-32 min-h-11 resize-none [field-sizing:content] rounded-xl border border-slate-300 px-3.5 py-2.5 text-base placeholder-slate-500 focus:outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-600/15"
              />
              <button type="submit" disabled={busy || !input.trim()} aria-label="Send message" className="w-11 h-11 shrink-0 rounded-xl bg-violet-700 text-white flex items-center justify-center hover:bg-violet-800 transition disabled:opacity-40 cursor-pointer disabled:cursor-default">
                <ArrowUp className="w-5 h-5" aria-hidden />
              </button>
            </form>
            <p className="mt-2 text-[11px] text-slate-500 text-center">
              Please do not share passwords or payment details. <Link href="/privacy-policy#chat" onClick={onNavigate} className="underline">Privacy</Link>
            </p>
          </div>
        </>
      )}
    </div>
  );
}
