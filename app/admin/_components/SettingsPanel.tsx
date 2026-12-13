"use client";

import { useEffect, useState } from "react";
import { Loader2, Plus, X } from "lucide-react";
import type { SiteSettingsData } from "@/lib/site";
import type { PanelProps } from "./AdminDashboard";
import { api, cardCls, inputCls, labelCls, primaryBtn, UnauthorizedError } from "./ui";

const SOCIALS = [
  ["linkedin", "LinkedIn"],
  ["upwork", "Upwork profile"],
  ["fiverr", "Fiverr profile"],
  ["behance", "Behance"],
  ["instagram", "Instagram"],
  ["facebook", "Facebook"],
  ["twitter", "X (Twitter)"],
  ["youtube", "YouTube"],
] as const;

const TEXT_FIELDS: { key: keyof SiteSettingsData; label: string; wide?: boolean; area?: boolean; hint?: string }[] = [
  { key: "siteName", label: "Site name" },
  { key: "headerCtaText", label: "Header button text" },
  { key: "tagline", label: "Tagline", wide: true },
  { key: "footerAbout", label: "Footer / about text", wide: true, area: true },
  { key: "contactEmail", label: "Contact email" },
  { key: "contactPhone", label: "Contact phone" },
  { key: "whatsappNumber", label: "WhatsApp number", hint: "Digits with country code, e.g. 919876543210. Leave empty to hide the WhatsApp button." },
];

