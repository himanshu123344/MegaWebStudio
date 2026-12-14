"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, Briefcase, Eye, Loader2, Pencil, Plus, Star, Trash2 } from "lucide-react";
import { missingCaseStudyFields, PROJECT_CATEGORIES, type Project } from "@/lib/projects";
import { slugify } from "@/lib/json";
import type { PanelProps } from "./AdminDashboard";
import { api, cardCls, iconBtn, inputCls, labelCls, primaryBtn, UnauthorizedError } from "./ui";

type Form = {
  title: string;
  slug: string;
  category: string;
  clientName: string;
  summary: string;
  description: string;
  technologies: string;
  imageUrl: string;
  liveUrl: string;
  problem: string;
  solution: string;
  results: string; // one per line: "+65% | organic traffic in 6 months"
  featured: boolean;
  concept: boolean;
  order: number;
};

const emptyForm = (order = 0): Form => ({
  title: "",
  slug: "",
  category: PROJECT_CATEGORIES[0],
  clientName: "",
  summary: "",
  description: "",
  technologies: "",
  imageUrl: "",
  liveUrl: "",
  problem: "",
  solution: "",
  results: "",
  featured: true,
  concept: false,
  order,
});

const fetchProjects = () => api<{ projects: Project[] }>("/api/projects").then((d) => d.projects);

