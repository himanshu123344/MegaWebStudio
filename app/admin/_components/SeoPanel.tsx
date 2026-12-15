"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertTriangle, ArrowLeft, CheckCircle2, ExternalLink, Globe, Loader2, Pencil, RotateCcw, Search } from "lucide-react";
import type { SeoPage, SeoPageGroup } from "@/lib/seo-pages";
import type { PanelProps } from "./AdminDashboard";
import { api, cardCls, fmtDateTime, ghostBtn, inputCls, labelCls, primaryBtn, UnauthorizedError } from "./ui";

type Override = { pageKey: string; seoTitle: string; seoDesc: string; updatedAt: string };
/** What the page shows right now, read from the page itself. */
type Live = { title: string; desc: string } | "loading" | "error";

const fetchPages = () => api<{ pages: SeoPage[]; overrides: Override[] }>("/api/admin/seo");

const TITLE = { min: 30, max: 60 };
const DESC = { min: 70, max: 160 };
const GROUPS: SeoPageGroup[] = ["Main pages", "Service categories", "Services", "Industry pages", "Blog posts", "Portfolio"];

/** Reads the <title> and meta description a page is serving now. */
async function readLive(path: string): Promise<Live> {
  try {
    const res = await fetch(path, { cache: "no-store" });
    if (!res.ok) return "error";
    const doc = new DOMParser().parseFromString(await res.text(), "text/html");
    return {
      title: doc.querySelector("title")?.textContent?.trim() ?? "",
      desc: doc.querySelector('meta[name="description"]')?.getAttribute("content")?.trim() ?? "",
    };
  } catch {
    return "error";
  }
}

function issuesFor(live: Live, duplicate: boolean): string[] {
  if (typeof live === "string") return [];
  const out: string[] = [];
  if (!live.title) out.push("No title");
  else if (live.title.length > TITLE.max) out.push("Title too long");
  else if (live.title.length < TITLE.min) out.push("Title too short");
  if (!live.desc) out.push("No description");
  else if (live.desc.length > DESC.max) out.push("Description too long");
  else if (live.desc.length < DESC.min) out.push("Description too short");
  if (duplicate) out.push("Same title as another page");
  return out;
}

function Counter({ value, range }: { value: string; range: { min: number; max: number } }) {
  const n = value.trim().length;
  const ok = n >= range.min && n <= range.max;
  return (
    <span className={`text-[11px] font-bold ${ok ? "text-emerald-400" : "text-amber-400"}`}>
      {n} characters Â· best {range.min}â€“{range.max}
    </span>
  );
}

/** Roughly how the page appears in Google search results. */
function GooglePreview({ path, title, desc }: { path: string; title: string; desc: string }) {
  const crumbs = path.split("/").filter(Boolean).join(" â€º ");
  return (
    <div className="rounded-2xl bg-white p-5 text-left">
      <div className="flex items-center gap-2.5">
        <span className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 grid place-items-center">
          <Globe className="w-4 h-4 text-slate-500" aria-hidden />
        </span>
        <div className="min-w-0 leading-tight">
          <div className="text-[13px] text-[#202124]">Meta Web Studio</div>
          <div className="text-[12px] text-[#4d5156] truncate">
            https://metawebstudio.in{crumbs ? ` â€º ${crumbs}` : ""}
          </div>
        </div>
      </div>
      <div className="mt-2 text-[19px] leading-snug text-[#1a0dab] line-clamp-1">{title || "Page title"}</div>
      <div className="mt-1 text-[13.5px] leading-relaxed text-[#4d5156] line-clamp-2">
        {desc || "The meta description appears here."}
      </div>
    </div>
  );
}

