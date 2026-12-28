"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowUp, Eye, FileText, ImagePlus, Loader2, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import type { BlogPost, BlogSection } from "@/lib/blog";
import { BLOG_CATEGORIES, estimateReadTime } from "@/lib/blog";
import { slugify } from "@/lib/json";
import type { PanelProps } from "./AdminDashboard";
import { DEFAULT_AUTHOR } from "@/lib/owner";
import MediaPicker from "./MediaPicker";
import { api, cardCls, ghostBtn, iconBtn, inputCls, labelCls, primaryBtn, UnauthorizedError } from "./ui";

type Form = {
  title: string;
  slug: string;
  category: string;
  author: string;
  authorRole: string;
  readTime: string;
  excerpt: string;
  coverImage: string;
  seoTitle: string;
  seoDesc: string;
  sections: BlogSection[];
  published: boolean;
};

const emptyForm = (): Form => ({
  title: "",
  slug: "",
  category: BLOG_CATEGORIES[0],
  author: DEFAULT_AUTHOR.name,
  authorRole: DEFAULT_AUTHOR.role,
  readTime: "",
  excerpt: "",
  coverImage: "",
  seoTitle: "",
  seoDesc: "",
  sections: [{ heading: "", body: "" }],
  published: true,
});

const toForm = (p: BlogPost): Form => ({
  title: p.title,
  slug: p.slug,
  category: p.category,
  author: p.author,
  authorRole: p.authorRole,
  readTime: p.readTime,
  excerpt: p.excerpt,
  coverImage: p.coverImage ?? "",
  seoTitle: p.seoTitle ?? "",
  seoDesc: p.seoDesc ?? "",
  sections: p.sections.length ? p.sections : [{ heading: "", body: "" }],
  published: p.published,
});

const fetchPosts = () => api<{ posts: BlogPost[] }>("/api/blogs?all=1").then((d) => d.posts);

