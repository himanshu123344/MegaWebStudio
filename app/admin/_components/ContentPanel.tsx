"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  ChevronDown,
  ExternalLink,
  ImageIcon,
  Loader2,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Search,
  Trash2,
  X,
} from "lucide-react";
import type { DocDetail, DocGroup, DocSummary, Field } from "@/lib/cms/types";
import type { PanelProps } from "./AdminDashboard";
import MediaPicker from "./MediaPicker";
import { api, cardCls, fmtDateTime, ghostBtn, iconBtn, inputCls, labelCls, primaryBtn, UnauthorizedError } from "./ui";

type Row = DocSummary & { custom: boolean; updatedAt?: string };
type Obj = Record<string, unknown>;

const GROUPS: DocGroup[] = ["Main pages", "Whole website", "Service categories", "Services", "Industry pages", "Legal pages"];
const RICH_HELP = "Empty line = new paragraph · **bold** · [link text](/page) · start a line with “- ” for a list";

/** An empty value for a field, used when adding a new item to a list. */
function emptyFor(f: Field): unknown {
  switch (f.type) {
    case "toggle":
      return false;
    case "strings":
    case "list":
      return [];
    case "group":
      return Object.fromEntries((f.fields ?? []).map((x) => [x.key, emptyFor(x)]));
    default:
      return "";
  }
}
const emptyItem = (fields: Field[]) => Object.fromEntries(fields.map((x) => [x.key, emptyFor(x)]));

function move<T>(arr: T[], i: number, d: number): T[] {
  const j = i + d;
  if (j < 0 || j >= arr.length) return arr;
  const out = [...arr];
  [out[i], out[j]] = [out[j], out[i]];
  return out;
}

const asStr = (v: unknown) => (typeof v === "string" ? v : "");
const asArr = (v: unknown) => (Array.isArray(v) ? v : []);
const asObj = (v: unknown): Obj => (v && typeof v === "object" && !Array.isArray(v) ? (v as Obj) : {});

type Ctx = { openPicker: (done: (url: string) => void) => void };

function Help({ text }: { text?: string }) {
  return text ? <p className="mt-1.5 text-xs text-slate-500">{text}</p> : null;
}

/** One field of any kind. Lists and boxes render their own fields inside. */
function FieldEditor({ field, value, onChange, ctx, id }: { field: Field; value: unknown; onChange: (v: unknown) => void; ctx: Ctx; id: string }) {
  switch (field.type) {
    case "text":
      return (
        <div>
          <label className={labelCls} htmlFor={id}>
            {field.label}
          </label>
          <input id={id} value={asStr(value)} onChange={(e) => onChange(e.target.value)} className={inputCls} />
          <Help text={field.help} />
        </div>
      );
    case "textarea":
    case "rich":
      return (
        <div>
          <label className={labelCls} htmlFor={id}>
            {field.label}
          </label>
          <textarea
            id={id}
            rows={field.rows ?? 3}
            value={asStr(value)}
            onChange={(e) => onChange(e.target.value)}
            className={`${inputCls} resize-y leading-relaxed`}
          />
          <Help text={field.type === "rich" ? [field.help, RICH_HELP].filter(Boolean).join(" ") : field.help} />
        </div>
      );
    case "toggle":
      return (
        <div>
          <label className="flex items-center gap-3 text-sm font-semibold text-slate-200 cursor-pointer">
            <input type="checkbox" checked={value === true} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-[#3B6EF5]" />
            {field.label}
          </label>
          <Help text={field.help} />
        </div>
      );
    case "image": {
      const src = asStr(value);
      return (
        <div>
          <span className={labelCls}>{field.label}</span>
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex h-20 w-28 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/5">
              {src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src} alt="" className="h-full w-full object-cover" />
              ) : (
                <ImageIcon className="h-6 w-6 text-slate-600" aria-hidden />
              )}
            </span>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => ctx.openPicker(onChange)} className={ghostBtn}>
                <ImageIcon className="h-3.5 w-3.5" aria-hidden /> {src ? "Change picture" : "Choose picture"}
              </button>
              {src && (
                <button type="button" onClick={() => onChange("")} className={ghostBtn}>
                  <X className="h-3.5 w-3.5" aria-hidden /> Remove
                </button>
              )}
            </div>
          </div>
          <Help text={field.help} />
        </div>
      );
    }
    case "strings": {
      const items = asArr(value).map(asStr);
      return (
        <div>
          <span className={labelCls}>{field.label}</span>
          <ul className="space-y-2">
            {items.map((s, i) => (
              <li key={i} className="flex items-start gap-2">
                <textarea
                  rows={s.length > 90 ? 3 : 1}
                  value={s}
                  aria-label={`${field.itemLabel ?? "Item"} ${i + 1}`}
                  onChange={(e) => onChange(items.map((x, j) => (j === i ? e.target.value : x)))}
                  className={`${inputCls} resize-y py-2.5`}
                />
                {!field.fixed && (
                  <span className="flex shrink-0 gap-1 pt-1">
                    <button type="button" className={iconBtn} onClick={() => onChange(move(items, i, -1))} disabled={i === 0} aria-label="Move up">
                      <ArrowUp className="h-3.5 w-3.5" aria-hidden />
                    </button>
                    <button type="button" className={iconBtn} onClick={() => onChange(move(items, i, 1))} disabled={i === items.length - 1} aria-label="Move down">
                      <ArrowDown className="h-3.5 w-3.5" aria-hidden />
                    </button>
                    <button type="button" className={iconBtn} onClick={() => onChange(items.filter((_, j) => j !== i))} aria-label="Remove">
                      <Trash2 className="h-3.5 w-3.5" aria-hidden />
                    </button>
                  </span>
                )}
              </li>
            ))}
          </ul>
          {!field.fixed && (
            <button type="button" onClick={() => onChange([...items, ""])} className={`${ghostBtn} mt-2`}>
              <Plus className="h-3.5 w-3.5" aria-hidden /> Add {(field.itemLabel ?? "item").toLowerCase()}
            </button>
          )}
          <Help text={field.help} />
        </div>
      );
    }
    case "list":
      return <ListEditor field={field} value={value} onChange={onChange} ctx={ctx} id={id} />;
    case "group": {
      const obj = asObj(value);
      return (
        <section className={`${cardCls} p-5 sm:p-6`}>
          <h3 className="font-bold text-white">{field.label}</h3>
          <Help text={field.help} />
          <div className="mt-5 space-y-5">
            {(field.fields ?? []).map((f) => (
              <FieldEditor key={f.key} id={`${id}-${f.key}`} field={f} value={obj[f.key]} onChange={(v) => onChange({ ...obj, [f.key]: v })} ctx={ctx} />
            ))}
          </div>
        </section>
      );
    }
  }
}

