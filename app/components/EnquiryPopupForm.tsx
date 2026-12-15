"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { safeService, trackEvent } from "@/lib/analytics";
import { TURNSTILE_SITE_KEY } from "@/lib/turnstile";
import { formName, Turnstile } from "@/app/(site)/contact/ContactForm";

const fieldCls =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/10";

/** Country codes for the phone field. India first; the UK is listed because the site takes enquiries from there. */
const CODES = [
  ["IN", "+91"],
  ["GB", "+44"],
  ["US", "+1"],
  ["AE", "+971"],
  ["AU", "+61"],
  ["CA", "+1"],
  ["SG", "+65"],
] as const;

const empty = { first: "", last: "", email: "", code: "IN +91", phone: "", company: "", service: "", message: "", nda: false, website: "" };

/** The form inside the "Enquiry Now" popup. Sends to the same endpoint as the contact page form. */
export default function EnquiryPopupForm({ services, source, submitLabel }: { services: string[]; source: string; submitLabel: string }) {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0); // remounts the Turnstile widget: its tokens are single-use
  const [touched, setTouched] = useState(false); // the security script loads only once someone uses the form
  const openedAt = useRef(0);
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target instanceof HTMLInputElement && e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    if (TURNSTILE_SITE_KEY && !token) {
      setError("Please complete the security check above the button.");
      return;
    }
    setStatus("sending");
    setError("");
    const code = form.code.split(" ")[1];
    const phone = form.phone.trim().startsWith("+") ? form.phone.trim() : `${code} ${form.phone.trim()}`;
    const extra = [form.company.trim() && `Company: ${form.company.trim()}`, form.nda && "Would like an NDA before sharing details."].filter(Boolean);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `${form.first} ${form.last}`.trim(),
          email: form.email,
          phone,
          service: form.service,
          budget: "",
          message: [form.message.trim(), extra.join("\n")].filter(Boolean).join("\n\n"),
          website: form.website,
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
      if (!form.website) trackEvent("generate_lead", { form_name: formName(source), service: safeService(form.service) });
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
      <div className="space-y-4 py-14 text-center" role="status">
        <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" aria-hidden />
        <h3 className="font-display text-2xl font-bold text-slate-900">Thanks, your message reached us!</h3>
        <p className="mx-auto max-w-sm text-slate-600">
          We will reply within 24 hours. If you added your email, a confirmation is on its way (check the spam folder just in case).
        </p>
        <button
          type="button"
          onClick={() => {
            openedAt.current = Date.now();
            setAttempt((n) => n + 1);
            setStatus("idle");
          }}
          className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  const id = (f: string) => `popup-${f}`;
  return (
    <form onSubmit={handleSubmit} onFocusCapture={() => setTouched(true)} className="relative space-y-3.5">
      {error && (
        <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
          {error}
        </p>
      )}

      {/* Honeypot: hidden from people, bots tend to fill it */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor={id("first")} className="sr-only">First name (required)</label>
          <input id={id("first")} required minLength={2} maxLength={60} autoComplete="given-name" value={form.first} onChange={set("first")} placeholder="First Name*" className={fieldCls} />
        </div>
        <div>
          <label htmlFor={id("last")} className="sr-only">Last name</label>
          <input id={id("last")} maxLength={60} autoComplete="family-name" value={form.last} onChange={set("last")} placeholder="Last Name" className={fieldCls} />
        </div>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor={id("email")} className="sr-only">Email address</label>
          <input id={id("email")} type="email" maxLength={200} autoComplete="email" value={form.email} onChange={set("email")} placeholder="Email Address" className={fieldCls} />
        </div>
        <div className="flex rounded-xl border border-slate-200 bg-white transition focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-500/10">
          <label htmlFor={id("code")} className="sr-only">Country code</label>
          <select
            id={id("code")}
            value={form.code}
            onChange={set("code")}
            autoComplete="tel-country-code"
            className="w-[5.5rem] shrink-0 rounded-l-xl border-r border-slate-200 bg-slate-50 pl-3 text-sm font-semibold text-slate-700 focus:outline-none"
          >
            {CODES.map(([c, n]) => (
              <option key={c} value={`${c} ${n}`}>
                {c} {n}
              </option>
            ))}
          </select>
          <label htmlFor={id("phone")} className="sr-only">Phone or WhatsApp number (required)</label>
          <input
            id={id("phone")}
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            value={form.phone}
            onChange={set("phone")}
            placeholder="Phone*"
            className="min-w-0 flex-1 rounded-r-xl bg-transparent px-3 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor={id("company")} className="sr-only">Company</label>
          <input id={id("company")} maxLength={120} autoComplete="organization" value={form.company} onChange={set("company")} placeholder="Company" className={fieldCls} />
        </div>
        <div>
          <label htmlFor={id("service")} className="sr-only">What do you need? (required)</label>
          <select id={id("service")} required value={form.service} onChange={set("service")} className={`${fieldCls} ${form.service ? "" : "text-slate-400"}`}>
            <option value="" disabled>
              What do you need?*
            </option>
            {services.map((s) => (
              <option key={s} className="text-slate-900">
                {s}
              </option>
            ))}
            <option className="text-slate-900">Other / Not sure</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={id("message")} className="sr-only">Message</label>
        <textarea
          id={id("message")}
          rows={4}
          maxLength={4000}
          value={form.message}
          onChange={set("message")}
          placeholder="Tell us a little about your project"
          className={`${fieldCls} resize-y`}
        />
      </div>

      <label className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-600">
        <input type="checkbox" checked={form.nda} onChange={set("nda")} className="mt-0.5 h-4 w-4 shrink-0 accent-violet-600" />
        I would like an NDA (non-disclosure agreement) before sharing my idea.
      </label>

      {touched && <Turnstile key={attempt} onToken={setToken} />}

      <button
        disabled={status === "sending"}
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 py-4 text-[15px] font-bold text-white shadow-lg shadow-violet-600/25 transition hover:brightness-110 disabled:opacity-60"
      >
        {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
        {status === "sending" ? "Sending..." : submitLabel}
      </button>
      <p className="text-center text-xs text-slate-500">We reply within 24 hours and never share your details.</p>
    </form>
  );
}
