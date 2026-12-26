"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { trackLead } from "@/lib/analytics";
import { BUDGET_OPTIONS } from "@/lib/inquiries";
import { takeService } from "@/lib/contact-preselect";
import { TURNSTILE_SITE_KEY } from "@/lib/turnstile";

const fieldCls =
  "w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 transition";
const labelCls = "block text-sm font-semibold text-slate-700 mb-1.5";

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

/** Cloudflare Turnstile widget. Renders nothing until NEXT_PUBLIC_TURNSTILE_SITE_KEY is set. */
export function Turnstile({ onToken }: { onToken: (token: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const cb = useRef(onToken);
  useEffect(() => {
    cb.current = onToken;
  });

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !box.current) return;
    let id: string | undefined;
    let cancelled = false;
    const render = () => {
      if (cancelled || !box.current || !window.turnstile) return;
      id = window.turnstile.render(box.current, {
        sitekey: TURNSTILE_SITE_KEY,
        // The flexible widget needs 300px. On narrow phones it would push the page sideways.
        size: box.current.clientWidth < 300 ? "compact" : "flexible",
        theme: "light",
        callback: (t: string) => cb.current(t),
        "expired-callback": () => cb.current(""),
        "error-callback": () => cb.current(""),
      });
    };
    if (window.turnstile) {
      render();
    } else {
      let script = document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_SRC}"]`);
      if (!script) {
        script = document.createElement("script");
        script.src = TURNSTILE_SRC;
        script.async = true;
        document.head.appendChild(script);
      }
      script.addEventListener("load", render);
    }
    return () => {
      cancelled = true;
      if (id && window.turnstile) window.turnstile.remove(id);
    };
  }, []);

  if (!TURNSTILE_SITE_KEY) return null;
  return <div ref={box} className="min-h-[65px]" aria-label="Security check" />;
}

/** Form name for analytics, from the source shown in the admin panel. */
export function formName(source: string) {
  if (source.startsWith("Offer")) return "offer";
  if (source === "Home Page") return "home_enquiry";
  if (source === "Enquiry Popup") return "enquiry_popup";
  if (source === "Chat Assistant") return "chat_quote";
  return "contact";
}

type FormOptions = {
  services: string[];
  compact?: boolean; // home page: no budget or message field
  source?: string; // shown in Admin > Inquiries and in the notification email
  title?: string; // empty hides the heading (the enquiry popup has its own)
  submitLabel?: string;
  message?: string; // sent as the message when the form has no message field (the chat transcript)
  idPrefix?: string; // keeps field ids unique when two forms are on one page
  askMessage?: boolean; // shows the message box even on a compact form
  askWebsite?: boolean; // adds a "Website URL" field (sent as the first line of the message; "website" is the honeypot)
  accent?: "brand" | "blue"; // submit button colour: the site gradient, or the home page blue
  preselect?: boolean; // the /contact form: picks up a service chosen on a ContactLink, or from an old ?service= link
};

/** Reads a legacy ?service= (or ?plan= / ?package=) value, then removes it from the address bar. */
function takeLegacyParam(): string {
  const params = new URLSearchParams(window.location.search);
  const keys = ["service", "plan", "package"].filter((k) => params.has(k));
  if (keys.length === 0) return "";
  const value = params.get(keys[0])?.slice(0, 150) ?? "";
  keys.forEach((k) => params.delete(k));
  const rest = params.toString();
  window.history.replaceState(window.history.state, "", window.location.pathname + (rest ? `?${rest}` : "") + window.location.hash);
  return value;
}

