"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, ArrowLeft, BadgeCheck, Settings2, CheckCircle2, Copy, ExternalLink, FilePlus2, Loader2, Lock, Mail, Pencil, Plus, Send, Trash2, X } from "lucide-react";
import {
  DEFAULT_BREAKUP,
  EMPLOYMENT_TYPES,
  EMPTY_HR_DEFAULTS,
  LETTER_WORDS,
  numberPrefix,
  termsWithExtra,
  canRespond,
  isPastDeadline,
  DEFAULT_SIGNATORY_NAME,
  DEFAULT_SIGNATORY_TITLE,
  LETTER_STATUSES,
  breakupMonthly,
  inr,
  rupeesInWords,
  sendBlockers,
  type HrDefaultsData,
  type HrLetter,
  type LetterType,
  type SalaryLine,
} from "@/lib/hr-letters";
import type { PanelProps } from "./AdminDashboard";
import LetterPreview from "./LetterPreview";
import StatusBadge from "./StatusBadge";
import { api, cardCls, fmtDateTime, ghostBtn, iconBtn, inputCls, labelCls, primaryBtn, UnauthorizedError } from "./ui";

type Draft = {
  id?: string;
  number?: string;
  createdAt?: string;
  offerId?: string | null;
  type: LetterType;
  candidateName: string;
  candidateEmail: string;
  candidatePhone: string;
  candidateAddress: string;
  designation: string;
  department: string;
  employmentType: string;
  workLocation: string;
  reportingTo: string;
  workHours: string;
  probation: string;
  noticePeriod: string;
  joiningDate: string;
  validUntil: string;
  ctcAnnual: number;
  useBreakup: boolean;
  salaryBreakup: SalaryLine[];
  intro: string;
  terms: string;
  signatoryName: string;
  signatoryTitle: string;
};

const inDays = (n: number) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
const day = (iso: string | null) => (iso ? iso.slice(0, 10) : "");

/** A new letter, filled in from the saved HR defaults. Every field can still be changed. */
const emptyDraft = (type: LetterType, d: HrDefaultsData): Draft => ({
  type,
  candidateName: "",
  candidateEmail: "",
  candidatePhone: "",
  candidateAddress: "",
  designation: "",
  department: "",
  employmentType: d.employmentType || "Full-time",
  workLocation: d.workLocation,
  reportingTo: "",
  workHours: "",
  probation: d.probation,
  noticePeriod: "",
  joiningDate: "",
  validUntil: type === "OFFER" ? inDays(d.offerValidDays || 7) : "",
  ctcAnnual: 0,
  useBreakup: false,
  salaryBreakup: DEFAULT_BREAKUP.map((l) => ({ ...l })),
  intro: "",
  terms: termsWithExtra(type, d.extraTerms),
  signatoryName: d.signatoryName || DEFAULT_SIGNATORY_NAME,
  signatoryTitle: d.signatoryTitle || DEFAULT_SIGNATORY_TITLE,
});

const toDraft = (l: HrLetter): Draft => ({
  id: l.id,
  number: l.number,
  createdAt: l.createdAt,
  offerId: l.offerId,
  type: l.type === "JOINING" ? "JOINING" : "OFFER",
  candidateName: l.candidateName,
  candidateEmail: l.candidateEmail,
  candidatePhone: l.candidatePhone,
  candidateAddress: l.candidateAddress,
  designation: l.designation,
  department: l.department,
  employmentType: l.employmentType,
  workLocation: l.workLocation,
  reportingTo: l.reportingTo,
  workHours: l.workHours,
  probation: l.probation,
  noticePeriod: l.noticePeriod,
  joiningDate: day(l.joiningDate),
  validUntil: day(l.validUntil),
  ctcAnnual: l.ctcAnnual,
  useBreakup: l.salaryBreakup.length > 0,
  salaryBreakup: l.salaryBreakup.length ? l.salaryBreakup : DEFAULT_BREAKUP.map((x) => ({ ...x })),
  intro: l.intro,
  terms: l.terms,
  signatoryName: l.signatoryName,
  signatoryTitle: l.signatoryTitle,
});

const dateIso = (d: string) => (d ? new Date(`${d}T00:00:00.000Z`).toISOString() : null);

