"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { MessageCircleMore } from "lucide-react";

// The chat window's code is downloaded only when someone opens it.
const ChatPanel = dynamic(() => import("./ChatPanel"), { ssr: false });

/** Round button at the bottom right that opens the AI chat assistant. */
export default function ChatWidget({ services, phone }: { services: string[]; phone: string }) {
  const [open, setOpen] = useState(false);
  const [started, setStarted] = useState(false); // stays mounted after the first open, so the chat is kept
  const button = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        ref={button}
        type="button"
        onClick={() => {
          setStarted(true);
          setOpen(true);
        }}
        aria-label="Open chat assistant"
        aria-expanded={open}
        className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-violet-700 text-white flex items-center justify-center shadow-xl shadow-violet-900/30 hover:scale-105 hover:bg-violet-800 transition cursor-pointer"
      >
        <MessageCircleMore className="w-7 h-7" aria-hidden />
      </button>
      {started && (
        <ChatPanel
          open={open}
          services={services}
          phone={phone}
          onClose={() => {
            setOpen(false);
            button.current?.focus();
          }}
        />
      )}
    </>
  );
}
