"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Bell, X } from "lucide-react";
import { parseConsent, readConsentRaw, subscribeConsent } from "@/lib/consent";
import { canAskForPush, dismissPush, resumePush, stopPush, subscribeToPush } from "@/lib/push";

const WAIT_MS = 30_000;
const SECOND_PAGE_WAIT_MS = 1_000; // let the new page appear first
const FIRST_PAGE_KEY = "mws_first_page";

/** The first page seen in this tab, so a second page is noticed after a full page load too. */
function firstPage(pathname: string) {
  try {
    const saved = sessionStorage.getItem(FIRST_PAGE_KEY);
    if (saved) return saved;
    sessionStorage.setItem(FIRST_PAGE_KEY, pathname);
  } catch {
    /* storage blocked: the 30 second wait still works */
  }
  return pathname;
}

/**
 * Small box that offers push notifications after 30 seconds or on the second page.
 * Shown only to visitors who allowed marketing cookies. The browser's own popup appears only after "Yes".
 */
export default function PushPrompt() {
  const consent = parseConsent(useSyncExternalStore(subscribeConsent, readConsentRaw, () => ""));
  const decided = consent !== null;
  const allowed = consent?.marketing === true;
  const pathname = usePathname();
  const first = useRef<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (allowed) resumePush();
    else if (decided) stopPush().catch(() => {}); // tried again on the next page load
  }, [allowed, decided]);

  useEffect(() => {
    if (!allowed || !canAskForPush()) return;
    first.current ??= firstPage(pathname);
    const timer = setTimeout(() => setOpen(canAskForPush()), first.current === pathname ? WAIT_MS : SECOND_PAGE_WAIT_MS);
    return () => clearTimeout(timer);
  }, [allowed, pathname]);

  if (!open || !allowed) return null;

  const dismiss = () => {
    dismissPush();
    setOpen(false);
  };

  return (
    <section
      aria-label="Push notifications"
      className="fixed bottom-3 left-3 right-[5.5rem] z-50 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-900/15 animate-fade-up sm:bottom-5 sm:left-5 sm:right-auto sm:w-[22rem]"
    >
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
          <Bell className="h-5 w-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-sm font-bold text-slate-900">Get updates from Meta Web Studio?</h2>
          <p className="mt-1 text-sm text-slate-600">You can turn them off any time.</p>
        </div>
        <button type="button" onClick={dismiss} aria-label="Close" className="-mr-1.5 -mt-1.5 rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900">
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            subscribeToPush().catch(() => {});
          }}
          className="flex-1 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-violet-800"
        >
          Yes
        </button>
        <button type="button" onClick={dismiss} className="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-800 transition hover:bg-slate-50">
          No thanks
        </button>
      </div>
    </section>
  );
}
