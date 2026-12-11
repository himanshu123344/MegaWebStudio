"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, ArrowLeft, Eye, EyeOff, Loader2, MessageSquareQuote, Pencil, Plus, Star, Trash2 } from "lucide-react";
import { hasPlaceholder, REVIEW_SOURCES, type ReviewSource, type Testimonial } from "@/lib/testimonials";
import { TestimonialCard } from "@/app/components/Testimonials";
import type { PanelProps } from "./AdminDashboard";
import { api, cardCls, ghostBtn, iconBtn, inputCls, labelCls, primaryBtn, UnauthorizedError } from "./ui";

type Form = {
  name: string;
  role: string;
  company: string;
  country: string;
  quote: string;
  rating: number;
  source: ReviewSource;
  sourceUrl: string;
  highlight: string;
  avatarUrl: string;
  featured: boolean;
  published: boolean;
  order: number;
};

const emptyForm = (order = 0): Form => ({
  name: "",
  role: "",
  company: "",
  country: "",
  quote: "",
  rating: 5,
  source: "GOOGLE",
  sourceUrl: "",
  highlight: "",
  avatarUrl: "",
  featured: false,
  published: false,
  order,
});

const fetchReviews = () => api<{ testimonials: Testimonial[] }>("/api/testimonials").then((d) => d.testimonials);

