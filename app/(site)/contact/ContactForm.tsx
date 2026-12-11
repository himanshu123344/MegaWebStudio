"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";
import { BUDGET_OPTIONS } from "@/lib/inquiries";

const fieldCls =
  "w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 transition";
const labelCls = "block text-sm font-semibold text-slate-700 mb-1.5";

/** A link like /contact?service=Website%20Designing%20-%20Basic preselects that option. */
function WithSearchParams({ services }: { services: string[] }) {
  const service = useSearchParams().get("service")?.slice(0, 150) ?? "";
  return <Form key={service} services={services} initialService={service} />;
}

// The page is static; the query string is only known in the browser, so the plain form renders until it is read.
export default function ContactForm({ services }: { services: string[] }) {
  return (
    <Suspense fallback={<Form services={services} initialService="" />}>
      <WithSearchParams services={services} />
    </Suspense>
  );
}

function Form({ services, initialService }: { services: string[]; initialService: string }) {
  const options = initialService && !services.includes(initialService) ? [initialService, ...services] : services;
  const empty = {
    name: "",
    email: "",
    phone: "",
    service: initialService,
    budget: BUDGET_OPTIONS[1],
    message: "",
    website: "", // honeypot
  };

  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source: "Contact Page" }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setStatus("idle");
        return;
      }
      setStatus("sent");
      setForm(empty);
    } catch {
      setError("Network error. Please check your connection and try again.");
      setStatus("idle");
    }
  };

  if (status === "sent") {
    return (
      <div className="py-12 text-center space-y-4" role="status">
        <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto" aria-hidden />
        <h2 className="font-display text-2xl font-bold text-slate-900">Inquiry Received!</h2>
        <p className="text-slate-600 max-w-md mx-auto">
          Thank you for contacting Meta Web Studio. Our team will get back to you within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="px-6 py-3 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 relative">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">Request a Free Quote</h2>
        <p className="mt-1 text-sm text-slate-500">Takes about 30 seconds. No obligation.</p>
      </div>
      {error && (
        <p role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          {error}
        </p>
      )}

      {/* Honeypot — hidden from people, bots tend to fill it */}
      <div aria-hidden className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className={labelCls}>Your Name *</label>
          <input id="name" required minLength={2} maxLength={120} autoComplete="name" value={form.name} onChange={set("name")} placeholder="Rahul Sharma" className={fieldCls} />
        </div>
        <div>
          <label htmlFor="phone" className={labelCls}>Phone / WhatsApp *</label>
          <input id="phone" required type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} placeholder="+91 98765 43210" className={fieldCls} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="service" className={labelCls}>What do you need? *</label>
          <select id="service" required value={form.service} onChange={set("service")} className={fieldCls}>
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
          <label htmlFor="email" className={labelCls}>
            Email <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input id="email" type="email" autoComplete="email" value={form.email} onChange={set("email")} placeholder="rahul@company.com" className={fieldCls} />
        </div>
      </div>

      <div>
        <label htmlFor="budget" className={labelCls}>
          Budget <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <select id="budget" value={form.budget} onChange={set("budget")} className={fieldCls}>
          {BUDGET_OPTIONS.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelCls}>
          Anything we should know? <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <textarea
          id="message"
          maxLength={5000}
          rows={4}
          value={form.message}
          onChange={set("message")}
          placeholder="A line or two about your business or idea is enough."
          className={`${fieldCls} resize-y`}
        />
      </div>

      <button
        disabled={status === "sending"}
        type="submit"
        className="w-full bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 text-white py-4 rounded-xl font-bold text-[15px] shadow-lg shadow-violet-600/25 hover:brightness-110 transition disabled:opacity-60 flex items-center justify-center gap-2"
      >
        {status === "sending" && <Loader2 className="w-4 h-4 animate-spin" aria-hidden />}
        {status === "sending" ? "Sending..." : "Get My Free Quote"}
      </button>
      <p className="text-xs text-slate-500 text-center">
        Only name and phone are required. We reply within 24 hours and never share your details.
      </p>
    </form>
  );
}
