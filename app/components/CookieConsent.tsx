"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
import { onOpenCookieSettings, parseConsent, readConsentRaw, saveConsent, subscribeConsent } from "@/lib/consent";

const btn = "inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2";
const btnPrimary = `${btn} bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 text-white shadow-lg shadow-violet-600/20 hover:brightness-110`;
const btnOutline = `${btn} border border-slate-300 bg-white text-slate-800 hover:bg-slate-50`;

const CATEGORIES = [
  {
    key: "necessary",
    title: "Strictly necessary",
    desc: "Needed for the site to work: remembering this choice, security checks on forms and the admin login. Always on.",
  },
  {
    key: "analytics",
    title: "Analytics",
    desc: "Google Analytics, through Google Tag Manager. Shows which pages are visited, so we can improve the site. No data is sold.",
  },
  {
    key: "marketing",
    title: "Marketing",
    desc: "Ad measurement tags such as Meta Pixel or Google Ads, used to see whether ads bring visitors. Also lets the site offer push notifications, which need a separate yes. Off unless you allow it.",
  },
] as const;

function Toggle({ checked, disabled, onChange, labelledBy }: { checked: boolean; disabled?: boolean; onChange?: (v: boolean) => void; labelledBy: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelledBy}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 disabled:cursor-not-allowed ${
        checked ? "bg-gradient-to-r from-violet-600 to-fuchsia-500" : "bg-slate-300"
      } ${disabled ? "opacity-60" : ""}`}
    >
      <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-5" : "translate-x-0.5"}`} />
    </button>
  );
}

/** Cookie banner + preferences dialog. Nothing that tracks is loaded until the visitor allows it. */
export default function CookieConsent() {
  const raw = useSyncExternalStore(subscribeConsent, readConsentRaw, () => null);
  const consent = raw === null ? null : parseConsent(raw);
  const decided = raw === null || consent !== null; // raw === null: server render, show nothing yet

  const [dialogOpen, setDialogOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const ids = useId();

  const openDialog = () => {
    const c = parseConsent(readConsentRaw());
    setAnalytics(c?.analytics ?? false);
    setMarketing(c?.marketing ?? false);
    returnFocus.current = document.activeElement as HTMLElement | null;
    setDialogOpen(true);
  };
  const openRef = useRef(openDialog);
  useEffect(() => {
    openRef.current = openDialog;
  });

  // Footer "Cookie Settings" link.
  useEffect(() => onOpenCookieSettings(() => openRef.current()), []);

  // Dialog: focus the first control, keep Tab inside, close on Escape.
  useEffect(() => {
    if (!dialogOpen) return;
    const el = dialogRef.current;
    const focusables = () => Array.from(el?.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]") ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDialogOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const list = focusables();
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      returnFocus.current?.focus?.();
    };
  }, [dialogOpen]);

  const choose = (a: boolean, m: boolean) => {
    setDialogOpen(false);
    saveConsent({ analytics: a, marketing: m });
  };

  return (
    <>
      {!decided && !dialogOpen && (
        <section
          aria-label="Cookie consent"
          className="fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:left-5 sm:bottom-5 sm:max-w-md animate-fade-up"
        >
          <div className="rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-2xl shadow-slate-900/15 backdrop-blur">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-white">
                <Cookie className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">Cookies, your choice</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  We use analytics cookies to see how the site is used, and marketing cookies only if you allow them. Nothing that tracks you loads
                  until you choose.{" "}
                  <Link href="/privacy-policy#cookies" className="font-semibold text-violet-700 underline underline-offset-2">
                    Read more about cookies
                  </Link>
                </p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
              <button type="button" onClick={() => choose(false, false)} className={btnOutline}>
                Reject All
              </button>
              <button type="button" onClick={openDialog} className={btnOutline}>
                Customize
              </button>
              <button type="button" onClick={() => choose(true, true)} className={`${btnPrimary} col-span-2 sm:col-span-1`}>
                Accept All
              </button>
            </div>
          </div>
        </section>
      )}

      {dialogOpen && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/50 p-3 backdrop-blur-sm sm:items-center" onClick={() => setDialogOpen(false)}>
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            data-native-scroll
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-7 animate-menu-in"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id={titleId} className="font-display text-xl font-bold text-slate-900">
                Cookie settings
              </h2>
              <button
                type="button"
                onClick={() => setDialogOpen(false)}
                aria-label="Close cookie settings"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">Choose what this site may use. You can change this any time from &ldquo;Cookie Settings&rdquo; in the footer.</p>

            <ul className="mt-5 space-y-3">
              {CATEGORIES.map((c) => {
                const labelId = `${ids}-${c.key}`;
                const value = c.key === "necessary" ? true : c.key === "analytics" ? analytics : marketing;
                const set = c.key === "analytics" ? setAnalytics : c.key === "marketing" ? setMarketing : undefined;
                return (
                  <li key={c.key} className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 p-4">
                    <div>
                      <p id={labelId} className="font-bold text-slate-900">
                        {c.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{c.desc}</p>
                    </div>
                    <Toggle checked={value} disabled={c.key === "necessary"} onChange={set} labelledBy={labelId} />
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
              <button type="button" onClick={() => choose(false, false)} className={btnOutline}>
                Reject All
              </button>
              <button type="button" onClick={() => choose(analytics, marketing)} className={btnOutline}>
                Save Choices
              </button>
              <button type="button" onClick={() => choose(true, true)} className={btnPrimary}>
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
