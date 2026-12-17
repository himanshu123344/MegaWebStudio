"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowUp, Clock, FileText, IndianRupee, ShoppingBag, Smartphone, Sparkles, X } from "lucide-react";
import ContactForm from "@/app/(site)/contact/ContactForm";
import { CHAT_MAX_INPUT, CHAT_MAX_TURNS, type ChatMessage } from "@/lib/chat";
import type { SiteContent } from "@/lib/cms/docs/site";

/** Icons for the suggested questions, in order. The questions are edited in Admin → Content. */
const STARTER_ICONS = [IndianRupee, ShoppingBag, Clock, Smartphone];

/** Round brand mark used for the assistant in the header and beside its messages. */
function Avatar({ size = "w-8 h-8", icon = "w-4 h-4" }: { size?: string; icon?: string }) {
  return (
    <span className={`${size} shrink-0 rounded-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white flex items-center justify-center`}>
      <Sparkles className={icon} aria-hidden />
    </span>
  );
}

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
  text,
}: {
  open: boolean;
  services: string[];
  phone: string;
  onClose: () => void;
  text: SiteContent["chat"];
}) {
  const STARTERS = text.starters.filter(Boolean).map((t, i) => ({ icon: STARTER_ICONS[i % STARTER_ICONS.length], text: t }));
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
      className={`${open ? "flex" : "hidden"} fixed z-[55] inset-0 sm:inset-auto sm:bottom-5 sm:right-5 sm:w-[400px] sm:h-[min(640px,calc(100dvh-2.5rem))] flex-col overflow-hidden bg-white text-slate-900 sm:rounded-3xl sm:border sm:border-slate-200 shadow-2xl shadow-violet-950/25 motion-safe:animate-fade-up`}
    >
      <header className="relative flex items-center gap-3 overflow-hidden bg-gradient-to-r from-indigo-700 via-violet-700 to-fuchsia-700 px-4 py-4 text-white">
        <span className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-white/10" aria-hidden />
        {view === "quote" ? (
          <button type="button" onClick={() => setView("chat")} aria-label="Back to chat" className="relative -ml-1 rounded-lg p-2 hover:bg-white/15 cursor-pointer">
            <ArrowLeft className="w-5 h-5" aria-hidden />
          </button>
        ) : (
          <span className="relative">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25">
              <Sparkles className="h-5 w-5" aria-hidden />
            </span>
            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-violet-700" aria-hidden />
          </span>
        )}
        <div className="relative min-w-0 flex-1">
          <p className="font-display text-[17px] font-bold leading-tight">{view === "quote" ? "Get a free quote" : "Meta Web Studio Assistant"}</p>
          <p className="mt-0.5 text-xs text-white/80">{view === "quote" ? "Our team replies within 24 hours" : "Online · Answers in seconds"}</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close chat" className="relative -mr-1 rounded-lg p-2 hover:bg-white/15 cursor-pointer">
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
          <div
            ref={log}
            role="log"
            aria-live="polite"
            aria-busy={busy}
            data-native-scroll
            className="flex-1 space-y-4 overflow-y-auto overscroll-contain bg-slate-50 px-4 py-5 text-[15px] leading-relaxed"
          >
            <p className="text-center text-[11px] font-semibold uppercase tracking-wider text-slate-400">AI assistant · Replies may contain mistakes</p>
            <div className="flex items-end gap-2">
              <Avatar />
              <div className="max-w-[85%] rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <p className="font-semibold text-slate-900">{text.welcomeTitle}</p>
                <p className="mt-1 text-slate-600">{text.welcomeText}</p>
              </div>
            </div>
            {messages.map((m, i) =>
              m.role === "user" ? (
                <p
                  key={i}
                  className="ml-auto w-fit max-w-[85%] whitespace-pre-line break-words rounded-2xl rounded-br-md bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-white shadow-sm"
                >
                  {m.content}
                </p>
              ) : (
                <div key={i} className="flex items-end gap-2">
                  <Avatar />
                  <p className="w-fit max-w-[85%] whitespace-pre-line break-words rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-2.5 text-slate-800 shadow-sm">
                    {format(m.content, onNavigate)}
                  </p>
                </div>
              )
            )}
            {waiting && (
              <div className="flex items-end gap-2">
                <Avatar />
                <span className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3.5 shadow-sm" role="status" aria-label="Assistant is typing">
                  {[0, 150, 300].map((d) => (
                    <span key={d} className="h-2 w-2 rounded-full bg-violet-400 motion-safe:animate-bounce" style={{ animationDelay: `${d}ms` }} aria-hidden />
                  ))}
                </span>
              </div>
            )}
            {error && (
              <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm text-rose-700">
                {error}
              </p>
            )}
            {messages.length === 0 && !busy && (
              <div className="pl-10">
                <p className="mb-2 text-xs font-semibold text-slate-500">Popular questions</p>
                <div className="grid gap-2">
                  {STARTERS.map(({ icon: Icon, text }) => (
                    <button
                      key={text}
                      type="button"
                      onClick={() => send(text)}
                      className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-left text-sm font-semibold text-slate-700 shadow-sm transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-800 cursor-pointer"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700 transition group-hover:bg-violet-600 group-hover:text-white">
                        <Icon className="h-3.5 w-3.5" aria-hidden />
                      </span>
                      {text}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-slate-200 bg-white p-3">
            <button
              type="button"
              onClick={() => setView("quote")}
              className="mb-2.5 flex w-full items-center justify-center gap-2 rounded-xl border border-violet-200 bg-violet-50 py-2.5 text-sm font-bold text-violet-800 transition hover:bg-violet-100 cursor-pointer"
            >
              <FileText className="h-4 w-4" aria-hidden /> Get a free quote from our team
            </button>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-end gap-2 rounded-2xl border border-slate-300 bg-white p-1.5 transition focus-within:border-violet-600 focus-within:ring-4 focus-within:ring-violet-600/15"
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
                placeholder="Type your question..."
                className="flex-1 max-h-32 min-h-10 resize-none [field-sizing:content] bg-transparent px-2.5 py-2 text-base placeholder-slate-400 focus:outline-none"
              />
              <button type="submit" disabled={busy || !input.trim()} aria-label="Send message" className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white flex items-center justify-center shadow-md shadow-violet-600/30 transition hover:brightness-110 disabled:opacity-40 disabled:shadow-none cursor-pointer disabled:cursor-default">
                <ArrowUp className="w-5 h-5" aria-hidden />
              </button>
            </form>
            <p className="mt-2 text-[11px] text-slate-500 text-center">
              Please do not share passwords or payment details here. <Link href="/privacy-policy#chat" onClick={onNavigate} className="underline">Privacy</Link>
            </p>
          </div>
        </>
      )}
    </div>
  );
}