export default function SeoPanel({ flash, onUnauthorized }: PanelProps) {
  const [pages, setPages] = useState<SeoPage[] | null>(null);
  const [overrides, setOverrides] = useState<Record<string, Override>>({});
  const [live, setLive] = useState<Record<string, Live>>({});
  const [listError, setListError] = useState("");
  const [group, setGroup] = useState<SeoPageGroup | "all">("all");
  const [query, setQuery] = useState("");
  const [onlyIssues, setOnlyIssues] = useState(false);
  const [editing, setEditing] = useState<SeoPage | null>(null);
  const [form, setForm] = useState({ seoTitle: "", seoDesc: "" });
  const [saving, setSaving] = useState(false);

  const fail = useCallback(
    (e: unknown) => {
      if (e instanceof UnauthorizedError) return onUnauthorized();
      flash(e instanceof Error ? e.message : "Something went wrong.", "error");
    },
    [flash, onUnauthorized]
  );

  const load = useCallback(
    () =>
      fetchPages().then((d) => {
        setPages(d.pages);
        setOverrides(Object.fromEntries(d.overrides.map((o) => [o.pageKey, o])));
        return d.pages;
      }),
    []
  );

  const refreshLive = useCallback(async (paths: string[]) => {
    setLive((l) => ({ ...l, ...Object.fromEntries(paths.map((p) => [p, "loading" as const])) }));
    // A few pages at a time, so the site is not flooded.
    const queue = [...paths];
    const worker = async () => {
      for (let p = queue.shift(); p !== undefined; p = queue.shift()) {
        const r = await readLive(p);
        const path = p;
        setLive((l) => ({ ...l, [path]: r }));
      }
    };
    await Promise.all(Array.from({ length: 5 }, worker));
  }, []);

  useEffect(() => {
    load()
      .then((ps) => refreshLive(ps.map((p) => p.path)))
      .catch((e) => {
        if (e instanceof UnauthorizedError) return onUnauthorized();
        setListError(e instanceof Error ? e.message : "Could not load pages.");
      });
  }, [load, refreshLive, onUnauthorized]);

  const duplicates = useMemo(() => {
    const seen = new Map<string, number>();
    for (const v of Object.values(live)) if (typeof v !== "string" && v.title) seen.set(v.title, (seen.get(v.title) ?? 0) + 1);
    return seen;
  }, [live]);

  const issues = useCallback(
    (path: string) => {
      const l = live[path] ?? "loading";
      return issuesFor(l, typeof l !== "string" && (duplicates.get(l.title) ?? 0) > 1);
    },
    [live, duplicates]
  );

  const startEdit = (p: SeoPage) => {
    const o = overrides[p.path];
    const l = live[p.path];
    setForm({
      seoTitle: o?.seoTitle ?? (typeof l === "object" ? l.title : ""),
      seoDesc: o?.seoDesc ?? (typeof l === "object" ? l.desc : ""),
    });
    setEditing(p);
    window.scrollTo({ top: 0 });
  };

  /** Pages rebuild in the background after a change, so check twice. */
  const recheck = (path: string) => {
    window.setTimeout(() => refreshLive([path]), 1500);
    window.setTimeout(() => refreshLive([path]), 6000);
  };

  const save = async () => {
    if (!editing) return;
    setSaving(true);
    try {
      await api("/api/admin/seo", { method: "PUT", json: { path: editing.path, ...form } });
      await load();
      recheck(editing.path);
      flash("Saved. The page now uses this title and description.");
      setEditing(null);
    } catch (e) {
      fail(e);
    } finally {
      setSaving(false);
    }
  };

  const reset = async () => {
    if (!editing) return;
    if (!window.confirm("Remove your custom text and go back to the default title and description?")) return;
    setSaving(true);
    try {
      await api(`/api/admin/seo?path=${encodeURIComponent(editing.path)}`, { method: "DELETE" });
      await load();
      recheck(editing.path);
      flash("Back to the default title and description.");
      setEditing(null);
    } catch (e) {
      fail(e);
    } finally {
      setSaving(false);
    }
  };

  if (editing) {
    const custom = overrides[editing.path];
    return (
      <div className="max-w-3xl">
        <button type="button" onClick={() => setEditing(null)} className={`${ghostBtn} mb-6`}>
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden /> Back to all pages
        </button>
        <h1 className="text-3xl font-extrabold text-white">{editing.label}</h1>
        <p className="text-sm text-slate-400 mt-1.5 flex flex-wrap items-center gap-2">
          <span>{editing.path}</span>
          <a href={editing.path} target="_blank" rel="noreferrer" className="text-[#7C9BFF] hover:text-white inline-flex items-center gap-1">
            Open page <ExternalLink className="w-3 h-3" aria-hidden />
          </a>
        </p>

        <div className={`${cardCls} p-6 mt-8 space-y-6`}>
          <div>
            <div className="flex items-end justify-between gap-3 mb-1.5">
              <label className={`${labelCls} mb-0`} htmlFor="seo-title">Title (the blue headline on Google)</label>
              <Counter value={form.seoTitle} range={TITLE} />
            </div>
            <input
              id="seo-title"
              value={form.seoTitle}
              maxLength={120}
              onChange={(e) => setForm((f) => ({ ...f, seoTitle: e.target.value }))}
              className={inputCls}
            />
            <p className="text-xs text-slate-500 mt-1.5">Put the main search phrase first, then the brand, e.g. â€œWordPress Website Development | Meta Web Studioâ€.</p>
          </div>
          <div>
            <div className="flex items-end justify-between gap-3 mb-1.5">
              <label className={`${labelCls} mb-0`} htmlFor="seo-desc">Description (the grey text under it)</label>
              <Counter value={form.seoDesc} range={DESC} />
            </div>
            <textarea
              id="seo-desc"
              rows={3}
              value={form.seoDesc}
              maxLength={320}
              onChange={(e) => setForm((f) => ({ ...f, seoDesc: e.target.value }))}
              className={`${inputCls} resize-y`}
            />
            <p className="text-xs text-slate-500 mt-1.5">Say what the page offers and why to click. Use real prices from the pricing page only.</p>
          </div>
          <div>
            <div className={labelCls}>Preview on Google</div>
            <GooglePreview path={editing.path} title={form.seoTitle} desc={form.seoDesc} />
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button type="button" onClick={save} disabled={saving} className={primaryBtn}>
              {saving && <Loader2 className="w-4 h-4 animate-spin" aria-hidden />} Save
            </button>
            <button type="button" onClick={() => setEditing(null)} className={ghostBtn}>
              Cancel
            </button>
            {custom && (
              <button type="button" onClick={reset} disabled={saving} className={`${ghostBtn} ml-auto`}>
                <RotateCcw className="w-3.5 h-3.5" aria-hidden /> Reset to default
              </button>
            )}
          </div>
          <p className="text-xs text-slate-500">
            {custom
              ? `Custom text saved ${fmtDateTime(custom.updatedAt)}. It replaces the default text written for this page.`
              : "This page uses its default text. Saving here replaces it, and you can always reset to the default."}
          </p>
        </div>
      </div>
    );
  }

  const all = pages ?? [];
  const checked = all.filter((p) => typeof live[p.path] === "object").length;
  const needWork = all.filter((p) => issues(p.path).length > 0).length;
  const customCount = all.filter((p) => overrides[p.path]).length;
  const q = query.trim().toLowerCase();
  const visible = all.filter(
    (p) =>
      (group === "all" || p.group === group) &&
      (!q || p.label.toLowerCase().includes(q) || p.path.includes(q)) &&
      (!onlyIssues || issues(p.path).length > 0)
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white">SEO</h1>
        <p className="text-sm text-slate-400 mt-1.5">
          Control how each page of the website appears in Google search results: its title and its description.
        </p>
      </div>

      <section className={`${cardCls} p-6`}>
        <h2 className="font-bold text-white">How this works</h2>
        <ol className="mt-4 grid sm:grid-cols-3 gap-4 text-sm text-slate-300">
          {[
            ["Check", "Every page is read live. Pages with a title or description that is too long, too short, missing or repeated are marked."],
            ["Edit", "Click Edit on a page, write a better title and description and watch the Google preview update as you type."],
            ["Save", "The page uses your text straight away. Google shows it after its next visit, usually within a few days."],
          ].map(([t, d], i) => (
            <li key={t} className="rounded-2xl bg-white/[0.03] border border-white/5 p-4">
              <div className="text-xs font-bold text-[#7C9BFF]">Step {i + 1}</div>
              <div className="font-bold text-white mt-1">{t}</div>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {listError ? (
        <p className="text-sm text-red-300">{listError}</p>
      ) : !pages ? (
        <p className="text-sm text-slate-400 flex items-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden /> Loading pagesâ€¦
        </p>
      ) : (
        <>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: "Pages on Google", value: all.length, hint: `${checked} of ${all.length} checked` },
              { label: "Need attention", value: needWork, hint: "Length, missing or repeated text" },
              { label: "Custom text", value: customCount, hint: "Pages you edited here" },
            ].map((t) => (
              <div key={t.label} className={`${cardCls} p-6`}>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.label}</div>
                <div className="text-4xl font-extrabold text-white mt-2">{t.value}</div>
                <div className="text-xs text-slate-500 mt-1">{t.hint}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pages"
                aria-label="Search pages"
                className={`${inputCls} pl-10`}
              />
            </div>
            <select
              value={group}
              onChange={(e) => setGroup(e.target.value as SeoPageGroup | "all")}
              aria-label="Page type"
              className={`${inputCls} sm:w-56!`}
            >
              <option value="all">All page types</option>
              {GROUPS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
              <input type="checkbox" checked={onlyIssues} onChange={(e) => setOnlyIssues(e.target.checked)} />
              Only pages that need attention
            </label>
            <button type="button" onClick={() => refreshLive(all.map((p) => p.path))} className={ghostBtn}>
              <RotateCcw className="w-3.5 h-3.5" aria-hidden /> Check again
            </button>
          </div>

          <section className={`${cardCls} overflow-hidden`}>
            {visible.length === 0 ? (
              <p className="px-6 py-10 text-center text-sm text-slate-400">No pages match.</p>
            ) : (
              <ul className="divide-y divide-white/5">
                {visible.map((p) => {
                  const l = live[p.path] ?? "loading";
                  const found = issues(p.path);
                  return (
                    <li key={p.path} className="px-6 py-4 flex flex-wrap items-start gap-4">
                      <div className="min-w-0 flex-1 basis-80">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-white">{p.label}</span>
                          <span className="text-[11px] text-slate-500">{p.group}</span>
                          {overrides[p.path] && (
                            <span className="px-2 py-0.5 rounded-full bg-[#3B6EF5]/15 text-[10px] font-bold text-[#9DB4FF]">Custom text</span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">{p.path}</div>
                        {l === "loading" ? (
                          <div className="text-xs text-slate-500 mt-2 flex items-center gap-1.5">
                            <Loader2 className="w-3 h-3 animate-spin" aria-hidden /> Checkingâ€¦
                          </div>
                        ) : l === "error" ? (
                          <div className="text-xs text-red-300 mt-2">Could not open this page.</div>
                        ) : (
                          <div className="mt-2 space-y-0.5">
                            <div className="text-sm text-[#9DB4FF] line-clamp-1">{l.title || "(no title)"}</div>
                            <div className="text-xs text-slate-400 line-clamp-2">{l.desc || "(no description)"}</div>
                          </div>
                        )}
                        {l !== "loading" && l !== "error" && (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {found.length === 0 ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden /> Looks good
                              </span>
                            ) : (
                              found.map((f) => (
                                <span
                                  key={f}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 text-[11px] font-bold text-amber-300"
                                >
                                  <AlertTriangle className="w-3 h-3" aria-hidden /> {f}
                                </span>
                              ))
                            )}
                          </div>
                        )}
                      </div>
                      <button type="button" onClick={() => startEdit(p)} disabled={l === "loading"} className={ghostBtn}>
                        <Pencil className="w-3.5 h-3.5" aria-hidden /> Edit
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </>
      )}
    </div>
  );
}