export default function ContactForm({
  services,
  compact = false,
  source = "Contact Page",
  title = "Request a Free Quote",
  submitLabel = "Get My Free Quote",
  message,
  idPrefix = "",
  askWebsite = false,
  askMessage = false,
  accent = "brand",
  preselect = false,
}: FormOptions) {
  const id = (field: string) => `${idPrefix}${field}`;
  const empty = {
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: compact ? "" : BUDGET_OPTIONS[0],
    message: "",
    siteUrl: "",
    website: "", // honeypot
  };

  const [form, setForm] = useState(empty);
  // A pre-selected service that is not in the list (e.g. "Project like LuxeCart") is added to the top of it.
  const options = form.service && !services.includes(form.service) ? [form.service, ...services] : services;
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0); // remounts the Turnstile widget: its tokens are single-use
  // On the home page the security script waits until someone uses the form, so it never slows the first load.
  const [touched, setTouched] = useState(!compact);
  const openedAt = useRef(0);
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);
  useEffect(() => {
    if (!preselect) return;
    const legacy = takeLegacyParam();
    const stored = takeService();
    const service = legacy || stored;
    if (!service) return;
    // The page is static, so the choice is only known in the browser, after hydration: a one-time read.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm((f) => ({ ...f, service }));
  }, [preselect]);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    if (TURNSTILE_SITE_KEY && !token) {
      setError("Please complete the security check below the form.");
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const { siteUrl, ...fields } = form;
      const text = form.message || message || "";
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
          message: siteUrl.trim() ? `Website: ${siteUrl.trim()}${text ? `\n\n${text}` : ""}` : text,
          source,
          page: window.location.href,
          elapsed: Date.now() - openedAt.current,
          turnstileToken: token,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again, or call or WhatsApp us directly.");
        setStatus("idle");
        setToken("");
        setAttempt((n) => n + 1);
        return;
      }
      // The server has accepted the enquiry. A filled honeypot means a bot, which it accepts but does not save.
      if (!form.website) trackLead(formName(source), form.service);
      setStatus("sent");
      setForm(empty);
      setToken("");
    } catch {
      setError("Network error. Please check your connection and try again.");
      setStatus("idle");
      setToken("");
      setAttempt((n) => n + 1);
    }
  };

  if (status === "sent") {
    return (
      <div className="py-12 text-center space-y-4" role="status">
        <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto" aria-hidden />
        <h2 className="font-display text-2xl font-bold text-slate-900">Thanks, your message reached us!</h2>
        <p className="text-slate-600 max-w-md mx-auto">
          We will reply within 24 hours. If you added your email, a confirmation is on its way (check the spam folder just in case).
        </p>
        <button
          type="button"
          onClick={() => {
            openedAt.current = Date.now();
            setAttempt((n) => n + 1);
            setStatus("idle");
          }}
          className="px-6 py-3 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} onFocusCapture={() => setTouched(true)} className="space-y-5 relative">
      {title && (
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">{title}</h2>
          <p className="mt-1 text-sm text-slate-500">Takes about 30 seconds. No obligation.</p>
        </div>
      )}
      {error && (
        <p role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          {error}
        </p>
      )}

      {/* Honeypot — hidden from people, bots tend to fill it */}
      <div aria-hidden className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={id("name")} className={labelCls}>Your Name *</label>
          <input id={id("name")} required minLength={2} maxLength={120} autoComplete="name" value={form.name} onChange={set("name")} placeholder="Rahul Sharma" className={fieldCls} />
        </div>
        <div>
          <label htmlFor={id("phone")} className={labelCls}>Phone / WhatsApp *</label>
          <input id={id("phone")} required type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} placeholder="+91 98765 43210" className={fieldCls} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={id("service")} className={labelCls}>What do you need? *</label>
          <select id={id("service")} required value={form.service} onChange={set("service")} className={fieldCls}>
            <option value="" disabled>
              Select a service
            </option>
            {options.map((s) => (
              <option key={s}>{s}</option>
            ))}
            <option>Other / Not sure</option>
          </select>
        </div>
        <div>
          <label htmlFor={id("email")} className={labelCls}>
            Email <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input id={id("email")} type="email" autoComplete="email" value={form.email} onChange={set("email")} placeholder="rahul@company.com" className={fieldCls} />
        </div>
      </div>

      {askWebsite && (
      <div>
        <label htmlFor={id("siteUrl")} className={labelCls}>
          Website URL <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <input
          id={id("siteUrl")}
          type="text"
          inputMode="url"
          autoComplete="url"
          maxLength={300}
          value={form.siteUrl}
          onChange={set("siteUrl")}
          placeholder="yourbusiness.com"
          className={fieldCls}
        />
      </div>
      )}

      {!compact && (
      <div>
        <label htmlFor={id("budget")} className={labelCls}>
          Budget or plan <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <select id={id("budget")} value={form.budget} onChange={set("budget")} className={fieldCls}>
          {BUDGET_OPTIONS.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </div>
      )}

      {(!compact || askMessage) && (
      <div>
        <label htmlFor={id("message")} className={labelCls}>
          Anything we should know? <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <textarea
          id={id("message")}
          maxLength={5000}
          rows={4}
          value={form.message}
          onChange={set("message")}
          placeholder="A line or two about your business or idea is enough."
          className={`${fieldCls} resize-y`}
        />
      </div>
      )}

      {touched && <Turnstile key={attempt} onToken={setToken} />}

      <button
        disabled={status === "sending"}
        type="submit"
        className={`w-full ${accent === "blue" ? "bg-gradient-to-r from-blue-600 to-indigo-600 shadow-blue-600/25" : "bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 shadow-violet-600/25"} text-white py-4 rounded-xl font-bold text-[15px] shadow-lg hover:brightness-110 transition disabled:opacity-60 flex items-center justify-center gap-2`}
      >
        {status === "sending" && <Loader2 className="w-4 h-4 animate-spin" aria-hidden />}
        {status === "sending" ? "Sending..." : submitLabel}
      </button>
      <p className="text-xs text-slate-500 text-center">
        Only name, phone and service are required. We reply within 24 hours and never share your details.
      </p>
    </form>
  );
}
