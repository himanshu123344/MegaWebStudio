"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, Copy, ExternalLink, FilePlus2, Loader2, Mail, PartyPopper, Pencil, Plus, Send, Trash2, X } from "lucide-react";
import { DEFAULT_TERMS, PROPOSAL_STATUSES, inr, proposalTotals, type Proposal, type ProposalItem } from "@/lib/proposals";
import type { PanelProps } from "./AdminDashboard";
import StatusBadge from "./StatusBadge";
import { api, cardCls, fmtDateTime, ghostBtn, iconBtn, inputCls, labelCls, primaryBtn, UnauthorizedError } from "./ui";

/** Details carried over when a proposal is started from an inquiry. */
export type ProposalPrefill = { inquiryId: string; clientName: string; clientEmail: string; clientPhone: string; service: string };

/** One-click line items, matching the public pricing page. */
const PRESETS: ProposalItem[] = [
  { title: "Starter Website", desc: "5-page responsive website, contact form, basic SEO, Google Analytics and 30 days support.", price: 8000 },
  { title: "Business Website", desc: "6 to 8 pages, custom design, mobile responsive, contact forms, WhatsApp button, on-page SEO and Google Analytics.", price: 18000 },
  { title: "eCommerce Website", desc: "Online store with product catalogue, cart, UPI/card payments, shipping setup and order emails.", price: 30000 },
  { title: "Website Redesign", desc: "Fresh design of your existing website with faster pages and improved structure for SEO.", price: 0 },
  { title: "CRM / Web Application", desc: "Custom web app with user roles, dashboards, reports and integrations.", price: 150000 },
  { title: "Mobile App (Android & iOS)", desc: "Cross-platform app with admin panel, push notifications and store publishing.", price: 200000 },
  { title: "Logo & Brand Kit", desc: "Logo concepts, final logo files, colour palette and typography guide.", price: 5000 },
  { title: "SEO for Small Business (monthly)", desc: "10 keywords: competitor analysis, keyword research, on-page optimisation, blog submission and a monthly report.", price: 14000 },
  { title: "SEO for Mid-Size Business (monthly)", desc: "20 keywords: everything in the Small Business plan, plus Google Maps, Google My Business setup and guest blogging.", price: 24000 },
  { title: "SEO for E-Commerce Business (monthly)", desc: "30 keywords: everything in the Mid-Size plan, plus Q & A and product related videos.", price: 32000 },
  { title: "Google Ads management (monthly)", desc: "Campaign setup, keyword research, ad copy, conversion tracking and weekly optimisation. Ad budget extra.", price: 10000 },
  { title: "Social Media Marketing (monthly)", desc: "Content calendar, post and story design, community replies and a monthly report.", price: 12000 },
];

type Draft = {
  id?: string;
  inquiryId: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  company: string;
  title: string;
  intro: string;
  items: ProposalItem[];
  gstPercent: number;
  timeline: string;
  validUntil: string;
  terms: string;
};

const inDays = (n: number) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);

const emptyDraft = (pre?: ProposalPrefill | null): Draft => ({
  inquiryId: pre?.inquiryId ?? "",
  clientName: pre?.clientName ?? "",
  clientEmail: pre?.clientEmail ?? "",
  clientPhone: pre?.clientPhone ?? "",
  company: "",
  title: pre?.service ? `${pre.service} for ` : "",
  intro: "",
  items: [{ title: "", desc: "", price: 0 }],
  gstPercent: 18,
  timeline: "4 to 5 weeks",
  validUntil: inDays(14),
  terms: DEFAULT_TERMS,
});

const toDraft = (p: Proposal): Draft => ({
  id: p.id,
  inquiryId: p.inquiryId ?? "",
  clientName: p.clientName,
  clientEmail: p.clientEmail,
  clientPhone: p.clientPhone,
  company: p.company,
  title: p.title,
  intro: p.intro,
  items: p.items.length ? p.items : [{ title: "", desc: "", price: 0 }],
  gstPercent: p.gstPercent,
  timeline: p.timeline,
  validUntil: p.validUntil ? p.validUntil.slice(0, 10) : "",
  terms: p.terms,
});

const linkFor = (p: Proposal) => `${window.location.origin}/proposal/${p.token}`;