export default function SettingsPanel({ flash, onUnauthorized }: PanelProps) {
  const [form, setForm] = useState<SiteSettingsData | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api<{ settings: SiteSettingsData }>("/api/admin/settings")
      .then((d) => setForm(d.settings))
      .catch((e) => {
        if (e instanceof UnauthorizedError) return onUnauthorized();
        setError(e instanceof Error ? e.message : "Could not load settings.");
      });
  }, [onUnauthorized]);

  if (!form) {
    return error ? (
      <p className="text-sm text-rose-400">{error}</p>
    ) : (
      <Loader2 className="w-6 h-6 animate-spin text-slate-400 mx-auto mt-16" aria-label="Loading" />
    );
  }

  const set = <K extends keyof SiteSettingsData>(key: K, value: SiteSettingsData[K]) => setForm((f) => (f ? { ...f, [key]: value } : f));
  const setStat = (i: number, patch: Partial<{ label: string; value: string }>) =>
    set("homeStats", form.homeStats.map((s, idx) => (idx === i ? { ...s, ...patch } : s)));

  const setOffer = (patch: Partial<SiteSettingsData["offer"]>) => set("offer", { ...form.offer, ...patch });

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await api("/api/admin/settings", { method: "PUT", json: form });
      flash("Settings saved. The website is updated.");
    } catch (err) {
      if (err instanceof UnauthorizedError) return onUnauthorized();
      setError(err instanceof Error ? err.message : "Could not save settings.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save} className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-white">Site settings</h1>
        <p className="text-sm text-slate-400 mt-1.5">These details appear in the header, footer, contact page and search results.</p>
      </div>

      <section className={`${cardCls} p-6 sm:p-8 grid sm:grid-cols-2 gap-5`}>
        <h2 className="sm:col-span-2 text-lg font-extrabold text-white">Business details</h2>
        {TEXT_FIELDS.map((f) => (
          <div key={f.key} className={f.wide ? "sm:col-span-2" : ""}>
            <label className={labelCls} htmlFor={`s-${f.key}`}>{f.label}</label>
            {f.area ? (
              <textarea
                id={`s-${f.key}`}
                rows={3}
                value={form[f.key] as string}
                onChange={(e) => set(f.key, e.target.value as never)}
                className={`${inputCls} resize-y`}
              />
            ) : (
              <input id={`s-${f.key}`} value={form[f.key] as string} onChange={(e) => set(f.key, e.target.value as never)} className={inputCls} />
            )}
            {f.hint && <p className="text-[11px] text-slate-500 mt-1.5">{f.hint}</p>}
          </div>
        ))}
      </section>

      <section className={`${cardCls} p-6 sm:p-8 grid sm:grid-cols-2 gap-5`}>
        <h2 className="sm:col-span-2 text-lg font-extrabold text-white">Social links</h2>
        {SOCIALS.map(([key, label]) => (
          <div key={key}>
            <label className={labelCls} htmlFor={`soc-${key}`}>{label}</label>
            <input
              id={`soc-${key}`}
              value={form.socialLinks[key] ?? ""}
              onChange={(e) => set("socialLinks", { ...form.socialLinks, [key]: e.target.value })}
              placeholder="https://..."
              className={inputCls}
            />
          </div>
        ))}
      </section>

      <section className={`${cardCls} p-6 sm:p-8`}>
        <h2 className="text-lg font-extrabold text-white">Homepage statistics</h2>
        <p className="text-xs text-slate-400 mt-1 mb-5">Shown in the row of numbers below the homepage hero.</p>
        <div className="space-y-3">
          {form.homeStats.map((s, i) => (
            <div key={i} className="flex gap-3">
              <input value={s.value} onChange={(e) => setStat(i, { value: e.target.value })} placeholder="150+" aria-label={`Stat ${i + 1} value`} className={`${inputCls} max-w-[120px]`} />
              <input value={s.label} onChange={(e) => setStat(i, { label: e.target.value })} placeholder="Projects Completed" aria-label={`Stat ${i + 1} label`} className={inputCls} />
              <button
                type="button"
                onClick={() => set("homeStats", form.homeStats.filter((_, idx) => idx !== i))}
                title="Remove"
                className="p-3 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-white/5 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden />
                <span className="sr-only">Remove stat</span>
              </button>
            </div>
          ))}
        </div>
        {form.homeStats.length < 8 && (
          <button
            type="button"
            onClick={() => set("homeStats", [...form.homeStats, { label: "", value: "" }])}
            className="mt-4 px-4 py-2.5 rounded-xl border border-dashed border-white/20 text-xs font-bold text-slate-300 hover:text-white hover:border-white/40 flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden /> Add stat
          </button>
        )}
      </section>

      <section className={`${cardCls} p-6 sm:p-8 grid sm:grid-cols-2 gap-5`}>
        <div className="sm:col-span-2">
          <h2 className="text-lg font-extrabold text-white">Festival offer</h2>
          <p className="text-xs text-slate-400 mt-1">
            Shows a strip at the top of every page and on the home page form, only between these dates (Indian time). It disappears by itself after the end date.
          </p>
        </div>
        <label className="sm:col-span-2 flex items-center gap-3 text-sm font-bold text-white cursor-pointer">
          <input type="checkbox" checked={form.offer.enabled} onChange={(e) => setOffer({ enabled: e.target.checked })} className="w-5 h-5 accent-violet-500" />
          Offer is on
        </label>
        <div>
          <label className={labelCls} htmlFor="offer-name">Festival name</label>
          <input id="offer-name" maxLength={40} value={form.offer.name} onChange={(e) => setOffer({ name: e.target.value })} placeholder="e.g. Diwali Offer" className={inputCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="offer-title">Offer headline</label>
          <input id="offer-title" maxLength={120} value={form.offer.title} onChange={(e) => setOffer({ title: e.target.value })} placeholder="e.g. [X]% off on business websites" className={inputCls} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="offer-details">Details and conditions (optional)</label>
          <textarea id="offer-details" rows={3} maxLength={400} value={form.offer.details} onChange={(e) => setOffer({ details: e.target.value })} placeholder="What is included and who can use it" className={`${inputCls} resize-y`} />
        </div>
        <div>
          <label className={labelCls} htmlFor="offer-start">First day</label>
          <input id="offer-start" type="date" value={form.offer.startDate} onChange={(e) => setOffer({ startDate: e.target.value })} className={`${inputCls} [color-scheme:dark]`} />
        </div>
        <div>
          <label className={labelCls} htmlFor="offer-end">Last day</label>
          <input id="offer-end" type="date" value={form.offer.endDate} onChange={(e) => setOffer({ endDate: e.target.value })} className={`${inputCls} [color-scheme:dark]`} />
        </div>
        <div>
          <label className={labelCls} htmlFor="offer-valid">Offer valid from (optional)</label>
          <input id="offer-valid" type="date" value={form.offer.validFrom} onChange={(e) => setOffer({ validFrom: e.target.value })} className={`${inputCls} [color-scheme:dark]`} />
          <p className="mt-1.5 text-xs text-slate-400">Fill this when the banner starts before the offer itself.</p>
        </div>
        <div>
          <label className={labelCls} htmlFor="offer-percent">Discount on all plan prices (%)</label>
          <input id="offer-percent" type="number" min={0} max={90} step={1} value={form.offer.discountPercent || ""} onChange={(e) => setOffer({ discountPercent: Number(e.target.value) })} placeholder="e.g. 10" className={inputCls} />
          <p className="mt-1.5 text-xs text-slate-400">The pricing page shows every plan with this much off. Monthly plans get it for the first month only. Leave empty to keep prices as they are.</p>
        </div>
      </section>

      {error && (
        <div role="alert" className="rounded-xl bg-rose-500/10 border border-rose-500/30 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      <div className="pb-10">
        <button type="submit" disabled={saving} className={primaryBtn}>
          {saving && <Loader2 className="w-4 h-4 animate-spin" aria-hidden />} Save settings
        </button>
      </div>
    </form>
  );
}
