"use client";

import { useCallback, useEffect, useState } from "react";
import { Eye, FileText, Loader2, Pencil, Plus, Search, Trash2 } from "lucide-react";
import type { PanelProps } from "./AdminDashboard";
import BlogEditor, { type EditablePost } from "./BlogEditor";
import { api, cardCls, ghostBtn, iconBtn, inputCls, primaryBtn, UnauthorizedError } from "./ui";

/** The fields the API expects, from a stored post: its body stays in its own format (sections or editor HTML). */
const toPayload = (p: EditablePost) => ({
  title: p.title,
  slug: p.slug,
  category: p.category,
  tags: p.tags,
  author: p.author,
  authorRole: p.authorRole,
  readTime: p.readTime,
  excerpt: p.excerpt,
  coverImage: p.coverImage ?? "",
  coverAlt: p.coverAlt ?? "",
  seoTitle: p.seoTitle ?? "",
  seoDesc: p.seoDesc ?? "",
  ...(p.contentHtml ? { contentHtml: p.contentHtml } : { sections: p.sections }),
});

const fetchPosts = () => api<{ posts: EditablePost[] }>("/api/blogs?all=1").then((d) => d.posts);

export default function BlogPanel({ flash, onUnauthorized }: PanelProps) {
  const [posts, setPosts] = useState<EditablePost[] | null>(null);
  const [listError, setListError] = useState("");
  const [editingPost, setEditingPost] = useState<EditablePost | null>(null);
  const [editing, setEditing] = useState(false);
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
    setEditingPost(null);
    setEditing(true);
  };

  const startEdit = (p: EditablePost) => {
    setEditingPost(p);
    setEditing(true);
  };

  const remove = async (p: EditablePost) => {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    try {
      await api(`/api/blogs/${p.id}`, { method: "DELETE" });
      await load();
      flash("Post deleted.");
    } catch (e) {
      handle(e);
    }
  };

  const togglePublish = async (p: EditablePost) => {
    try {
      await api(`/api/blogs/${p.id}`, { method: "PUT", json: { ...toPayload(p), published: !p.published } });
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
  return (
    <BlogEditor
      key={editingPost?.id ?? "new"}
      post={editingPost}
      flash={flash}
      onUnauthorized={onUnauthorized}
      onClose={() => setEditing(false)}
      onSaved={async (msg) => {
        await load().catch(() => {});
        setEditing(false);
        flash(msg);
      }}
    />
  );
}