export default function BlogPanel({ flash, onUnauthorized }: PanelProps) {
  const [posts, setPosts] = useState<BlogPost[] | null>(null);
  const [listError, setListError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<Form>(emptyForm);
  const [pickingCover, setPickingCover] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);
  const [readTouched, setReadTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [query, setQuery] = useState("");

  const handle = useCallback(
    (e: unknown) => {
      if (e instanceof UnauthorizedError) return onUnauthorized();
      flash(e instanceof Error ? e.message : "Something went wrong.", "error");
    },
    [flash, onUnauthorized]
  );

  const load = async () => setPosts(await fetchPosts());

  useEffect(() => {
    fetchPosts()
      .then(setPosts)
      .catch((e) => {
        if (e instanceof UnauthorizedError) return onUnauthorized();
        setListError(e instanceof Error ? e.message : "Could not load posts.");
      });
  }, [onUnauthorized]);

  const startNew = () => {
    setEditingId(null);
    setForm(emptyForm());
    setSlugTouched(false);
    setReadTouched(false);
    setFormError("");
    setEditing(true);
  };

  const startEdit = (p: BlogPost) => {
    setEditingId(p.id);
    setForm(toForm(p));
    setSlugTouched(true);
    setReadTouched(true);
    setFormError("");
    setEditing(true);
  };

  const set = <K extends keyof Form>(key: K, value: Form[K]) => setForm((f) => ({ ...f, [key]: value }));
  const setTitle = (title: string) => setForm((f) => ({ ...f, title, slug: slugTouched ? f.slug : slugify(title) }));
  const setSection = (i: number, patch: Partial<BlogSection>) =>
    setForm((f) => ({ ...f, sections: f.sections.map((s, idx) => (idx === i ? { ...s, ...patch } : s)) }));
  const moveSection = (i: number, dir: -1 | 1) =>
    setForm((f) => {
      const j = i + dir;
      if (j < 0 || j >= f.sections.length) return f;
      const next = [...f.sections];
      [next[i], next[j]] = [next[j], next[i]];
      return { ...f, sections: next };
    });

  const autoReadTime = useMemo(() => estimateReadTime(form.sections, form.excerpt), [form.excerpt, form.sections]);

  const save = async (publish: boolean) => {
    setSaving(true);
    setFormError("");
    const payload = { ...form, published: publish, readTime: readTouched && form.readTime.trim() ? form.readTime : autoReadTime };
    try {
      await api(editingId ? `/api/blogs/${editingId}` : "/api/blogs", { method: editingId ? "PUT" : "POST", json: payload });
      await load();
      setEditing(false);
      flash(publish ? "Post published." : "Saved as draft.");
    } catch (e) {
      if (e instanceof UnauthorizedError) return onUnauthorized();
      setFormError(e instanceof Error ? e.message : "Could not save the post.");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (p: BlogPost) => {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    try {
      await api(`/api/blogs/${p.id}`, { method: "DELETE" });
      await load();
      flash("Post deleted.");
    } catch (e) {
      handle(e);
    }
  };

  const togglePublish = async (p: BlogPost) => {
    try {
      await api(`/api/blogs/${p.id}`, { method: "PUT", json: { ...toForm(p), published: !p.published } });
      await load();
      flash(p.published ? "Moved to drafts." : "Post published.");
    } catch (e) {
      handle(e);
    }
  };

  // ---------- LIST ----------
  if (!editing) {
    if (!posts) {
      return listError ? (
        <p className="text-sm text-rose-400">{listError}</p>
      ) : (
        <Loader2 className="w-6 h-6 animate-spin text-slate-400 mx-auto mt-16" aria-label="Loading" />
      );
    }
    const q = query.trim().toLowerCase();
    const filtered = posts.filter((p) => !q || p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    const published = posts.filter((p) => p.published).length;

    return (
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-white">Blog posts</h1>
            <p className="text-sm text-slate-400 mt-1.5">
              {posts.length} total · {published} published · {posts.length - published} drafts
            </p>
          </div>
          <button type="button" onClick={startNew} className={`${primaryBtn} self-start sm:self-auto`}>
            <Plus className="w-4 h-4" aria-hidden /> New post
          </button>
        </div>

        <div className="relative max-w-sm mb-6">
          <Search className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" aria-hidden />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search posts..." aria-label="Search posts" className={`${inputCls} pl-11`} />
        </div>

        {filtered.length === 0 ? (
          <div className={`${cardCls} p-12 text-center`}>
            <FileText className="w-8 h-8 text-slate-500 mx-auto mb-3" aria-hidden />
            <p className="text-white font-semibold">{posts.length === 0 ? "No posts yet" : "No posts match your search"}</p>
            {posts.length === 0 && (
              <button type="button" onClick={startNew} className="mt-5 px-5 py-2.5 rounded-xl bg-[#2563EB] text-xs font-bold text-white cursor-pointer">
                Write your first post
              </button>
            )}
          </div>
        ) : (
          <ul className={`${cardCls} divide-y divide-white/5 overflow-hidden`}>
            {filtered.map((p) => (
              <li key={p.id} className="p-5 flex flex-col md:flex-row md:items-center gap-4 hover:bg-white/[0.02] transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        p.published ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"
                      }`}
                    >
                      {p.published ? "Published" : "Draft"}
                    </span>
                    <span className="text-[11px] text-slate-500">{p.category}</span>
                  </div>
                  <div className="text-sm font-bold text-white truncate">{p.title}</div>
                  <div className="text-xs text-slate-500 mt-1 truncate">
                    {p.author} · {new Date(p.createdAt).toLocaleDateString("en-IN")} · {p.readTime} · /blog/{p.slug}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {p.published && (
                    <a href={`/blog/${p.slug}`} target="_blank" rel="noreferrer" title="View on site" className={iconBtn}>
                      <Eye className="w-4 h-4" aria-hidden />
                      <span className="sr-only">View on site</span>
                    </a>
                  )}
                  <button type="button" onClick={() => togglePublish(p)} className={ghostBtn}>
                    {p.published ? "Unpublish" : "Publish"}
                  </button>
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

  // ---------- EDITOR ----------
  const titleLen = form.title.trim().length;
  const excerptLen = form.excerpt.trim().length;
  return (
    <div className="max-w-4xl">
      <button type="button" onClick={() => setEditing(false)} className="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1.5 mb-5 cursor-pointer">
        <ArrowLeft className="w-4 h-4" aria-hidden /> Back to posts
      </button>
      <h1 className="text-3xl font-extrabold text-white mb-8">{editingId ? "Edit post" : "New post"}</h1>

      <div className="space-y-6">
        <div className={`${cardCls} p-6 sm:p-8 space-y-5`}>
          <div>
            <label className={labelCls} htmlFor="title">Title</label>
            <input id="title" value={form.title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. 7 Ways to Speed Up Your WordPress Site" className={inputCls} />
            <p className={`text-[11px] mt-1.5 ${titleLen > 65 ? "text-amber-400" : "text-slate-500"}`}>
              {titleLen} characters · aim for 50–65 for best Google results
            </p>
          </div>

          <div>
            <label className={labelCls} htmlFor="slug">URL slug</label>
            <div className="flex items-center rounded-xl bg-white/[0.04] border border-white/10 focus-within:border-[#2563EB] transition-colors">
              <span className="pl-4 text-sm text-slate-500 select-none">/blog/</span>
              <input
                id="slug"
                value={form.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  set("slug", slugify(e.target.value));
                }}
                placeholder="auto-generated-from-title"
                className="flex-1 bg-transparent px-1 py-3 text-sm text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className={labelCls} htmlFor="excerpt">Excerpt (short summary)</label>
            <textarea id="excerpt" rows={3} value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)} placeholder="1–2 sentences shown on the blog list and used as the meta description." className={`${inputCls} resize-y`} />
            <p className={`text-[11px] mt-1.5 ${excerptLen > 160 ? "text-amber-400" : "text-slate-500"}`}>{excerptLen} characters · aim for 120–160</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className={labelCls} htmlFor="category">Category</label>
              <input id="category" list="blog-cats" value={form.category} onChange={(e) => set("category", e.target.value)} className={inputCls} />
              <datalist id="blog-cats">
                {BLOG_CATEGORIES.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>
            <div>
              <label className={labelCls} htmlFor="rt">Read time</label>
              <input
                id="rt"
                value={readTouched ? form.readTime : autoReadTime}
                onChange={(e) => {
                  setReadTouched(true);
                  set("readTime", e.target.value);
                }}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="author">Author</label>
              <input id="author" value={form.author} onChange={(e) => set("author", e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls} htmlFor="role">Author role</label>
              <input id="role" value={form.authorRole} onChange={(e) => set("authorRole", e.target.value)} className={inputCls} />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls} htmlFor="cover">Cover image (optional)</label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input id="cover" value={form.coverImage} onChange={(e) => set("coverImage", e.target.value)} placeholder="Upload a picture, or paste an image URL" className={inputCls} />
                <button type="button" onClick={() => setPickingCover(true)} className={`${ghostBtn} shrink-0 justify-center`}>
                  <ImagePlus className="w-4 h-4" aria-hidden /> Upload / choose image
                </button>
                {form.coverImage && (
                  <button type="button" onClick={() => set("coverImage", "")} className={`${ghostBtn} shrink-0 justify-center`} aria-label="Remove cover image">
                    <X className="w-4 h-4" aria-hidden /> Remove
                  </button>
                )}
              </div>
              <p className="mt-1.5 text-xs text-slate-500">Pictures are resized to 1920px and saved as WebP before upload. A wide picture (about 16:9) looks best.</p>
            </div>
          </div>

          {form.coverImage && /^(https?:\/\/|\/)/i.test(form.coverImage) && (
            // eslint-disable-next-line @next/next/no-img-element -- preview of an arbitrary URL
            <img
              src={form.coverImage}
              alt="Cover preview"
              className="w-full max-h-56 object-cover rounded-2xl border border-white/10"
              onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
            />
          )}
        </div>

        <div className={`${cardCls} p-6 sm:p-8`}>
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-lg font-extrabold text-white">Content sections</h2>
            <span className="text-xs text-slate-500">
              {form.sections.length} section{form.sections.length > 1 ? "s" : ""}
            </span>
          </div>
          <p className="text-xs text-slate-400 mb-5">Heading is optional (leave it empty for an intro). Formatting: blank line = new paragraph, <code>- </code> bullet list, <code>1. </code> numbered list, **bold**, [link text](/page), and | table | rows |.</p>

          <div className="space-y-4">
            {form.sections.map((s, i) => (
              <div key={i} className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 sm:p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Section {i + 1}</span>
                  <div className="flex items-center gap-1">
                    <button type="button" disabled={i === 0} onClick={() => moveSection(i, -1)} title="Move up" className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 disabled:opacity-30 cursor-pointer">
                      <ArrowUp className="w-4 h-4" aria-hidden />
                    </button>
                    <button type="button" disabled={i === form.sections.length - 1} onClick={() => moveSection(i, 1)} title="Move down" className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 disabled:opacity-30 cursor-pointer">
                      <ArrowDown className="w-4 h-4" aria-hidden />
                    </button>
                    <button
                      type="button"
                      disabled={form.sections.length === 1}
                      onClick={() => setForm((f) => ({ ...f, sections: f.sections.filter((_, idx) => idx !== i) }))}
                      title="Remove section"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                    >
                      <X className="w-4 h-4" aria-hidden />
                    </button>
                  </div>
                </div>
                <input value={s.heading} onChange={(e) => setSection(i, { heading: e.target.value })} placeholder="Section heading (optional)" aria-label={`Section ${i + 1} heading`} className={`${inputCls} mb-3 font-semibold`} />
                <textarea rows={6} value={s.body} onChange={(e) => setSection(i, { body: e.target.value })} placeholder="Write the section content here..." aria-label={`Section ${i + 1} body`} className={`${inputCls} resize-y leading-relaxed`} />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setForm((f) => ({ ...f, sections: [...f.sections, { heading: "", body: "" }] }))}
            className="mt-4 px-4 py-2.5 rounded-xl border border-dashed border-white/20 text-xs font-bold text-slate-300 hover:text-white hover:border-white/40 flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden /> Add section
          </button>
        </div>

        <details className={`${cardCls} p-6 sm:p-8`}>
          <summary className="cursor-pointer text-sm font-extrabold text-white">SEO overrides (optional)</summary>
          <div className="grid gap-5 mt-5">
            <div>
              <label className={labelCls} htmlFor="seoTitle">SEO title</label>
              <input id="seoTitle" value={form.seoTitle} onChange={(e) => set("seoTitle", e.target.value)} placeholder="Defaults to the post title" className={inputCls} />
            </div>
            <div>
              <label className={labelCls} htmlFor="seoDesc">Meta description</label>
              <textarea id="seoDesc" rows={2} value={form.seoDesc} onChange={(e) => set("seoDesc", e.target.value)} placeholder="Defaults to the excerpt" className={`${inputCls} resize-y`} />
            </div>
          </div>
        </details>

        {formError && (
          <div role="alert" className="rounded-xl bg-rose-500/10 border border-rose-500/30 px-4 py-3 text-sm text-rose-300">
            {formError}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pb-10">
          <button type="button" disabled={saving} onClick={() => save(true)} className={primaryBtn}>
            {saving && <Loader2 className="w-4 h-4 animate-spin" aria-hidden />} {editingId && form.published ? "Update & publish" : "Publish"}
          </button>
          <button type="button" disabled={saving} onClick={() => save(false)} className="px-6 py-3 rounded-xl border border-white/10 text-sm font-bold text-slate-200 hover:bg-white/5 disabled:opacity-60 cursor-pointer">
            Save as draft
          </button>
          <button type="button" disabled={saving} onClick={() => setEditing(false)} className="px-4 py-3 text-sm font-semibold text-slate-400 hover:text-white cursor-pointer">
            Cancel
          </button>
        </div>
      </div>

      {pickingCover && (
        <MediaPicker
          flash={flash}
          onUnauthorized={onUnauthorized}
          onClose={() => setPickingCover(false)}
          onPick={(url) => {
            set("coverImage", url);
            setPickingCover(false);
          }}
        />
      )}
    </div>
  );
}
