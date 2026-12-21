"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronDown, Download, FileSignature, Inbox, Loader2, Mail, MessageCircle, Phone, Search, Trash2 } from "lucide-react";
import type { Inquiry } from "@prisma/client";
import { INQUIRY_STATUSES } from "@/lib/inquiries";
import type { PanelProps } from "./AdminDashboard";
import { api, cardCls, fmtDateTime, ghostBtn, iconBtn, inputCls, UnauthorizedError } from "./ui";
import StatusBadge from "./StatusBadge";
import EmailTest, { EmailBadge } from "./EmailTest";
import type { ProposalPrefill } from "./ProposalsPanel";

type Row = Omit<Inquiry, "createdAt" | "updatedAt"> & { createdAt: string; updatedAt: string };

function toCsv(rows: Row[]) {
  const cols = ["createdAt", "name", "email", "phone", "service", "budget", "status", "source", "message", "notes", "pageUrl", "emailStatus", "emailError"] as const;
  const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  return [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\r\n");
}

export default function InquiriesPanel({ flash, onUnauthorized, onCreateProposal }: PanelProps & { onCreateProposal?: (p: ProposalPrefill) => void }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<string>("ALL");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);

  const handle = useCallback(
    (e: unknown) => {
      if (e instanceof UnauthorizedError) return onUnauthorized();
      flash(e instanceof Error ? e.message : "Something went wrong.", "error");
    },
    [flash, onUnauthorized]
  );

  useEffect(() => {
    api<{ inquiries: Row[] }>("/api/inquiries")
      .then((data) => setRows(data.inquiries))
      .catch((e) => {
        if (e instanceof UnauthorizedError) return onUnauthorized();
        setError(e instanceof Error ? e.message : "Could not load inquiries.");
      });
  }, [onUnauthorized]);

  const update = async (id: string, patch: { status?: string; notes?: string }) => {
    setBusy(id);
    try {
      const { inquiry } = await api<{ inquiry: Row }>(`/api/inquiries/${id}`, { method: "PATCH", json: patch });
      setRows((rs) => rs?.map((r) => (r.id === id ? inquiry : r)) ?? null);
      flash(patch.status ? `Marked as ${patch.status.toLowerCase()}.` : "Notes saved.");
    } catch (e) {
      handle(e);
    } finally {
      setBusy(null);
    }
  };

  const remove = async (r: Row) => {
    if (!window.confirm(`Delete the inquiry from ${r.name}? This cannot be undone.`)) return;
    setBusy(r.id);
    try {
      await api(`/api/inquiries/${r.id}`, { method: "DELETE" });
      setRows((rs) => rs?.filter((x) => x.id !== r.id) ?? null);
      flash("Inquiry deleted.");
    } catch (e) {
      handle(e);
    } finally {
      setBusy(null);
    }
  };

  const exportCsv = (list: Row[]) => {
    const blob = new Blob(["﻿" + toCsv(list)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!rows) {
    return error ? (
      <p className="text-sm text-rose-400">{error}</p>
    ) : (
      <Loader2 className="w-6 h-6 animate-spin text-slate-400 mx-auto mt-16" aria-label="Loading" />
    );
  }

  const q = query.trim().toLowerCase();
  const visible = rows.filter(
    (r) =>
      (filter === "ALL" || r.status === filter) &&
      (!q || [r.name, r.email, r.phone, r.service, r.message].some((v) => v.toLowerCase().includes(q)))
  );
  const countBy = (s: string) => rows.filter((r) => r.status === s).length;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Inquiries</h1>
          <p className="text-sm text-slate-400 mt-1.5">
            {rows.length} total · {countBy("NEW")} new
          </p>
        </div>
        <button type="button" onClick={() => exportCsv(visible)} disabled={!visible.length} className={ghostBtn}>
          <Download className="w-3.5 h-3.5" aria-hidden /> Export CSV
        </button>
      </div>

      <EmailTest onUnauthorized={onUnauthorized} />

      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative md:max-w-xs flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" aria-hidden />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, email, service..."
            aria-label="Search inquiries"
            className={`${inputCls} pl-11`}
          />
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by status">
          {["ALL", ...INQUIRY_STATUSES].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              aria-pressed={filter === s}
              className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer border transition-colors ${
                filter === s ? "bg-white text-[#050714] border-white" : "border-white/10 text-slate-300 hover:bg-white/5"
              }`}
            >
              {s === "ALL" ? `All (${rows.length})` : `${s.charAt(0)}${s.slice(1).toLowerCase()} (${countBy(s)})`}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className={`${cardCls} p-12 text-center`}>
          <Inbox className="w-8 h-8 text-slate-500 mx-auto mb-3" aria-hidden />
          <p className="text-white font-semibold">{rows.length ? "No inquiries match your filters" : "No inquiries yet"}</p>
          <p className="text-sm text-slate-400 mt-1.5">
            {rows.length ? "Try a different status or keyword." : "Submissions from the contact form will appear here."}
          </p>
        </div>
      ) : (
        <ul className={`${cardCls} divide-y divide-white/5 overflow-hidden`}>
          {visible.map((r) => {
            const open = openId === r.id;
            const wa = r.phone.replace(/\D/g, "");
            return (
              <li key={r.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : r.id)}
                  aria-expanded={open}
                  className="w-full p-5 flex items-center gap-4 text-left hover:bg-white/[0.02] cursor-pointer"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <StatusBadge status={r.status} />
                      <EmailBadge status={r.emailStatus} />
                      <span className="text-[11px] text-slate-500">{fmtDateTime(r.createdAt)}</span>
                    </div>
                    <div className="text-sm font-bold text-white truncate">
                      {r.name} <span className="font-normal text-slate-400">· {r.service}</span>
                    </div>
                    <div className="text-xs text-slate-500 truncate mt-0.5">{r.message}</div>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
                </button>

                {open && (
                  <div className="px-5 pb-6 grid lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <dl className="grid grid-cols-[110px_1fr] gap-y-2 text-sm">
                        <dt className="text-slate-500">Email</dt>
                        <dd className="text-white break-all">{r.email || "—"}</dd>
                        <dt className="text-slate-500">Phone</dt>
                        <dd className="text-white">{r.phone}</dd>
                        <dt className="text-slate-500">Budget</dt>
                        <dd className="text-white">{r.budget || "—"}</dd>
                        <dt className="text-slate-500">Source</dt>
                        <dd className="text-white">{r.source}</dd>
                        {r.pageUrl && (
                          <>
                            <dt className="text-slate-500">Page</dt>
                            <dd className="text-white break-all">
                              <a href={r.pageUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-4 hover:decoration-white">
                                {r.pageUrl.replace(/^https?:\/\/[^/]+/, "") || "/"}
                              </a>
                            </dd>
                          </>
                        )}
                        <dt className="text-slate-500">Email to you</dt>
                        <dd className="text-white">
                          {r.emailStatus ? <EmailBadge status={r.emailStatus} /> : <span className="text-slate-500">Not recorded (older enquiry)</span>}
                          {r.emailError && <p className="mt-1.5 text-xs text-amber-200/90">{r.emailError}</p>}
                        </dd>
                      </dl>
                      <div>
                        <div className="text-xs font-bold text-slate-400 mb-1.5">Message</div>
                        <p className="text-sm text-slate-200 whitespace-pre-line rounded-xl bg-white/[0.03] border border-white/10 p-4">
                          {r.message || "No message added."}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {r.email && (
                          <a href={`mailto:${r.email}?subject=${encodeURIComponent(`Re: Your ${r.service} inquiry`)}`} className={ghostBtn}>
                            <Mail className="w-3.5 h-3.5" aria-hidden /> Email
                          </a>
                        )}
                        <a href={`tel:${r.phone.replace(/\s/g, "")}`} className={ghostBtn}>
                          <Phone className="w-3.5 h-3.5" aria-hidden /> Call
                        </a>
                        {wa.length >= 7 && (
                          <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
                            <MessageCircle className="w-3.5 h-3.5" aria-hidden /> WhatsApp
                          </a>
                        )}
                        {onCreateProposal && (
                          <button
                            type="button"
                            onClick={() =>
                              onCreateProposal({ inquiryId: r.id, clientName: r.name, clientEmail: r.email, clientPhone: r.phone, service: r.service })
                            }
                            className={ghostBtn}
                          >
                            <FileSignature className="w-3.5 h-3.5" aria-hidden /> Create proposal
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label htmlFor={`st-${r.id}`} className="block text-xs font-bold text-slate-400 mb-1.5">
                          Status
                        </label>
                        <select
                          id={`st-${r.id}`}
                          value={r.status}
                          disabled={busy === r.id}
                          onChange={(e) => update(r.id, { status: e.target.value })}
                          className={inputCls}
                        >
                          {INQUIRY_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s.charAt(0) + s.slice(1).toLowerCase()}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor={`nt-${r.id}`} className="block text-xs font-bold text-slate-400 mb-1.5">
                          Internal notes
                        </label>
                        <textarea
                          id={`nt-${r.id}`}
                          rows={4}
                          value={notes[r.id] ?? r.notes ?? ""}
                          onChange={(e) => setNotes((n) => ({ ...n, [r.id]: e.target.value }))}
                          placeholder="Call summary, follow-up date, quote sent..."
                          className={`${inputCls} resize-y`}
                        />
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          disabled={busy === r.id || (notes[r.id] ?? r.notes ?? "") === (r.notes ?? "")}
                          onClick={() => update(r.id, { notes: notes[r.id] ?? "" })}
                          className={ghostBtn}
                        >
                          {busy === r.id && <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden />} Save notes
                        </button>
                        <button type="button" onClick={() => remove(r)} disabled={busy === r.id} title="Delete inquiry" className={`${iconBtn} hover:text-rose-400`}>
                          <Trash2 className="w-4 h-4" aria-hidden />
                          <span className="sr-only">Delete inquiry</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