export default function ProposalsPanel({
  flash,
  onUnauthorized,
  prefill,
}: PanelProps & { prefill?: ProposalPrefill | null }) {
  const [rows, setRows] = useState<Proposal[] | null>(null);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const handle = useCallback(
    (e: unknown) => {
      if (e instanceof UnauthorizedError) return onUnauthorized();
      flash(e instanceof Error ? e.message : "Something went wrong.", "error");
    },
    [flash, onUnauthorized]
  );

  useEffect(() => {
    api<{ proposals: Proposal[] }>("/api/proposals")
      .then((d) => setRows(d.proposals))
      .catch((e) => {
        if (e instanceof UnauthorizedError) return onUnauthorized();
        setError(e instanceof Error ? e.message : "Could not load proposals.");
      });
  }, [onUnauthorized]);

  // Started from an inquiry: open the editor pre-filled (once per hand-off).
  const [seenPrefill, setSeenPrefill] = useState<ProposalPrefill | null>(null);
  if (prefill && prefill !== seenPrefill) {
    setSeenPrefill(prefill);
    setDraft(emptyDraft(prefill));
  }

  const upsertRow = (p: Proposal) => setRows((rs) => (rs ? (rs.some((r) => r.id === p.id) ? rs.map((r) => (r.id === p.id ? p : r)) : [p, ...rs]) : [p]));

  const save = async () => {
    if (!draft) return;
    setBusy("save");
    try {
      const body = { ...draft, items: draft.items.filter((i) => i.title.trim()) };
      const { proposal } = draft.id
        ? await api<{ proposal: Proposal }>(`/api/proposals/${draft.id}`, { method: "PUT", json: body })
        : await api<{ proposal: Proposal }>("/api/proposals", { method: "POST", json: body });
      upsertRow(proposal);
      setDraft(null);
      flash(draft.id ? "Proposal updated." : `Proposal ${proposal.number} created as a draft.`);
    } catch (e) {
      handle(e);
    } finally {
      setBusy(null);
    }
  };

  const sendEmail = async (p: Proposal, kind: "proposal" | "followup" | "welcome") => {
    const what = kind === "proposal" ? "the proposal" : kind === "followup" ? "a follow-up" : "the welcome email";
    if (!window.confirm(`Email ${what} to ${p.clientName} <${p.clientEmail}>?`)) return;
    setBusy(`${kind}:${p.id}`);
    try {
      const { proposal } = await api<{ proposal: Proposal }>(`/api/proposals/${p.id}/send`, { method: "POST", json: { kind } });
      upsertRow(proposal);
      flash(`Sent ${what} to ${p.clientEmail}.`);
    } catch (e) {
      handle(e);
    } finally {
      setBusy(null);
    }
  };

  const setStatus = async (p: Proposal, status: string) => {
    setBusy(`status:${p.id}`);
    try {
      const { proposal } = await api<{ proposal: Proposal }>(`/api/proposals/${p.id}`, { method: "PATCH", json: { status } });
      upsertRow(proposal);
      flash(`Marked as ${status.toLowerCase()}.`);
    } catch (e) {
      handle(e);
    } finally {
      setBusy(null);
    }
  };

  const remove = async (p: Proposal) => {
    if (!window.confirm(`Delete proposal ${p.number} for ${p.clientName}? The client link will stop working.`)) return;
    setBusy(`del:${p.id}`);
    try {
      await api(`/api/proposals/${p.id}`, { method: "DELETE" });
      setRows((rs) => rs?.filter((r) => r.id !== p.id) ?? null);
      flash("Proposal deleted.");
    } catch (e) {
      handle(e);
    } finally {
      setBusy(null);
    }
  };

  const copyLink = async (p: Proposal) => {
    try {
      await navigator.clipboard.writeText(linkFor(p));
      flash("Client link copied.");
    } catch {
      window.prompt("Copy the client link:", linkFor(p));
    }
  };

  // ---------------------------------------------------------------- editor
  if (draft) {
    const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setDraft((d) => (d ? { ...d, [k]: v } : d));
    const setItem = (i: number, patch: Partial<ProposalItem>) => set("items", draft.items.map((it, j) => (j === i ? { ...it, ...patch } : it)));
    const addItem = (it: ProposalItem = { title: "", desc: "", price: 0 }) =>
      set("items", [...draft.items.filter((x) => x.title.trim() || x.desc.trim() || x.price), it]);
    const totals = proposalTotals({ items: draft.items, gstPercent: draft.gstPercent });

    return (
      <section className={`${cardCls} p-6 sm:p-8`}>
        <div className="flex items-center justify-between gap-3 mb-6">
          <button type="button" onClick={() => setDraft(null)} className={ghostBtn}>
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden /> Back
          </button>
          <h2 className="text-lg font-extrabold text-white">{draft.id ? "Edit proposal" : "New proposal"}</h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls} htmlFor="pr-name">Client name *</label>
            <input id="pr-name" className={inputCls} value={draft.clientName} onChange={(e) => set("clientName", e.target.value)} />
          </div>
          <div>
            <label className={labelCls} htmlFor="pr-email">Client email *</label>
            <input id="pr-email" type="email" className={inputCls} value={draft.clientEmail} onChange={(e) => set("clientEmail", e.target.value)} />
          </div>
          <div>
            <label className={labelCls} htmlFor="pr-phone">Client phone</label>
            <input id="pr-phone" className={inputCls} value={draft.clientPhone} onChange={(e) => set("clientPhone", e.target.value)} />
          </div>
          <div>
            <label className={labelCls} htmlFor="pr-company">Company</label>
            <input id="pr-company" className={inputCls} value={draft.company} onChange={(e) => set("company", e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="pr-title">Proposal title *</label>
            <input
              id="pr-title"
              className={inputCls}
              placeholder="New business website for ABC Clinic"
              value={draft.title}
              onChange={(e) => set("title", e.target.value)}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="pr-intro">Intro (their goals, in a few lines)</label>
            <textarea
              id="pr-intro"
              rows={4}
              className={`${inputCls} resize-y`}
              placeholder="Thank you for the call on Monday. You want more appointment bookings from Google..."
              value={draft.intro}
              onChange={(e) => set("intro", e.target.value)}
            />
          </div>
        </div>

        <div className="mt-8">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-extrabold text-white">Line items</h3>
            <span className="text-xs text-slate-400">Quick add from pricing:</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {PRESETS.map((pr) => (
              <button key={pr.title} type="button" onClick={() => addItem({ ...pr })} className={ghostBtn}>
                <Plus className="w-3 h-3" aria-hidden /> {pr.title}
              </button>
            ))}
          </div>
          <ul className="mt-4 space-y-3">
            {draft.items.map((it, i) => (
              <li key={i} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 grid sm:grid-cols-[1fr_140px_auto] gap-3 items-start">
                <div className="space-y-2">
                  <input
                    aria-label={`Item ${i + 1} title`}
                    className={inputCls}
                    placeholder="Item title"
                    value={it.title}
                    onChange={(e) => setItem(i, { title: e.target.value })}
                  />
                  <textarea
                    aria-label={`Item ${i + 1} description`}
                    rows={2}
                    className={`${inputCls} resize-y`}
                    placeholder="What is included"
                    value={it.desc}
                    onChange={(e) => setItem(i, { desc: e.target.value })}
                  />
                </div>
                <input
                  aria-label={`Item ${i + 1} price in rupees`}
                  type="number"
                  min={0}
                  step={500}
                  className={inputCls}
                  value={it.price || ""}
                  placeholder="₹ price"
                  onChange={(e) => setItem(i, { price: Number(e.target.value) || 0 })}
                />
                <button
                  type="button"
                  aria-label={`Remove item ${i + 1}`}
                  className={iconBtn}
                  onClick={() => set("items", draft.items.length > 1 ? draft.items.filter((_, j) => j !== i) : [{ title: "", desc: "", price: 0 }])}
                >
                  <X className="w-4 h-4" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => addItem()} className={`${ghostBtn} mt-3`}>
            <Plus className="w-3.5 h-3.5" aria-hidden /> Add custom item
          </button>
          <div className="mt-4 rounded-2xl bg-white/[0.03] border border-white/10 p-4 text-sm text-slate-300 flex flex-wrap gap-x-6 gap-y-1 justify-end">
            <span>Subtotal {inr(totals.subtotal)}</span>
            <span>GST {inr(totals.gst)}</span>
            <span className="font-extrabold text-white">Total {inr(totals.total)}</span>
          </div>
        </div>

        <div className="mt-8 grid sm:grid-cols-3 gap-4">
          <div>
            <label className={labelCls} htmlFor="pr-timeline">Timeline</label>
            <input id="pr-timeline" className={inputCls} value={draft.timeline} onChange={(e) => set("timeline", e.target.value)} />
          </div>
          <div>
            <label className={labelCls} htmlFor="pr-valid">Valid until</label>
            <input id="pr-valid" type="date" className={inputCls} value={draft.validUntil} onChange={(e) => set("validUntil", e.target.value)} />
          </div>
          <div>
            <label className={labelCls} htmlFor="pr-gst">GST %</label>
            <input
              id="pr-gst"
              type="number"
              min={0}
              max={28}
              className={inputCls}
              value={draft.gstPercent}
              onChange={(e) => set("gstPercent", Math.max(0, Math.min(28, Number(e.target.value) || 0)))}
            />
          </div>
          <div className="sm:col-span-3">
            <label className={labelCls} htmlFor="pr-terms">Terms (one per line)</label>
            <textarea id="pr-terms" rows={6} className={`${inputCls} resize-y`} value={draft.terms} onChange={(e) => set("terms", e.target.value)} />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-end gap-3">
          <button type="button" onClick={() => setDraft(null)} className={ghostBtn}>
            Cancel
          </button>
          <button type="button" onClick={save} disabled={busy === "save"} className={primaryBtn}>
            {busy === "save" && <Loader2 className="w-4 h-4 animate-spin" aria-hidden />}
            {draft.id ? "Save changes" : "Create draft"}
          </button>
        </div>
      </section>
    );
  }

  // ---------------------------------------------------------------- list
  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Proposals</h1>
          <p className="text-sm text-slate-400 mt-1">Create a quote, preview it, then email the client a link they can save as PDF and accept online.</p>
        </div>
        <button type="button" onClick={() => setDraft(emptyDraft())} className={primaryBtn}>
          <FilePlus2 className="w-4 h-4" aria-hidden /> New proposal
        </button>
      </div>

      {error && <p className="text-sm text-red-300">{error}</p>}
      {!rows && !error && (
        <p className="text-sm text-slate-400 flex items-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden /> Loading…
        </p>
      )}
      {rows && rows.length === 0 && (
        <div className={`${cardCls} p-10 text-center text-slate-400`}>
          No proposals yet. Create one here, or open an inquiry and click <strong className="text-white">Create proposal</strong>.
        </div>
      )}

      {rows && rows.length > 0 && (
        <ul className="space-y-4">
          {rows.map((p) => {
            const { total } = proposalTotals(p);
            const isBusy = (k: string) => busy === `${k}:${p.id}`;
            return (
              <li key={p.id} className={`${cardCls} p-5 sm:p-6`}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <StatusBadge status={p.status} />
                      <span className="text-[11px] text-slate-500">{p.number}</span>
                    </div>
                    <p className="mt-1.5 text-base font-bold text-white">{p.title}</p>
                    <p className="text-sm text-slate-400">
                      {p.clientName}
                      {p.company ? ` · ${p.company}` : ""} · {p.clientEmail}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-extrabold text-white">{inr(total)}</p>
                    <p className="text-[11px] text-slate-500">incl. {p.gstPercent}% GST</p>
                  </div>
                </div>

                <p className="mt-3 text-[11px] text-slate-500 flex flex-wrap gap-x-4 gap-y-1">
                  <span>Created {fmtDateTime(p.createdAt)}</span>
                  {p.sentAt && <span>Sent {fmtDateTime(p.sentAt)}</span>}
                  {p.followUpAt && <span>Follow-up {fmtDateTime(p.followUpAt)}</span>}
                  {p.acceptedAt && <span className="text-emerald-400">Accepted {fmtDateTime(p.acceptedAt)}</span>}
                  {p.welcomeAt && <span>Welcome {fmtDateTime(p.welcomeAt)}</span>}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <a href={`/proposal/${p.token}`} target="_blank" rel="noreferrer" className={ghostBtn}>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden /> {p.status === "DRAFT" ? "Preview" : "Open"}
                  </a>
                  <button type="button" onClick={() => setDraft(toDraft(p))} className={ghostBtn}>
                    <Pencil className="w-3.5 h-3.5" aria-hidden /> Edit
                  </button>
                  {p.status !== "DRAFT" && (
                    <button type="button" onClick={() => copyLink(p)} className={ghostBtn}>
                      <Copy className="w-3.5 h-3.5" aria-hidden /> Copy link
                    </button>
                  )}
                  <button type="button" disabled={!!busy} onClick={() => sendEmail(p, "proposal")} className={ghostBtn}>
                    {isBusy("proposal") ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden /> : <Send className="w-3.5 h-3.5" aria-hidden />}
                    {p.sentAt ? "Resend proposal" : "Send proposal"}
                  </button>
                  {p.status === "SENT" && (
                    <button type="button" disabled={!!busy} onClick={() => sendEmail(p, "followup")} className={ghostBtn}>
                      {isBusy("followup") ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden /> : <Mail className="w-3.5 h-3.5" aria-hidden />}
                      Send follow-up
                    </button>
                  )}
                  {(p.status === "ACCEPTED" || p.status === "SENT") && (
                    <button type="button" disabled={!!busy} onClick={() => sendEmail(p, "welcome")} className={ghostBtn}>
                      {isBusy("welcome") ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden /> : <PartyPopper className="w-3.5 h-3.5" aria-hidden />}
                      {p.welcomeAt ? "Resend welcome" : "Send welcome email"}
                    </button>
                  )}
                  <div className="ml-auto flex items-center gap-2">
                    <select
                      aria-label="Proposal status"
                      value={p.status}
                      disabled={!!busy}
                      onChange={(e) => setStatus(p, e.target.value)}
                      className="px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-bold text-slate-200"
                    >
                      {PROPOSAL_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s.charAt(0) + s.slice(1).toLowerCase()}
                        </option>
                      ))}
                    </select>
                    <button type="button" aria-label={`Delete proposal ${p.number}`} disabled={!!busy} onClick={() => remove(p)} className={iconBtn}>
                      <Trash2 className="w-4 h-4" aria-hidden />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