/** The draft as a letter, for the live preview. Nothing is saved. */
const draftToLetter = (d: Draft): HrLetter => ({
  id: d.id ?? "preview",
  token: "",
  number: d.number ?? `${numberPrefix(d.type)}### (given on save)`,
  type: d.type,
  status: "DRAFT",
  offerId: d.offerId ?? null,
  candidateName: d.candidateName || "Candidate name",
  candidateEmail: d.candidateEmail,
  candidatePhone: d.candidatePhone,
  candidateAddress: d.candidateAddress,
  designation: d.designation || "Designation",
  department: d.department,
  employmentType: d.employmentType,
  workLocation: d.workLocation,
  reportingTo: d.reportingTo,
  workHours: d.workHours,
  probation: d.probation,
  noticePeriod: d.noticePeriod,
  joiningDate: dateIso(d.joiningDate),
  validUntil: dateIso(d.validUntil),
  ctcAnnual: d.ctcAnnual,
  salaryBreakup: d.useBreakup ? d.salaryBreakup.filter((l) => l.label.trim() && l.monthly > 0) : [],
  intro: d.intro,
  terms: d.terms,
  signatoryName: d.signatoryName || DEFAULT_SIGNATORY_NAME,
  signatoryTitle: d.signatoryTitle || DEFAULT_SIGNATORY_TITLE,
  sentAt: null,
  respondedAt: null,
  responseNote: "",
  createdBy: "",
  createdAt: d.createdAt ?? new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});

type Head = { siteName: string; email: string; phone: string };

type Filter = "ALL" | (typeof LETTER_STATUSES)[number];