function ListEditor({ field, value, onChange, ctx, id }: { field: Field; value: unknown; onChange: (v: unknown) => void; ctx: Ctx; id: string }) {
  const items = asArr(value).map(asObj);
  const [open, setOpen] = useState<number | null>(null);
  const fields = field.fields ?? [];
  const name = field.itemLabel ?? "Item";

  return (
    <div>
      <span className={labelCls}>
        {field.label} <span className="font-normal text-slate-500">({items.length})</span>
      </span>
      <Help text={field.help} />
      <ul className="mt-2 space-y-2">
        {items.map((item, i) => {
          const title = asStr(item[field.titleKey ?? ""]).trim();
          const isOpen = open === i;
          return (
            <li key={i} className="rounded-2xl border border-white/10 bg-white/[0.02]">
              <div className="flex items-center gap-2 px-3 py-2">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex min-w-0 flex-1 items-center gap-2 py-1 text-left text-sm cursor-pointer"
                >
                  <ChevronDown className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${isOpen ? "" : "-rotate-90"}`} aria-hidden />
                  <span className="shrink-0 text-xs font-bold text-slate-500">
                    {name} {i + 1}
                  </span>
                  <span className="truncate font-semibold text-slate-200">{title || "(empty)"}</span>
                </button>
                {!field.fixed && (
                  <span className="flex shrink-0 gap-1">
                    <button type="button" className={iconBtn} onClick={() => onChange(move(items, i, -1))} disabled={i === 0} aria-label="Move up">
                      <ArrowUp className="h-3.5 w-3.5" aria-hidden />
                    </button>
                    <button type="button" className={iconBtn} onClick={() => onChange(move(items, i, 1))} disabled={i === items.length - 1} aria-label="Move down">
                      <ArrowDown className="h-3.5 w-3.5" aria-hidden />
                    </button>
                    <button
                      type="button"
                      className={iconBtn}
                      onClick={() => {
                        if (window.confirm(`Remove ${name.toLowerCase()} ${i + 1}${title ? ` “${title.slice(0, 40)}”` : ""}?`)) {
                          onChange(items.filter((_, j) => j !== i));
                          setOpen(null);
                        }
                      }}
                      aria-label="Remove"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden />
                    </button>
                  </span>
                )}
              </div>
              {isOpen && (
                <div className="space-y-5 border-t border-white/10 p-4">
                  {fields.map((f) => (
                    <FieldEditor
                      key={f.key}
                      id={`${id}-${i}-${f.key}`}
                      field={f}
                      value={item[f.key]}
                      onChange={(v) => onChange(items.map((x, j) => (j === i ? { ...x, [f.key]: v } : x)))}
                      ctx={ctx}
                    />
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {!field.fixed && (
        <button
          type="button"
          onClick={() => {
            onChange([...items, emptyItem(fields)]);
            setOpen(items.length);
          }}
          className={`${ghostBtn} mt-2`}
        >
          <Plus className="h-3.5 w-3.5" aria-hidden /> Add {name.toLowerCase()}
        </button>
      )}
    </div>
  );
}

export default function ContentPanel({ flash, onUnauthorized }: PanelProps) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [ready, setReady] = useState(true);
  const [listError, setListError] = useState("");
  const [query, setQuery] = useState("");
  const [doc, setDoc] = useState<DocDetail | null>(null);
  const [draft, setDraft] = useState<unknown>(null);
  const [saved, setSaved] = useState("");
  const [saving, setSaving] = useState(false);
  const [picker, setPicker] = useState<((url: string) => void) | null>(null);

  const fail = useCallback(
    (e: unknown) => {
      if (e instanceof UnauthorizedError) return onUnauthorized();
      flash(e instanceof Error ? e.message : "Something went wrong.", "error");
    },
    [flash, onUnauthorized]
  );

  const loadList = useCallback(
    () =>
      api<{ ready: boolean; docs: Row[] }>("/api/admin/content").then((d) => {
        setReady(d.ready);
        setRows(d.docs);
      }),
    []
  );

  useEffect(() => {
    loadList().catch((e) => {
      if (e instanceof UnauthorizedError) return onUnauthorized();
      setListError(e instanceof Error ? e.message : "Could not load pages.");
    });
  }, [loadList, onUnauthorized]);

  const dirty = doc !== null && JSON.stringify(draft) !== saved;

  // Warn before leaving the browser tab with unsaved changes.
  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const open = async (key: string) => {
    try {
      const d = await api<{ ready: boolean; doc: DocDetail }>(`/api/admin/content?key=${encodeURIComponent(key)}`);
      setDoc(d.doc);
      setDraft(d.doc.value);
      setSaved(JSON.stringify(d.doc.value));
      window.scrollTo({ top: 0 });
    } catch (e) {
      fail(e);
    }
  };

  const close = () => {
    if (dirty && !window.confirm("You have changes that are not saved. Leave without saving?")) return;
    setDoc(null);
    loadList().catch(fail);
  };

  const save = async () => {
    if (!doc) return;
    setSaving(true);
    try {
      await api("/api/admin/content", { method: "PUT", json: { key: doc.key, value: draft } });
      setSaved(JSON.stringify(draft));
      setDoc({ ...doc, custom: true, updatedAt: new Date().toISOString() });
      flash("Saved. The website shows your changes now.");
    } catch (e) {
      fail(e);
    } finally {
      setSaving(false);
    }
  };

  const reset = async () => {
    if (!doc) return;
    if (!window.confirm(`Undo all your changes to “${doc.title}” and go back to the original text?`)) return;
    setSaving(true);
    try {
      await api(`/api/admin/content?key=${encodeURIComponent(doc.key)}`, { method: "DELETE" });
      setDraft(doc.defaults);
      setSaved(JSON.stringify(doc.defaults));
      setDoc({ ...doc, custom: false, value: doc.defaults, updatedAt: undefined });
      flash("Back to the original text.");
    } catch (e) {
      fail(e);
    } finally {
      setSaving(false);
    }
  };

  const ctx: Ctx = useMemo(() => ({ openPicker: (done) => setPicker(() => done) }), []);

  const pickerEl = picker && (
    <MediaPicker
      flash={flash}
      onUnauthorized={onUnauthorized}
      onClose={() => setPicker(null)}
      onPick={(url) => {
        picker(url);
        setPicker(null);
      }}
    />
  );

  if (doc) {
    const obj = asObj(draft);
    return (
      <div className="max-w-4xl pb-28">
        <button type="button" onClick={close} className={`${ghostBtn} mb-6`}>
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> All pages
        </button>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#7C9BFF]">{doc.group}</p>
            <h1 className="mt-1 text-3xl font-extrabold text-white">{doc.title}</h1>
            <p className="mt-1.5 text-sm text-slate-400">{doc.help}</p>
            <p className="mt-2 text-xs text-slate-500">
              {doc.custom && doc.updatedAt ? `Edited · last saved ${fmtDateTime(doc.updatedAt)}` : "Original text, not edited yet"}
            </p>
          </div>
          {doc.path && (
            <a href={doc.path} target="_blank" rel="noreferrer" className={ghostBtn}>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden /> View page
            </a>
          )}
        </div>

        {!ready && (
          <p className="mt-6 flex gap-2 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> Saving works once the one-time database update is done. You can look around, but changes cannot be saved yet.
          </p>
        )}

        <div className="mt-8 space-y-6">
          {doc.fields.map((f) =>
            f.type === "group" ? (
              <FieldEditor key={f.key} id={f.key} field={f} value={obj[f.key]} onChange={(v) => setDraft({ ...obj, [f.key]: v })} ctx={ctx} />
            ) : (
              <div key={f.key} className={`${cardCls} p-5 sm:p-6`}>
                <FieldEditor id={f.key} field={f} value={obj[f.key]} onChange={(v) => setDraft({ ...obj, [f.key]: v })} ctx={ctx} />
              </div>
            )
          )}
        </div>

        {/* Save bar, always in view */}
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#050714]/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
            <span className={`text-sm font-semibold ${dirty ? "text-amber-300" : "text-slate-400"}`}>{dirty ? "You have unsaved changes" : "All changes saved"}</span>
            <div className="ml-auto flex flex-wrap gap-2">
              {doc.custom && (
                <button type="button" onClick={reset} disabled={saving} className={ghostBtn}>
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset to original
                </button>
              )}
              {dirty && (
                <button
                  type="button"
                  onClick={() => {
                    setDraft(JSON.parse(saved));
                  }}
                  disabled={saving}
                  className={ghostBtn}
                >
                  <X className="h-3.5 w-3.5" aria-hidden /> Undo changes
                </button>
              )}
              <button type="button" onClick={save} disabled={saving || !dirty} className={primaryBtn}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Save className="h-4 w-4" aria-hidden />} Save changes
              </button>
            </div>
          </div>
        </div>
        {pickerEl}
      </div>
    );
  }

  const q = query.trim().toLowerCase();
  const visible = (rows ?? []).filter((r) => !q || r.title.toLowerCase().includes(q) || (r.path ?? "").includes(q));
  const edited = (rows ?? []).filter((r) => r.custom).length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white">Website content</h1>
        <p className="mt-1.5 text-sm text-slate-400">Change the text and pictures on any page of your website.</p>
      </div>

      <section className={`${cardCls} p-6`}>
        <h2 className="font-bold text-white">How this works</h2>
        <ol className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
          {[
            ["Pick a page", "Find the page below and click Edit. Pages are grouped: main pages, services, industries and more."],
            ["Change it", "Every box is labelled with where it shows on the page. Add, remove or reorder items with the buttons next to them."],
            ["Save", "Click Save changes at the bottom. The website updates straight away. Reset to original brings back the first version."],
          ].map(([t, d], i) => (
            <li key={t} className="rounded-2xl border border-white/5 bg-white/[0.03] p-4">
              <div className="text-xs font-bold text-[#7C9BFF]">Step {i + 1}</div>
              <div className="mt-1 font-bold text-white">{t}</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-slate-500">
          Prices can be shown only on the pricing page. Blog articles, portfolio projects, reviews, page titles for Google (SEO) and contact details have their own tabs.
        </p>
      </section>

      {!ready && (
        <p className="flex gap-2 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> Page editing needs a one-time database update before changes can be saved. Until then the website shows its
          original text.
        </p>
      )}

      {listError ? (
        <p className="text-sm text-red-300">{listError}</p>
      ) : !rows ? (
        <p className="flex items-center gap-2 text-sm text-slate-400">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading pages…
        </p>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-[220px] flex-1">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search pages" aria-label="Search pages" className={`${inputCls} pl-10`} />
            </div>
            <span className="text-sm text-slate-400">
              {rows.length} pages · {edited} edited
            </span>
          </div>

          {GROUPS.map((g) => {
            const items = visible.filter((r) => r.group === g);
            if (!items.length) return null;
            return (
              <section key={g}>
                <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">{g}</h2>
                <ul className={`${cardCls} divide-y divide-white/5 overflow-hidden`}>
                  {items.map((r) => (
                    <li key={r.key} className="flex flex-wrap items-center gap-4 px-6 py-4">
                      <div className="min-w-0 flex-1 basis-72">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-white">{r.title}</span>
                          {r.custom && <span className="rounded-full bg-[#3B6EF5]/15 px-2 py-0.5 text-[10px] font-bold text-[#9DB4FF]">Edited</span>}
                        </div>
                        <p className="mt-0.5 text-xs text-slate-400">{r.help}</p>
                        {r.path && <p className="mt-0.5 text-[11px] text-slate-500">{r.path}</p>}
                      </div>
                      <button type="button" onClick={() => open(r.key)} className={ghostBtn}>
                        <Pencil className="h-3.5 w-3.5" aria-hidden /> Edit
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </>
      )}
    </div>
  );
}