export default function ProjectsPanel({ flash, onUnauthorized }: PanelProps) {
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [listError, setListError] = useState("");
  const [editing, setEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Form>(emptyForm);
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const load = async () => setProjects(await fetchProjects());

  useEffect(() => {
    fetchProjects()
      .then(setProjects)
      .catch((e) => {
        if (e instanceof UnauthorizedError) return onUnauthorized();
        setListError(e instanceof Error ? e.message : "Could not load projects.");
      });
  }, [onUnauthorized]);

  const set = <K extends keyof Form>(key: K, value: Form[K]) => setForm((f) => ({ ...f, [key]: value }));

  const startNew = () => {
    setEditingId(null);
    setForm(emptyForm(projects?.length ?? 0));
    setSlugTouched(false);
    setFormError("");
    setEditing(true);
  };

  const startEdit = (p: Project) => {
    setEditingId(p.id);
    setForm({
      title: p.title,
      slug: p.slug,
      category: p.category,
      clientName: p.clientName ?? "",
      summary: p.summary,
      description: p.description,
      technologies: p.technologies.join(", "),
      imageUrl: p.imageUrl ?? "",
      liveUrl: p.liveUrl ?? "",
      problem: p.problem,
      solution: p.solution,
      results: p.results.map((r) => `${r.value} | ${r.label}`).join("\n"),
      featured: p.featured,
      concept: p.concept,
      order: p.order,
    });
    setSlugTouched(true);
    setFormError("");
    setEditing(true);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFormError("");
    try {
      await api(editingId ? `/api/projects/${editingId}` : "/api/projects", { method: editingId ? "PUT" : "POST", json: form });
      await load();
      setEditing(false);
      flash(editingId ? "Project updated." : "Project added.");
    } catch (err) {
      if (err instanceof UnauthorizedError) return onUnauthorized();
      setFormError(err instanceof Error ? err.message : "Could not save the project.");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (p: Project) => {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    try {
      await api(`/api/projects/${p.id}`, { method: "DELETE" });
      await load();
      flash("Project deleted.");
    } catch (err) {
      if (err instanceof UnauthorizedError) return onUnauthorized();
      flash(err instanceof Error ? err.message : "Could not delete the project.", "error");
    }
  };

  if (!editing) {
    if (!projects) {
      return listError ? (
        <p className="text-sm text-rose-400">{listError}</p>
      ) : (
        <Loader2 className="w-6 h-6 animate-spin text-slate-400 mx-auto mt-16" aria-label="Loading" />
      );
    }
    return (
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-white">Portfolio</h1>
            <p className="text-sm text-slate-400 mt-1.5">
              {projects.length} projects · {projects.filter((p) => p.featured).length} featured on the homepage
            </p>
          </div>
          <button type="button" onClick={startNew} className={`${primaryBtn} self-start sm:self-auto`}>
            <Plus className="w-4 h-4" aria-hidden /> New project
          </button>
        </div>

        {projects.length === 0 ? (
          <div className={`${cardCls} p-12 text-center`}>
            <Briefcase className="w-8 h-8 text-slate-500 mx-auto mb-3" aria-hidden />
            <p className="text-white font-semibold">No projects yet</p>
          </div>
        ) : (
          <ul className={`${cardCls} divide-y divide-white/5 overflow-hidden`}>
            {projects.map((p) => (
              <li key={p.id} className="p-5 flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[11px] text-slate-500">#{p.order}</span>
                    <span className="text-[11px] font-bold text-[#7C9BFF]">{p.category}</span>
                    {p.concept && <span className="text-[11px] font-bold text-cyan-300">Concept</span>}
                    {missingCaseStudyFields(p).length > 0 && (
                      <span className="text-[11px] font-bold text-amber-400" title="Fill these with real details">
                        Needs: {missingCaseStudyFields(p).join(" ")}
                      </span>
                    )}
                    {p.featured && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400">
                        <Star className="w-3 h-3" aria-hidden /> Featured
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-bold text-white truncate">{p.title}</div>
                  <div className="text-xs text-slate-500 mt-1 truncate">{p.summary}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a href={`/portfolio/${p.slug}`} target="_blank" rel="noreferrer" title="View on site" className={iconBtn}>
                    <Eye className="w-4 h-4" aria-hidden />
                    <span className="sr-only">View on site</span>
                  </a>
                  <button type="button" onClick={() => startEdit(p)} title="Edit" className={iconBtn}>
                    <Pencil className="w-4 h-4" aria-hidden />
                    <span className="sr-only">Edit</span>
                  </button>
                  <button type="button" onClick={() => remove(p)} title="Delete" className={`${iconBtn} hover:text-rose-400`}>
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

  return (
    <form onSubmit={save} className="max-w-4xl">
      <button type="button" onClick={() => setEditing(false)} className="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1.5 mb-5 cursor-pointer">
        <ArrowLeft className="w-4 h-4" aria-hidden /> Back to projects
      </button>
      <h1 className="text-3xl font-extrabold text-white mb-8">{editingId ? "Edit project" : "New project"}</h1>

      <div className={`${cardCls} p-6 sm:p-8 grid sm:grid-cols-2 gap-5`}>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="p-title">Title *</label>
          <input
            id="p-title"
            required
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value, slug: slugTouched ? f.slug : slugify(e.target.value) }))}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="p-slug">URL slug</label>
          <input
            id="p-slug"
            value={form.slug}
            onChange={(e) => {
              setSlugTouched(true);
              set("slug", slugify(e.target.value));
            }}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="p-cat">Category *</label>
          <input id="p-cat" list="project-cats" required value={form.category} onChange={(e) => set("category", e.target.value)} className={inputCls} />
          <datalist id="project-cats">
            {PROJECT_CATEGORIES.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </div>
        <div>
          <label className={labelCls} htmlFor="p-client">Client name</label>
          <input id="p-client" value={form.clientName} onChange={(e) => set("clientName", e.target.value)} placeholder="[CLIENT NAME]" className={inputCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="p-order">Display order</label>
          <input id="p-order" type="number" value={form.order} onChange={(e) => set("order", Number(e.target.value))} className={inputCls} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="p-summary">Summary * (shown on cards)</label>
          <textarea id="p-summary" required rows={2} value={form.summary} onChange={(e) => set("summary", e.target.value)} className={`${inputCls} resize-y`} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="p-desc">Case study description * (blank line = new paragraph; <code>## Heading</code>, <code>- </code> bullets, **bold** supported)</label>
          <textarea id="p-desc" required rows={8} value={form.description} onChange={(e) => set("description", e.target.value)} className={`${inputCls} resize-y`} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="p-tech">Technologies (comma separated)</label>
          <input id="p-tech" value={form.technologies} onChange={(e) => set("technologies", e.target.value)} placeholder="Next.js, Tailwind CSS, Razorpay" className={inputCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="p-img">Image URL</label>
          <input id="p-img" value={form.imageUrl} onChange={(e) => set("imageUrl", e.target.value)} placeholder="[LIVE LINK] https://..." className={inputCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="p-live">Live site URL</label>
          <input id="p-live" value={form.liveUrl} onChange={(e) => set("liveUrl", e.target.value)} placeholder="[LIVE LINK] https://..." className={inputCls} />
        </div>
        <div className="sm:col-span-2 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs text-slate-400 leading-relaxed">
          <strong className="text-slate-200">Case study.</strong> Fill these only with real details. Empty fields are simply hidden on the site, so
          nothing made-up is ever shown.
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="p-problem">The problem (what the client needed)</label>
          <textarea id="p-problem" rows={3} value={form.problem} onChange={(e) => set("problem", e.target.value)} placeholder="[PROBLEM] e.g. Old site was slow on mobile and brought no enquiries." className={`${inputCls} resize-y`} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="p-solution">The solution (what you built)</label>
          <textarea id="p-solution" rows={3} value={form.solution} onChange={(e) => set("solution", e.target.value)} placeholder="[SOLUTION] e.g. New WordPress site with WhatsApp enquiry buttons and local SEO." className={`${inputCls} resize-y`} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="p-results">Results, one per line as <code>number | what it measures</code> (real, measured numbers only)</label>
          <textarea id="p-results" rows={3} value={form.results} onChange={(e) => set("results", e.target.value)} placeholder={"[RESULT] e.g. +65% | organic traffic in 6 months\n2.1s | mobile load time"} className={`${inputCls} resize-y font-mono`} />
        </div>
        <label className="sm:col-span-2 flex items-center gap-3 text-sm text-slate-200 cursor-pointer">
          <input type="checkbox" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} className="w-4 h-4 accent-[#3B6EF5]" />
          Feature this project on the homepage
        </label>
        <label className="sm:col-span-2 flex items-center gap-3 text-sm text-slate-200 cursor-pointer">
          <input type="checkbox" checked={form.concept} onChange={(e) => set("concept", e.target.checked)} className="w-4 h-4 accent-[#3B6EF5]" />
          Concept project (own sample work, not a client project; shows a &ldquo;Concept project&rdquo; label)
        </label>
      </div>

      {formError && (
        <div role="alert" className="mt-6 rounded-xl bg-rose-500/10 border border-rose-500/30 px-4 py-3 text-sm text-rose-300">
          {formError}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 mt-6 pb-10">
        <button type="submit" disabled={saving} className={primaryBtn}>
          {saving && <Loader2 className="w-4 h-4 animate-spin" aria-hidden />} {editingId ? "Save changes" : "Add project"}
        </button>
        <button type="button" disabled={saving} onClick={() => setEditing(false)} className="px-4 py-3 text-sm font-semibold text-slate-400 hover:text-white cursor-pointer">
          Cancel
        </button>
      </div>
    </form>
  );
}