/** HR tab: offer letters. Drafts can be edited and deleted; sent letters are locked. */
export default function HrPanel({ flash, onUnauthorized }: PanelProps) {
  const [rows, setRows] = useState<HrLetter[] | null>(null);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("ALL");
  const [query, setQuery] = useState("");
  const [defaults, setDefaults] = useState<HrDefaultsData>(EMPTY_HR_DEFAULTS);
  const [head, setHead] = useState<Head>({ siteName: "Meta Web Studio", email: "", phone: "" });
  const [defaultsForm, setDefaultsForm] = useState<HrDefaultsData | null>(null);
  const editorRef = useRef<HTMLElement>(null);

  const handle = useCallback(
    (e: unknown) => {
      if (e instanceof UnauthorizedError) return onUnauthorized();
      flash(e instanceof Error ? e.message : "Something went wrong.", "error");
    },
    [flash, onUnauthorized]
  );

  useEffect(() => {
    api<{ letters: HrLetter[] }>("/api/hr/letters")
      .then((d) => setRows(d.letters))
      .catch((e) => {
        if (e instanceof UnauthorizedError) return onUnauthorized();
        setError(e instanceof Error ? e.message : "Could not load letters.");
      });
    api<{ defaults: HrDefaultsData; head: Head }>("/api/hr/defaults")
      .then((d) => {
        setDefaults(d.defaults);
        setHead(d.head);
      })
      .catch((e) => {
        if (e instanceof UnauthorizedError) onUnauthorized();
      });
  }, [onUnauthorized]);

  // Opening the editor brings it to the top, so both columns get the full screen height.
  const editing = draft !== null;
  useEffect(() => {
    if (editing) editorRef.current?.scrollIntoView({ block: "start" });
  }, [editing]);

  const saveDefaults = async () => {
    if (!defaultsForm) return;
    setBusy("defaults");
    try {
      const { defaults: saved } = await api<{ defaults: HrDefaultsData }>("/api/hr/defaults", { method: "PUT", json: defaultsForm });
      setDefaults(saved);
      setDefaultsForm(null);
      flash("HR defaults saved. New letters will start with them.");
    } catch (e) {
      handle(e);
    } finally {
      setBusy(null);
    }
  };

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (rows ?? []).filter(
      (l) =>
        (filter === "ALL" || l.status === filter) &&
        (!q || [l.candidateName, l.candidateEmail, l.designation, l.number].some((v) => v.toLowerCase().includes(q)))
    );
  }, [rows, filter, query]);

  const upsertRow = (l: HrLetter) => setRows((rs) => (rs ? (rs.some((r) => r.id === l.id) ? rs.map((r) => (r.id === l.id ? l : r)) : [l, ...rs]) : [l]));

  const save = async () => {
    if (!draft) return;
    setBusy("save");
    try {
      const { useBreakup, number: _n, createdAt: _c, offerId: _o, ...rest } = draft;
      void [_n, _c, _o];
      const body = { ...rest, salaryBreakup: useBreakup ? draft.salaryBreakup : [] };
      const { letter } = draft.id
        ? await api<{ letter: HrLetter }>(`/api/hr/letters/${draft.id}`, { method: "PUT", json: body })
        : await api<{ letter: HrLetter }>("/api/hr/letters", { method: "POST", json: body });
      upsertRow(letter);
      setDraft(null);
      flash(draft.id ? "Letter updated." : `${LETTER_WORDS[draft.type].name} ${letter.number} saved as a draft.`);
    } catch (e) {
      handle(e);
    } finally {
      setBusy(null);
    }
  };

  /** kind: "email" sends the link and locks the letter, "mark" only locks it, "resend" emails a sent letter again. */
  const send = async (l: HrLetter, kind: "email" | "mark" | "resend") => {
    const ask =
      kind === "email"
        ? `Email ${l.number} to ${l.candidateName} <${l.candidateEmail}>? After this the letter can no longer be edited or deleted.`
        : kind === "mark"
          ? `Mark ${l.number} as sent without emailing it (for example, handed over as a PDF)? After this it can no longer be edited or deleted.`
          : `Email the link to ${l.number} to ${l.candidateEmail} again?`;
    if (!window.confirm(ask)) return;
    setBusy(`${kind}:${l.id}`);
    try {
      const json = kind === "resend" ? { resend: true } : { email: kind === "email" };
      const { letter } = await api<{ letter: HrLetter }>(`/api/hr/letters/${l.id}/send`, { method: "POST", json });
      upsertRow(letter);
      flash(kind === "mark" ? `${letter.number} marked as sent and locked.` : `Emailed ${letter.number} to ${letter.candidateEmail}.`);
    } catch (e) {
      handle(e);
    } finally {
      setBusy(null);
    }
  };

  /** One click: a joining letter draft from an accepted offer. */
  const makeJoining = async (offer: HrLetter) => {
    setBusy(`join:${offer.id}`);
    try {
      const { letter } = await api<{ letter: HrLetter }>("/api/hr/letters", { method: "POST", json: { fromOfferId: offer.id } });
      upsertRow(letter);
      setDraft(toDraft(letter));
      flash(`Joining letter ${letter.number} created as a draft. Check the details, then send it.`);
    } catch (e) {
      handle(e);
    } finally {
      setBusy(null);
    }
  };

  const copyLink = async (l: HrLetter) => {
    const link = `${window.location.origin}/letter/${l.token}`;
    try {
      await navigator.clipboard.writeText(link);
      flash("Candidate link copied.");
    } catch {
      window.prompt("Copy the candidate link:", link);
    }
  };

  const remove = async (l: HrLetter) => {
    if (!window.confirm(`Delete draft ${l.number} for ${l.candidateName}?`)) return;
    setBusy(`del:${l.id}`);
    try {
      await api(`/api/hr/letters/${l.id}`, { method: "DELETE" });
      setRows((rs) => rs?.filter((r) => r.id !== l.id) ?? null);
      flash("Draft deleted.");
    } catch (e) {
      handle(e);
    } finally {
      setBusy(null);
    }
  };

  // ---------------------------------------------------------------- editor
  if (draft) {
    const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setDraft((d) => (d ? { ...d, [k]: v } : d));
    const setLine = (i: number, patch: Partial<SalaryLine>) => set("salaryBreakup", draft.salaryBreakup.map((s, j) => (j === i ? { ...s, ...patch } : s)));
    const monthly = breakupMonthly(draft.salaryBreakup);
    const mismatch = draft.useBreakup && monthly > 0 && monthly * 12 !== draft.ctcAnnual;
    const text = (k: keyof Draft, label: string, opts: { placeholder?: string; type?: string; span?: boolean; required?: boolean } = {}) => (
      <div className={opts.span ? "sm:col-span-2" : ""}>
        <label className={labelCls} htmlFor={`hr-${k}`}>
          {label}
          {opts.required ? " *" : ""}
        </label>
        <input
          id={`hr-${k}`}
          type={opts.type ?? "text"}
          className={inputCls}
          placeholder={opts.placeholder}
          value={draft[k] as string}
          onChange={(e) => set(k, e.target.value as never)}
        />
      </div>
    );

    const offerNumber = draft.offerId ? rows?.find((r) => r.id === draft.offerId)?.number : null;
    return (
      <section ref={editorRef} className="scroll-mt-[7.5rem] grid gap-6 lg:grid-cols-2 lg:h-[calc(100vh-8.5rem)]">
        <div className={`${cardCls} p-6 sm:p-8 min-w-0 lg:overflow-y-auto overscroll-contain`}>
        <div className="flex items-center justify-between gap-3 mb-6">
          <button type="button" onClick={() => setDraft(null)} className={ghostBtn}>
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden /> Back
          </button>
          <h2 className="text-lg font-extrabold text-white">{`${draft.id ? "Edit" : "New"} ${LETTER_WORDS[draft.type].name.toLowerCase()}`}</h2>
        </div>

        <h3 className="text-sm font-extrabold text-white mb-3">Candidate</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {text("candidateName", "Full name", { required: true })}
          {text("candidateEmail", "Email", { type: "email", required: true })}
          {text("candidatePhone", "Phone")}
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="hr-address">Address (printed under the name)</label>
            <textarea id="hr-address" rows={2} className={`${inputCls} resize-y`} value={draft.candidateAddress} onChange={(e) => set("candidateAddress", e.target.value)} />
          </div>
        </div>

        <h3 className="text-sm font-extrabold text-white mt-8 mb-3">Role</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {text("designation", "Designation", { required: true, placeholder: "Frontend Developer" })}
          {text("department", "Department", { placeholder: "Development" })}
          <div>
            <label className={labelCls} htmlFor="hr-emptype">Employment type</label>
            <select id="hr-emptype" className={inputCls} value={draft.employmentType} onChange={(e) => set("employmentType", e.target.value)}>
              {EMPLOYMENT_TYPES.map((t) => (
                <option key={t} value={t} className="bg-[#111828]">
                  {t}
                </option>
              ))}
            </select>
          </div>
          {text("joiningDate", "Date of joining", { type: "date", required: draft.type === "JOINING" })}
          {text("workLocation", "Work location", { placeholder: "Office / Remote / Hybrid" })}
          {text("reportingTo", "Reporting to")}
          {text("workHours", "Working hours", { placeholder: "10:00 am to 7:00 pm, Monday to Saturday" })}
          {text("probation", "Probation", { placeholder: "3 months" })}
          {text("noticePeriod", "Notice period", { placeholder: "30 days" })}
          {text("validUntil", LETTER_WORDS[draft.type].deadline, { type: "date" })}
        </div>

        <h3 className="text-sm font-extrabold text-white mt-8 mb-3">Compensation</h3>
        <div className="grid sm:grid-cols-2 gap-4 items-end">
          <div>
            <label className={labelCls} htmlFor="hr-ctc">Annual CTC (₹){draft.type === "OFFER" ? " *" : " (leave empty to leave out the salary section)"}</label>
            <input
              id="hr-ctc"
              type="number"
              min={0}
              step={1000}
              className={inputCls}
              value={draft.ctcAnnual || ""}
              onChange={(e) => set("ctcAnnual", Math.max(0, Math.round(Number(e.target.value) || 0)))}
            />
          </div>
          <p className="text-xs text-slate-400 pb-3">{draft.ctcAnnual > 0 ? `${inr(draft.ctcAnnual)}: Rupees ${rupeesInWords(draft.ctcAnnual)} only` : "Printed in figures and in words."}</p>
        </div>
        <label className="mt-4 flex items-center gap-2 text-sm text-slate-300 cursor-pointer w-fit">
          <input type="checkbox" checked={draft.useBreakup} onChange={(e) => set("useBreakup", e.target.checked)} className="accent-[#3B6EF5]" />
          Add a monthly salary breakup (optional)
        </label>
        {draft.useBreakup && (
          <div className="mt-3">
            <ul className="space-y-2">
              {draft.salaryBreakup.map((s, i) => (
                <li key={i} className="grid grid-cols-[1fr_160px_auto] gap-2">
                  <input aria-label={`Component ${i + 1}`} className={inputCls} value={s.label} onChange={(e) => setLine(i, { label: e.target.value })} />
                  <input
                    aria-label={`Component ${i + 1} monthly amount in rupees`}
                    type="number"
                    min={0}
                    step={100}
                    className={inputCls}
                    placeholder="₹ per month"
                    value={s.monthly || ""}
                    onChange={(e) => setLine(i, { monthly: Math.max(0, Math.round(Number(e.target.value) || 0)) })}
                  />
                  <button
                    type="button"
                    aria-label={`Remove component ${i + 1}`}
                    className={iconBtn}
                    onClick={() => set("salaryBreakup", draft.salaryBreakup.filter((_, j) => j !== i))}
                  >
                    <X className="w-4 h-4" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => set("salaryBreakup", [...draft.salaryBreakup, { label: "", monthly: 0 }])} className={`${ghostBtn} mt-3`}>
              <Plus className="w-3.5 h-3.5" aria-hidden /> Add component
            </button>
            <p className="mt-3 text-sm text-slate-300">
              Monthly total <strong className="text-white">{inr(monthly)}</strong> · Annual <strong className="text-white">{inr(monthly * 12)}</strong>
            </p>
            {mismatch && (
              <p className="mt-2 flex items-center gap-2 text-xs font-semibold text-amber-300">
                <AlertTriangle className="w-3.5 h-3.5" aria-hidden /> The breakup adds up to {inr(monthly * 12)} a year, not the CTC of {inr(draft.ctcAnnual)}. Check before sending.
              </p>
            )}
          </div>
        )}

        <h3 className="text-sm font-extrabold text-white mt-8 mb-3">Letter text</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="hr-intro">Opening paragraph (leave empty for the standard one)</label>
            <textarea id="hr-intro" rows={3} className={`${inputCls} resize-y`} value={draft.intro} onChange={(e) => set("intro", e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="hr-terms">Terms (one per line)</label>
            <textarea id="hr-terms" rows={6} className={`${inputCls} resize-y`} value={draft.terms} onChange={(e) => set("terms", e.target.value)} />
          </div>
          {text("signatoryName", "Signed by (name)")}
          {text("signatoryTitle", "Signatory designation")}
        </div>

        <div className="mt-8 flex flex-wrap justify-end gap-3">
          <button type="button" onClick={() => setDraft(null)} className={ghostBtn}>
            Cancel
          </button>
          <button type="button" onClick={save} disabled={busy === "save"} className={primaryBtn}>
            {busy === "save" && <Loader2 className="w-4 h-4 animate-spin" aria-hidden />}
            {draft.id ? "Save changes" : "Save draft"}
          </button>
        </div>
        </div>

        <div className={`${cardCls} p-4 sm:p-5 min-w-0 lg:overflow-y-auto overscroll-contain`} aria-label="Live preview of the letter">
          <p className="mb-3 flex items-center justify-between gap-2 text-xs font-bold text-slate-400">
            <span>Live preview, as it prints</span>
            <span className="font-semibold text-slate-500">Updates as you type</span>
          </p>
          <LetterPreview letter={draftToLetter(draft)} head={head} offerNumber={offerNumber} />
        </div>
      </section>
    );
  }

  // ---------------------------------------------------------------- list
  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-white">HR letters</h1>
          <p className="text-sm text-slate-400 mt-1">
            Write a letter, preview it on the letterhead, then email the candidate a link to accept online. Only drafts can be edited or deleted.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setDefaultsForm(defaultsForm ? null : { ...defaults })} aria-expanded={!!defaultsForm} className={ghostBtn}>
            <Settings2 className="w-3.5 h-3.5" aria-hidden /> HR defaults
          </button>
          <button type="button" onClick={() => setDraft(emptyDraft("JOINING", defaults))} className={ghostBtn}>
            <FilePlus2 className="w-3.5 h-3.5" aria-hidden /> New joining letter
          </button>
          <button type="button" onClick={() => setDraft(emptyDraft("OFFER", defaults))} className={primaryBtn}>
            <FilePlus2 className="w-4 h-4" aria-hidden /> New offer letter
          </button>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-2">
        {(["ALL", ...LETTER_STATUSES] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`${ghostBtn} ${filter === f ? "bg-white/10 text-white" : ""}`}
          >
            {f === "ALL" ? "All" : f.charAt(0) + f.slice(1).toLowerCase()}
            <span className="text-slate-500">{f === "ALL" ? rows?.length ?? 0 : rows?.filter((r) => r.status === f).length ?? 0}</span>
          </button>
        ))}
        <input
          aria-label="Search letters"
          className={`${inputCls} sm:max-w-xs sm:ml-auto py-2`}
          placeholder="Search name, email, role or number"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {defaultsForm && (
        <div className={`${cardCls} p-6 mb-6`}>
          <h2 className="text-base font-extrabold text-white">HR defaults</h2>
          <p className="text-sm text-slate-400 mt-1">Every new letter starts with these. You can still change them in each letter. Letters already written are not changed.</p>
          <div className="mt-5 grid sm:grid-cols-2 gap-4">
            {(
              [
                ["signatoryName", "Signatory name", "Asha Verma"],
                ["signatoryTitle", "Signatory designation", "HR Manager"],
                ["workLocation", "Work location", "Office / Remote / Hybrid"],
                ["probation", "Probation period", "3 months"],
              ] as const
            ).map(([k, label, ph]) => (
              <div key={k}>
                <label className={labelCls} htmlFor={`hd-${k}`}>{label}</label>
                <input id={`hd-${k}`} className={inputCls} placeholder={ph} value={defaultsForm[k]} onChange={(e) => setDefaultsForm({ ...defaultsForm, [k]: e.target.value })} />
              </div>
            ))}
            <div>
              <label className={labelCls} htmlFor="hd-type">Job type</label>
              <select id="hd-type" className={inputCls} value={defaultsForm.employmentType} onChange={(e) => setDefaultsForm({ ...defaultsForm, employmentType: e.target.value })}>
                {EMPLOYMENT_TYPES.map((t) => (
                  <option key={t} value={t} className="bg-[#111828]">
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls} htmlFor="hd-days">Days to accept an offer</label>
              <input
                id="hd-days"
                type="number"
                min={1}
                max={90}
                className={inputCls}
                value={defaultsForm.offerValidDays || ""}
                onChange={(e) => setDefaultsForm({ ...defaultsForm, offerValidDays: Math.round(Number(e.target.value) || 0) })}
              />
              <p className="mt-1 text-[11px] text-slate-500">The last date on a new offer is today plus this many days.</p>
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls} htmlFor="hd-terms">Extra terms (one per line, added after the standard terms)</label>
              <textarea id="hd-terms" rows={4} className={`${inputCls} resize-y`} value={defaultsForm.extraTerms} onChange={(e) => setDefaultsForm({ ...defaultsForm, extraTerms: e.target.value })} />
            </div>
          </div>
          <div className="mt-5 flex flex-wrap justify-end gap-3">
            <button type="button" onClick={() => setDefaultsForm(null)} className={ghostBtn}>
              Cancel
            </button>
            <button type="button" onClick={saveDefaults} disabled={busy === "defaults"} className={primaryBtn}>
              {busy === "defaults" && <Loader2 className="w-4 h-4 animate-spin" aria-hidden />} Save defaults
            </button>
          </div>
        </div>
      )}

      {error && <p className="text-sm text-red-300">{error}</p>}
      {!rows && !error && (
        <p className="text-sm text-slate-400 flex items-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden /> Loading…
        </p>
      )}
      {rows && shown.length === 0 && (
        <div className={`${cardCls} p-10 text-center text-slate-400`}>
          {rows.length === 0 ? "No letters yet. Click New offer letter to write the first one." : "No letters match this filter."}
        </div>
      )}

      {shown.length > 0 && (
        <ul className="space-y-4">
          {shown.map((l) => {
            const isDraft = l.status === "DRAFT";
            const blockers = isDraft ? sendBlockers(l) : [];
            const joiningFor = l.type === "OFFER" ? rows?.find((r) => r.type === "JOINING" && r.offerId === l.id) : undefined;
            const lapsed = l.status === "SENT" && isPastDeadline(l.validUntil);
            return (
              <li key={l.id} className={`${cardCls} p-5 sm:p-6`}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <StatusBadge status={l.status} />
                      <span className="text-[11px] text-slate-500">{l.number}</span>
                      <span className="text-[11px] text-slate-500">· {l.type === "OFFER" ? "Offer letter" : "Joining letter"}</span>
                    </div>
                    <p className="mt-1.5 text-base font-bold text-white">{l.candidateName}</p>
                    <p className="text-sm text-slate-400">
                      {l.designation}
                      {l.department ? ` · ${l.department}` : ""} · {l.candidateEmail}
                    </p>
                  </div>
                  {l.ctcAnnual > 0 && (
                    <p className="text-right text-lg font-extrabold text-white">
                      {inr(l.ctcAnnual)}
                      <span className="block text-[11px] font-semibold text-slate-500">CTC per year</span>
                    </p>
                  )}
                </div>

                <p className="mt-3 text-[11px] text-slate-500 flex flex-wrap gap-x-4 gap-y-1">
                  <span>Created {fmtDateTime(l.createdAt)}</span>
                  {l.createdBy && <span>by {l.createdBy}</span>}
                  {l.sentAt && <span>Sent {fmtDateTime(l.sentAt)}</span>}
                  {l.respondedAt && (
                    <span className={l.status === "ACCEPTED" ? "text-emerald-400" : "text-red-300"}>
                      {l.status === "ACCEPTED" ? LETTER_WORDS[l.type === "JOINING" ? "JOINING" : "OFFER"].accepted : "Declined"} online {fmtDateTime(l.respondedAt)}
                    </span>
                  )}
                  {lapsed && <span className="text-amber-300">Last date passed without a reply</span>}
                </p>
                {l.responseNote && <p className="mt-2 text-sm text-slate-300 border-l-2 border-white/10 pl-3">“{l.responseNote}”</p>}

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <a href={`/admin/hr/letter/${l.id}`} target="_blank" rel="noreferrer" className={ghostBtn}>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden /> Preview / PDF
                  </a>
                  {isDraft ? (
                    <>
                      <button type="button" onClick={() => setDraft(toDraft(l))} className={ghostBtn}>
                        <Pencil className="w-3.5 h-3.5" aria-hidden /> Edit
                      </button>
                      <button
                        type="button"
                        disabled={!!busy || blockers.length > 0}
                        title={blockers.join(" ") || undefined}
                        onClick={() => send(l, "email")}
                        className={ghostBtn}
                      >
                        {busy === `email:${l.id}` ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden /> : <Send className="w-3.5 h-3.5" aria-hidden />} Email to candidate
                      </button>
                      <button
                        type="button"
                        disabled={!!busy || blockers.length > 0}
                        title={blockers.join(" ") || undefined}
                        onClick={() => send(l, "mark")}
                        className={ghostBtn}
                      >
                        {busy === `mark:${l.id}` ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden /> : <BadgeCheck className="w-3.5 h-3.5" aria-hidden />} Mark as sent (no email)
                      </button>
                      <button type="button" disabled={!!busy} onClick={() => remove(l)} className={`${ghostBtn} hover:text-red-300`}>
                        {busy === `del:${l.id}` ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden /> : <Trash2 className="w-3.5 h-3.5" aria-hidden />} Delete
                      </button>
                    </>
                  ) : (
                    <>
                      <button type="button" onClick={() => copyLink(l)} className={ghostBtn}>
                        <Copy className="w-3.5 h-3.5" aria-hidden /> Copy candidate link
                      </button>
                      {canRespond(l) && (
                        <button type="button" disabled={!!busy} onClick={() => send(l, "resend")} className={ghostBtn}>
                          {busy === `resend:${l.id}` ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden /> : <Mail className="w-3.5 h-3.5" aria-hidden />} Email again
                        </button>
                      )}
                      {l.type === "OFFER" && l.status === "ACCEPTED" && !joiningFor && (
                        <button type="button" disabled={!!busy} onClick={() => makeJoining(l)} className={primaryBtn.replace("px-5 py-3", "px-3.5 py-2").replace("text-sm", "text-xs")}>
                          {busy === `join:${l.id}` ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden /> : <CheckCircle2 className="w-3.5 h-3.5" aria-hidden />} Create joining letter
                        </button>
                      )}
                      {joiningFor && <span className="text-xs text-slate-400">Joining letter {joiningFor.number}</span>}
                      <span className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Lock className="w-3.5 h-3.5" aria-hidden /> Locked
                      </span>
                    </>
                  )}
                </div>
                {blockers.length > 0 && (
                  <ul className="mt-3 space-y-1 text-xs font-semibold text-amber-300">
                    {blockers.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden /> {b}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