export default function ReviewsPanel({ flash, onUnauthorized }: PanelProps) {
  const [rows, setRows] = useState<Testimonial[] | null>(null);
  const [listError, setListError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Form | null>(null);
  const [saving, setSaving] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    fetchReviews()
      .then(setRows)
      .catch((e) => {
        if (e instanceof UnauthorizedError) return onUnauthorized();
        setListError(e instanceof Error ? e.message : "Could not load reviews.");
      });
  }, [onUnauthorized]);

  const fail = (e: unknown) => {
    if (e instanceof UnauthorizedError) return onUnauthorized();
    flash(e instanceof Error ? e.message : "Something went wrong.", "error");
  };

  const set = <K extends keyof Form>(key: K, value: Form[K]) => setForm((f) => (f ? { ...f, [key]: value } : f));

  const startNew = () => {
    setEditingId(null);
    setForm(emptyForm((rows?.length ?? 0) + 1));
    setFormError("");
  };

  const startEdit = (t: Testimonial) => {
    setEditingId(t.id);
    setForm({
      name: t.name,
      role: t.role,
      company: t.company,
      country: t.country,
      quote: t.quote,
      rating: t.rating,
      source: t.source,
      sourceUrl: t.sourceUrl ?? "",
      highlight: t.highlight,
      avatarUrl: t.avatarUrl ?? "",
      featured: t.featured,
      published: t.published,
      order: t.order,
    });
    setFormError("");
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setFormError("");
    try {
      await api(editingId ? `/api/testimonials/${editingId}` : "/api/testimonials", {
        method: editingId ? "PUT" : "POST",
        json: form,
      });
      setRows(await fetchReviews());
      setForm(null);
      flash(form.published ? "Review saved and published." : "Review saved (hidden).");
    } catch (err) {
      if (err instanceof UnauthorizedError) return onUnauthorized();
      setFormError(err instanceof Error ? err.message : "Could not save the review.");
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (t: Testimonial) => {
    setBusy(t.id);
    try {
      await api(`/api/testimonials/${t.id}`, { method: "PATCH", json: { published: !t.published } });
      setRows(await fetchReviews());
      flash(t.published ? "Review hidden from the website." : "Review published on the homepage.");
    } catch (e) {
      fail(e);
    } finally {
      setBusy(null);
    }
  };

  const remove = async (t: Testimonial) => {
    if (!window.confirm(`Delete the review from "${t.name}"? This cannot be undone.`)) return;
    setBusy(t.id);
    try {
      await api(`/api/testimonials/${t.id}`, { method: "DELETE" });
      setRows(await fetchReviews());
      flash("Review deleted.");
    } catch (e) {
      fail(e);
    } finally {
      setBusy(null);
    }
  };

  /* ---------- Editor ---------- */
  if (form) {
    const placeholder = hasPlaceholder(form);
    return (
      <form onSubmit={save}>
        <button type="button" onClick={() => setForm(null)} className="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1.5 mb-5 cursor-pointer">
          <ArrowLeft className="w-4 h-4" aria-hidden /> Back to reviews
        </button>
        <h1 className="text-3xl font-extrabold text-white mb-8">{editingId ? "Edit review" : "New review"}</h1>

        <div className="grid lg:grid-cols-[1fr_420px] gap-6 items-start">
          <div className={`${cardCls} p-6 sm:p-8 grid sm:grid-cols-2 gap-5`}>
            {placeholder && (
              <div className="sm:col-span-2 flex gap-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 px-4 py-3 text-sm text-amber-200">
                <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden />
                This is a draft. Replace every <code>[placeholder]</code> with the real client&apos;s name and their actual feedback
                before publishing.
              </div>
            )}
            <div>
              <label className={labelCls} htmlFor="r-name">Client name *</label>
              <input id="r-name" required value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Rahul Sharma" className={inputCls} />
            </div>
            <div>
              <label className={labelCls} htmlFor="r-role">Role</label>
              <input id="r-role" value={form.role} onChange={(e) => set("role", e.target.value)} placeholder="Owner" className={inputCls} />
            </div>
            <div>
              <label className={labelCls} htmlFor="r-company">Company</label>
              <input id="r-company" value={form.company} onChange={(e) => set("company", e.target.value)} placeholder="Smile Dental Clinic" className={inputCls} />
            </div>
            <div>
              <label className={labelCls} htmlFor="r-country">Country</label>
              <input id="r-country" maxLength={60} value={form.country} onChange={(e) => set("country", e.target.value)} placeholder="India" className={inputCls} />
            </div>
            <div>
              <label className={labelCls} htmlFor="r-highlight">Highlight (short result or service)</label>
              <input id="r-highlight" maxLength={60} value={form.highlight} onChange={(e) => set("highlight", e.target.value)} placeholder="Business website + local SEO" className={inputCls} />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls} htmlFor="r-quote">Review text * (the client&apos;s own words)</label>
              <textarea id="r-quote" required rows={5} maxLength={900} value={form.quote} onChange={(e) => set("quote", e.target.value)} className={`${inputCls} resize-y`} />
            </div>
            <div>
              <span className={labelCls}>Rating</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" onClick={() => set("rating", n)} aria-label={`${n} star${n > 1 ? "s" : ""}`} className="p-1 cursor-pointer">
                    <Star className={`w-6 h-6 ${n <= form.rating ? "fill-amber-400 text-amber-400" : "text-slate-600"}`} aria-hidden />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className={labelCls} htmlFor="r-source">Where the review came from</label>
              <select id="r-source" value={form.source} onChange={(e) => set("source", e.target.value as ReviewSource)} className={inputCls}>
                {(Object.keys(REVIEW_SOURCES) as ReviewSource[]).map((s) => (
                  <option key={s} value={s} className="bg-[#111828]">
                    {REVIEW_SOURCES[s]}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls} htmlFor="r-url">Link to the original review (optional, shows a verified tick)</label>
              <input id="r-url" type="url" value={form.sourceUrl} onChange={(e) => set("sourceUrl", e.target.value)} placeholder="https://g.co/kgs/..." className={inputCls} />
            </div>
            <div>
              <label className={labelCls} htmlFor="r-avatar">Photo URL (optional, with permission)</label>
              <input id="r-avatar" value={form.avatarUrl} onChange={(e) => set("avatarUrl", e.target.value)} placeholder="https://... or leave empty for initials" className={inputCls} />
            </div>
            <div>
              <label className={labelCls} htmlFor="r-order">Display order</label>
              <input id="r-order" type="number" value={form.order} onChange={(e) => set("order", Number(e.target.value))} className={inputCls} />
            </div>
            <label className="flex items-center gap-3 text-sm text-slate-200 cursor-pointer">
              <input type="checkbox" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} className="w-4 h-4 accent-[#3B6EF5]" />
              Wide card (for longer reviews)
            </label>
            <label className="flex items-center gap-3 text-sm text-slate-200 cursor-pointer">
              <input type="checkbox" checked={form.published} onChange={(e) => set("published", e.target.checked)} className="w-4 h-4 accent-[#3B6EF5]" />
              Show on the website
            </label>
          </div>

          <div className="lg:sticky lg:top-36">
            <div className="text-xs font-bold text-slate-400 mb-3">Live preview</div>
            <div className="rounded-3xl bg-[#070818] p-4">
              <TestimonialCard
                t={{
                  ...form,
                  name: form.name || "Client name",
                  quote: form.quote || "The review text appears here.",
                  sourceUrl: form.sourceUrl || null,
                  avatarUrl: form.avatarUrl || null,
                }}
              />
            </div>
          </div>
        </div>

        {formError && (
          <div role="alert" className="mt-6 rounded-xl bg-rose-500/10 border border-rose-500/30 px-4 py-3 text-sm text-rose-300">
            {formError}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 mt-6 pb-10">
          <button type="submit" disabled={saving} className={primaryBtn}>
            {saving && <Loader2 className="w-4 h-4 animate-spin" aria-hidden />} {editingId ? "Save changes" : "Add review"}
          </button>
          <button type="button" disabled={saving} onClick={() => setForm(null)} className="px-4 py-3 text-sm font-semibold text-slate-400 hover:text-white cursor-pointer">
            Cancel
          </button>
        </div>
      </form>
    );
  }

  /* ---------- List ---------- */
  if (!rows) {
    return listError ? (
      <p className="text-sm text-rose-400">{listError}</p>
    ) : (
      <Loader2 className="w-6 h-6 animate-spin text-slate-400 mx-auto mt-16" aria-label="Loading" />
    );
  }

  const live = rows.filter((r) => r.published).length;
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Client reviews</h1>
          <p className="text-sm text-slate-400 mt-1.5">
            {live} published · {rows.length - live} hidden. The homepage section appears once at least one review is published.
            Add only genuine feedback from real clients.
          </p>
        </div>
        <button type="button" onClick={startNew} className={`${primaryBtn} self-start sm:self-auto shrink-0`}>
          <Plus className="w-4 h-4" aria-hidden /> New review
        </button>
      </div>

      {rows.length === 0 ? (
        <div className={`${cardCls} p-12 text-center`}>
          <MessageSquareQuote className="w-8 h-8 text-slate-500 mx-auto mb-3" aria-hidden />
          <p className="text-white font-semibold">No reviews yet</p>
        </div>
      ) : (
        <ul className={`${cardCls} divide-y divide-white/5 overflow-hidden`}>
          {rows.map((t) => (
            <li key={t.id} className="p-5 flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="text-[11px] text-slate-500">#{t.order}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      t.published ? "bg-emerald-500/15 text-emerald-300" : "bg-slate-500/20 text-slate-300"
                    }`}
                  >
                    {t.published ? "Published" : "Hidden"}
                  </span>
                  {hasPlaceholder(t) && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400">
                      <AlertTriangle className="w-3 h-3" aria-hidden /> Draft: needs real details
                    </span>
                  )}
                  <span className="text-[11px] font-bold text-[#7C9BFF]">{REVIEW_SOURCES[t.source]}</span>
                  <span className="text-[11px] text-amber-400">{"★".repeat(t.rating)}</span>
                </div>
                <div className="text-sm font-bold text-white truncate">
                  {t.name}
                  {t.company && <span className="font-normal text-slate-400"> · {t.company}</span>}
                </div>
                <div className="text-xs text-slate-500 mt-1 line-clamp-2">{t.quote}</div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button type="button" disabled={busy === t.id} onClick={() => togglePublish(t)} className={ghostBtn}>
                  {t.published ? <EyeOff className="w-3.5 h-3.5" aria-hidden /> : <Eye className="w-3.5 h-3.5" aria-hidden />}
                  {t.published ? "Hide" : "Publish"}
                </button>
                <button type="button" onClick={() => startEdit(t)} title="Edit" className={iconBtn}>
                  <Pencil className="w-4 h-4" aria-hidden />
                  <span className="sr-only">Edit</span>
                </button>
                <button type="button" disabled={busy === t.id} onClick={() => remove(t)} title="Delete" className={`${iconBtn} hover:text-rose-400`}>
                  <Trash2 className="w-4 h-4" aria-hidden />
                  <span className="sr-only">Delete</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
