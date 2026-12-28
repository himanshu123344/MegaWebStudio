"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { TableKit } from "@tiptap/extension-table";
import TextAlign from "@tiptap/extension-text-align";
import { Placeholder } from "@tiptap/extensions";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowLeft,
  Bold,
  Eye,
  ImagePlus,
  Info,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  Quote,
  Redo2,
  Table2,
  Underline,
  Undo2,
  X,
} from "lucide-react";
import { BLOG_CATEGORIES, type BlogPost } from "@/lib/blog";
import { BLOG_PREVIEW_KEY as PREVIEW_KEY, htmlText, sectionsToHtml } from "@/lib/blog-html";
import { slugify } from "@/lib/json";
import { DEFAULT_AUTHOR } from "@/lib/owner";
import { cleanPastedHtml } from "@/lib/paste-clean";
import MediaPicker from "./MediaPicker";
import { api, cardCls, ghostBtn, inputCls, labelCls, primaryBtn, UnauthorizedError } from "./ui";

export type EditablePost = BlogPost & { textInCode?: boolean };

type Form = {
  title: string;
  slug: string;
  category: string;
  tags: string;
  author: string;
  authorRole: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  seoTitle: string;
  seoDesc: string;
  date: string; // YYYY-MM-DD, the publish date
  html: string;
};

/** The date part of an ISO time, in India time, for the date field. */
const istDay = (iso: string) => new Date(new Date(iso).getTime() + 5.5 * 36e5).toISOString().slice(0, 10);

const toForm = (p: EditablePost | null): Form => ({
  title: p?.title ?? "",
  slug: p?.slug ?? "",
  category: p?.category ?? BLOG_CATEGORIES[0],
  tags: p?.tags ?? "",
  author: p?.author ?? DEFAULT_AUTHOR.name,
  authorRole: p?.authorRole ?? DEFAULT_AUTHOR.role,
  excerpt: p?.excerpt ?? "",
  coverImage: p?.coverImage ?? "",
  coverAlt: p?.coverAlt ?? "",
  seoTitle: p?.seoTitle ?? "",
  seoDesc: p?.seoDesc ?? "",
  date: istDay(p?.createdAt ?? new Date().toISOString()),
  // Older posts are converted to HTML for editing. The database keeps the old copy until Save.
  html: p ? p.contentHtml || sectionsToHtml(p.sections) : "",
});

const autosaveKey = (id: string | null) => `mws:blog-autosave:${id ?? "new"}`;


type Saved = { savedAt: number; form: Form };

function Counter({ n, min, max }: { n: number; min: number; max: number }) {
  const tone = n === 0 ? "text-slate-500" : n < min || n > max ? "text-amber-400" : "text-emerald-400";
  return (
    <span className={`text-[11px] font-semibold ${tone}`}>
      {n} / {max}
    </span>
  );
}

// ---------------------------------------------------------------- toolbar

function ToolBtn({ on, label, active, disabled, children }: { on: () => void; label: string; active?: boolean; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()} // keep the text selection
      onClick={on}
      className={`h-9 min-w-9 px-2 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 disabled:opacity-30 cursor-pointer ${
        active ? "bg-white/15 text-white" : ""
      }`}
    >
      {children}
    </button>
  );
}

const Sep = () => <span className="mx-1 h-6 w-px bg-white/10" aria-hidden />;

function Toolbar({ editor, onImage }: { editor: Editor; onImage: () => void }) {
  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      block: e.isActive("heading", { level: 2 }) ? "h2" : e.isActive("heading", { level: 3 }) ? "h3" : e.isActive("heading", { level: 4 }) ? "h4" : "p",
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      underline: e.isActive("underline"),
      link: e.isActive("link"),
      bullet: e.isActive("bulletList"),
      ordered: e.isActive("orderedList"),
      quote: e.isActive("blockquote"),
      table: e.isActive("table"),
      left: e.isActive({ textAlign: "left" }),
      center: e.isActive({ textAlign: "center" }),
      right: e.isActive({ textAlign: "right" }),
      undo: e.can().undo(),
      redo: e.can().redo(),
    }),
  });

  const setBlock = (v: string) => {
    const c = editor.chain().focus();
    if (v === "p") c.setParagraph().run();
    else c.toggleHeading({ level: Number(v.slice(1)) as 2 | 3 | 4 }).run();
  };

  const setLink = () => {
    const prev = (editor.getAttributes("link").href as string | undefined) ?? "";
    const url = window.prompt("Link address (for example /contact or https://…). Leave empty to remove the link.", prev);
    if (url === null) return;
    const v = url.trim();
    if (!v) return void editor.chain().focus().extendMarkRange("link").unsetLink().run();
    if (!/^(https?:\/\/|\/(?!\/)|mailto:|tel:|#)/i.test(v)) return void window.alert("Use a link that starts with /, https://, mailto: or tel:.");
    const external = /^https?:\/\//i.test(v);
    editor.chain().focus().extendMarkRange("link").setLink({ href: v, target: external ? "_blank" : null }).run();
  };

  return (
    <div
      role="toolbar"
      aria-label="Formatting"
      className="sticky top-[7rem] z-20 flex flex-wrap items-center gap-0.5 rounded-2xl border border-white/10 bg-[#111828]/95 backdrop-blur px-2 py-1.5 shadow-lg shadow-black/30"
    >
      <select
        aria-label="Text style"
        value={s.block}
        onChange={(e) => setBlock(e.target.value)}
        className="h-9 rounded-lg bg-white/[0.04] border border-white/10 px-2 text-sm text-white focus:outline-none"
      >
        <option value="p" className="bg-[#111828]">Paragraph</option>
        <option value="h2" className="bg-[#111828]">Heading 2</option>
        <option value="h3" className="bg-[#111828]">Heading 3</option>
        <option value="h4" className="bg-[#111828]">Heading 4</option>
      </select>
      <Sep />
      <ToolBtn label="Bold" active={s.bold} on={() => editor.chain().focus().toggleBold().run()}>
        <Bold className="w-4 h-4" aria-hidden />
      </ToolBtn>
      <ToolBtn label="Italic" active={s.italic} on={() => editor.chain().focus().toggleItalic().run()}>
        <Italic className="w-4 h-4" aria-hidden />
      </ToolBtn>
      <ToolBtn label="Underline" active={s.underline} on={() => editor.chain().focus().toggleUnderline().run()}>
        <Underline className="w-4 h-4" aria-hidden />
      </ToolBtn>
      <ToolBtn label="Link" active={s.link} on={setLink}>
        <Link2 className="w-4 h-4" aria-hidden />
      </ToolBtn>
      <Sep />
      <ToolBtn label="Bulleted list" active={s.bullet} on={() => editor.chain().focus().toggleBulletList().run()}>
        <List className="w-4 h-4" aria-hidden />
      </ToolBtn>
      <ToolBtn label="Numbered list" active={s.ordered} on={() => editor.chain().focus().toggleOrderedList().run()}>
        <ListOrdered className="w-4 h-4" aria-hidden />
      </ToolBtn>
      <ToolBtn label="Quote" active={s.quote} on={() => editor.chain().focus().toggleBlockquote().run()}>
        <Quote className="w-4 h-4" aria-hidden />
      </ToolBtn>
      <ToolBtn label="Insert table" active={s.table} on={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}>
        <Table2 className="w-4 h-4" aria-hidden />
      </ToolBtn>
      <ToolBtn label="Insert picture" on={onImage}>
        <ImagePlus className="w-4 h-4" aria-hidden />
      </ToolBtn>
      <Sep />
      <ToolBtn label="Align left" active={s.left} on={() => editor.chain().focus().setTextAlign("left").run()}>
        <AlignLeft className="w-4 h-4" aria-hidden />
      </ToolBtn>
      <ToolBtn label="Align centre" active={s.center} on={() => editor.chain().focus().setTextAlign("center").run()}>
        <AlignCenter className="w-4 h-4" aria-hidden />
      </ToolBtn>
      <ToolBtn label="Align right" active={s.right} on={() => editor.chain().focus().setTextAlign("right").run()}>
        <AlignRight className="w-4 h-4" aria-hidden />
      </ToolBtn>
      <Sep />
      <ToolBtn label="Undo" disabled={!s.undo} on={() => editor.chain().focus().undo().run()}>
        <Undo2 className="w-4 h-4" aria-hidden />
      </ToolBtn>
      <ToolBtn label="Redo" disabled={!s.redo} on={() => editor.chain().focus().redo().run()}>
        <Redo2 className="w-4 h-4" aria-hidden />
      </ToolBtn>

      {s.table && (
        <div className="w-full flex flex-wrap gap-1 border-t border-white/10 mt-1 pt-1.5 text-xs">
          {(
            [
              ["Row above", () => editor.chain().focus().addRowBefore().run()],
              ["Row below", () => editor.chain().focus().addRowAfter().run()],
              ["Column left", () => editor.chain().focus().addColumnBefore().run()],
              ["Column right", () => editor.chain().focus().addColumnAfter().run()],
              ["Delete row", () => editor.chain().focus().deleteRow().run()],
              ["Delete column", () => editor.chain().focus().deleteColumn().run()],
              ["Header row on/off", () => editor.chain().focus().toggleHeaderRow().run()],
              ["Delete table", () => editor.chain().focus().deleteTable().run()],
            ] as const
          ).map(([label, fn]) => (
            <button key={label} type="button" onMouseDown={(e) => e.preventDefault()} onClick={fn} className="px-2.5 py-1 rounded-lg border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 cursor-pointer">
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- editor

type Props = {
  post: EditablePost | null;
  onClose: () => void;
  onSaved: (message: string) => void;
  flash: (msg: string, tone?: "error") => void;
  onUnauthorized: () => void;
};

export default function BlogEditor({ post, onClose, onSaved, flash, onUnauthorized }: Props) {
  const initial = useMemo(() => toForm(post), [post]);
  const [form, setForm] = useState<Form>(initial);
  const [slugTouched, setSlugTouched] = useState(!!post);
  const [picking, setPicking] = useState<null | "cover" | "body">(null);
  const [saving, setSaving] = useState<null | "draft" | "publish">(null);
  const [error, setError] = useState("");
  const [restore, setRestore] = useState<Saved | null>(null);
  const [localAt, setLocalAt] = useState<number | null>(null);
  const key = autosaveKey(post?.id ?? null);
  const converted = !!post && !post.contentHtml;

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setForm((f) => ({ ...f, [k]: v }));
  const [baseline, setBaseline] = useState<Form | null>(null);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3, 4] }, link: { openOnClick: false, autolink: true, HTMLAttributes: { rel: null, target: null } }, code: false, codeBlock: false }),
      Image.configure({ inline: false, allowBase64: false }),
      TableKit.configure({ table: { resizable: false } }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({ placeholder: "Start writing… Use Heading 2 for each main part of the post." }),
    ],
    content: initial.html,
    editorProps: {
      attributes: { class: "blog-html min-h-[60vh] focus:outline-none text-[17px] text-slate-700 leading-relaxed", "aria-label": "Post content" },
      transformPastedHTML: cleanPastedHtml,
    },
    onUpdate: ({ editor: e }) => setForm((f) => ({ ...f, html: e.isEmpty ? "" : e.getHTML() })),
    // The converted HTML of an older post goes through the editor once; that normalised copy is the baseline,
    // so opening a post never counts as a change. A newer copy saved in this browser is offered back.
    onCreate: ({ editor: e }) => {
      const html = e.isEmpty ? "" : e.getHTML();
      const base = { ...initial, html };
      setBaseline(base);
      setForm((f) => ({ ...f, html }));
      try {
        const saved = JSON.parse(localStorage.getItem(key) || "null") as Saved | null;
        const newer = saved && (!post || saved.savedAt > Date.parse(post.updatedAt));
        if (saved && newer && JSON.stringify(saved.form) !== JSON.stringify(base)) setRestore(saved);
        else if (saved) localStorage.removeItem(key);
      } catch {
        /* storage unavailable */
      }
    },
  });

  const dirty = !!baseline && JSON.stringify(form) !== JSON.stringify(baseline);

  // Autosave to this browser only. The post on the site changes only with Save draft / Publish / Update.
  useEffect(() => {
    if (!dirty || restore) return;
    const t = window.setTimeout(() => {
      try {
        const at = Date.now();
        localStorage.setItem(key, JSON.stringify({ savedAt: at, form } satisfies Saved));
        setLocalAt(at);
      } catch {
        /* storage full or blocked */
      }
    }, 1200);
    return () => window.clearTimeout(t);
  }, [form, dirty, key, restore]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const applyRestore = () => {
    if (!restore || !editor) return;
    setForm(restore.form);
    editor.commands.setContent(restore.form.html || "", { emitUpdate: false });
    setRestore(null);
    setLocalAt(restore.savedAt);
  };
  const discardRestore = () => {
    localStorage.removeItem(key);
    setRestore(null);
  };

  const setTitle = (title: string) => setForm((f) => ({ ...f, title, slug: slugTouched ? f.slug : slugify(title) }));

  const close = () => {
    if (dirty && !window.confirm("Leave the editor? Your unsaved changes stay saved in this browser and are offered next time you open this post.")) return;
    onClose();
  };

  const save = async (publish: boolean) => {
    setSaving(publish ? "publish" : "draft");
    setError("");
    const payload = {
      title: form.title,
      slug: form.slug,
      category: form.category,
      tags: form.tags,
      author: form.author,
      authorRole: form.authorRole,
      excerpt: form.excerpt,
      coverImage: form.coverImage,
      coverAlt: form.coverAlt,
      seoTitle: form.seoTitle,
      seoDesc: form.seoDesc,
      contentHtml: form.html,
      // Kept while the text is unchanged, so saving an older post never changes its read time; else worked out on the server.
      readTime: post && form.html === baseline?.html ? post.readTime : "",
      published: publish,
      // The date is sent only when it was changed, so an existing post keeps its exact publish time.
      ...(form.date !== initial.date ? { createdAt: `${form.date}T12:00:00+05:30` } : {}),
    };
    try {
      await api(post ? `/api/blogs/${post.id}` : "/api/blogs", { method: post ? "PUT" : "POST", json: payload });
      localStorage.removeItem(key);
      onSaved(publish ? (post?.published ? "Post updated." : "Post published.") : post?.published ? "Moved to drafts." : "Draft saved.");
    } catch (e) {
      if (e instanceof UnauthorizedError) return onUnauthorized();
      setError(e instanceof Error ? e.message : "Could not save the post.");
    } finally {
      setSaving(null);
    }
  };

  const preview = () => {
    try {
      localStorage.setItem(PREVIEW_KEY, JSON.stringify({ ...form, updatedAt: new Date().toISOString() }));
      window.open("/admin/blog-preview", "_blank", "noopener");
    } catch {
      flash("Preview needs browser storage. Allow it for this site and try again.", "error");
    }
  };

  const insertImage = (url: string) => {
    setPicking(null);
    const alt = window.prompt("Alt text: describe the picture for people who cannot see it (and for Google).", "");
    if (alt === null) return;
    editor?.chain().focus().setImage({ src: url, alt: alt.trim() }).run();
  };

  const words = useMemo(() => (form.html ? htmlText(form.html).split(/\s+/).filter(Boolean).length : 0), [form.html]);
  const published = !!post?.published;
  const busy = saving !== null;
  const onKey = useCallback(
    (e: React.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (!busy) void save(published);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [busy, published, form]
  );
  const titleRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const t = titleRef.current;
    if (t) {
      t.style.height = "auto";
      t.style.height = `${t.scrollHeight}px`;
    }
  }, [form.title]);

  return (
    <div onKeyDown={onKey}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <button type="button" onClick={close} className="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1.5 cursor-pointer">
          <ArrowLeft className="w-4 h-4" aria-hidden /> Back to posts
        </button>
        <p className="text-xs text-slate-500" aria-live="polite">
          {localAt ? `Saved in this browser at ${new Date(localAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}` : dirty ? "Unsaved changes" : "No changes"}
        </p>
      </div>

      {restore && (
        <div className="mb-5 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-100 flex flex-wrap items-center justify-between gap-3">
          <span>
            This browser has unsaved changes from {new Date(restore.savedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}.
          </span>
          <span className="flex gap-2">
            <button type="button" onClick={applyRestore} className={ghostBtn}>Restore them</button>
            <button type="button" onClick={discardRestore} className={ghostBtn}>Discard</button>
          </span>
        </div>
      )}
      {post?.textInCode && (
        <p className="mb-5 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-100 flex gap-2">
          <Info className="w-4 h-4 mt-0.5 shrink-0" aria-hidden />
          The text of this post on the live site comes from the website code (lib/content/blog-posts.ts), so changes to the title, excerpt or content here will not show until that entry is removed.
        </p>
      )}
      {converted && !post?.textInCode && (
        <p className="mb-5 rounded-2xl border border-[#3B6EF5]/30 bg-[#3B6EF5]/10 p-4 text-sm text-slate-200 flex gap-2">
          <Info className="w-4 h-4 mt-0.5 shrink-0 text-[#7C9BFF]" aria-hidden />
          This post was written in the older section format and has been converted for this editor. The live post does not change until you click {published ? "Update" : "Save draft or Publish"}.
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] items-start">
        {/* Left: title, permalink, content */}
        <div className="min-w-0 space-y-4">
          <textarea
            ref={titleRef}
            rows={1}
            value={form.title}
            onChange={(e) => setTitle(e.target.value.replace(/\n/g, " "))}
            placeholder="Add title"
            aria-label="Title"
            className="w-full resize-none overflow-hidden bg-transparent font-display text-3xl sm:text-4xl font-extrabold text-white placeholder-slate-600 focus:outline-none leading-tight"
          />
          <div className="flex flex-wrap items-center gap-1 text-sm">
            <label htmlFor="slug" className="text-slate-400 font-semibold mr-1">Permalink:</label>
            <span className="text-slate-500 select-none">/blog/</span>
            <input
              id="slug"
              value={form.slug}
              onChange={(e) => {
                setSlugTouched(true);
                set("slug", slugify(e.target.value));
              }}
              placeholder="post-url"
              className="flex-1 min-w-[12rem] bg-white/[0.04] border border-white/10 rounded-lg px-2 py-1 text-sm text-white focus:outline-none focus:border-[#2563EB]"
            />
          </div>
          {post && form.slug !== post.slug && (
            <p className="text-xs font-semibold text-amber-300">Changing the permalink changes the URL of this post. Links to /blog/{post.slug} would stop working.</p>
          )}

          {editor && <Toolbar editor={editor} onImage={() => setPicking("body")} />}
          <div className="blog-editor rounded-2xl bg-white p-6 sm:p-10 shadow-xl shadow-black/20">
            {editor ? <EditorContent editor={editor} /> : <Loader2 className="w-6 h-6 animate-spin text-slate-400 mx-auto my-20" aria-label="Loading editor" />}
          </div>
          <p className="text-xs text-slate-500">{words} words · Ctrl+S saves</p>
        </div>

        {/* Right: publish box and post settings */}
        <aside className="space-y-4 lg:sticky lg:top-[7rem]">
          <div className={`${cardCls} p-5`}>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-white">Publish</h2>
              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${published ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"}`}>
                {published ? "Published" : post ? "Draft" : "New"}
              </span>
            </div>
            <div className="mt-4">
              <label className={labelCls} htmlFor="date">Publish date</label>
              <input id="date" type="date" value={form.date} onChange={(e) => set("date", e.target.value)} className={inputCls} />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button type="button" disabled={busy} onClick={() => save(false)} className={`${ghostBtn} justify-center py-2.5`}>
                {saving === "draft" && <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden />}
                {published ? "Switch to draft" : "Save draft"}
              </button>
              <button type="button" onClick={preview} className={`${ghostBtn} justify-center py-2.5`}>
                <Eye className="w-3.5 h-3.5" aria-hidden /> Preview
              </button>
            </div>
            <button type="button" disabled={busy} onClick={() => save(true)} className={`${primaryBtn} w-full mt-2`}>
              {saving === "publish" && <Loader2 className="w-4 h-4 animate-spin" aria-hidden />}
              {published ? "Update" : "Publish"}
            </button>
            {error && (
              <p role="alert" className="mt-3 rounded-xl bg-rose-500/10 border border-rose-500/30 px-3 py-2 text-xs text-rose-300">
                {error}
              </p>
            )}
            {published && <a href={`/blog/${post?.slug}`} target="_blank" rel="noreferrer" className="mt-3 block text-center text-xs font-semibold text-slate-400 hover:text-white">View live post ↗</a>}
          </div>

          <div className={`${cardCls} p-5 space-y-4`}>
            <div>
              <label className={labelCls} htmlFor="category">Category</label>
              <select id="category" value={form.category} onChange={(e) => set("category", e.target.value)} className={inputCls}>
                {[...new Set([...BLOG_CATEGORIES, form.category])].map((c) => (
                  <option key={c} value={c} className="bg-[#111828]">{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls} htmlFor="tags">Tags</label>
              <input id="tags" value={form.tags} onChange={(e) => set("tags", e.target.value)} placeholder="seo, wordpress, speed" className={inputCls} />
              <p className="mt-1 text-[11px] text-slate-500">Separate with commas.</p>
            </div>
          </div>

          <div className={`${cardCls} p-5`}>
            <h2 className="text-sm font-extrabold text-white mb-3">Featured image</h2>
            {form.coverImage && /^(https?:\/\/|\/)/i.test(form.coverImage) ? (
              // eslint-disable-next-line @next/next/no-img-element -- preview of an uploaded or pasted URL
              <img src={form.coverImage} alt={form.coverAlt || "Featured image"} className="w-full aspect-[16/9] object-cover rounded-xl border border-white/10" />
            ) : (
              <p className="text-xs text-slate-500 mb-1">No featured image. A wide picture (about 16:9) looks best.</p>
            )}
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => setPicking("cover")} className={`${ghostBtn} flex-1 justify-center`}>
                <ImagePlus className="w-3.5 h-3.5" aria-hidden /> {form.coverImage ? "Replace" : "Upload / choose"}
              </button>
              {form.coverImage && (
                <button type="button" onClick={() => set("coverImage", "")} className={ghostBtn} aria-label="Remove featured image">
                  <X className="w-3.5 h-3.5" aria-hidden />
                </button>
              )}
            </div>
            {form.coverImage && (
              <div className="mt-3">
                <label className={labelCls} htmlFor="coverAlt">Alt text</label>
                <input id="coverAlt" value={form.coverAlt} onChange={(e) => set("coverAlt", e.target.value)} placeholder="Describe the picture" className={inputCls} />
              </div>
            )}
          </div>

          <div className={`${cardCls} p-5`}>
            <div className="flex items-center justify-between">
              <label className={labelCls} htmlFor="excerpt">Excerpt</label>
              <Counter n={form.excerpt.trim().length} min={120} max={160} />
            </div>
            <textarea id="excerpt" rows={4} value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)} placeholder="1–2 sentences: shown on the blog list and as the quick answer at the top of the post." className={`${inputCls} resize-y`} />
          </div>

          <div className={`${cardCls} p-5 space-y-4`}>
            <h2 className="text-sm font-extrabold text-white">SEO</h2>
            <div>
              <div className="flex items-center justify-between">
                <label className={labelCls} htmlFor="seoTitle">SEO title</label>
                <Counter n={form.seoTitle.trim().length} min={30} max={60} />
              </div>
              <input id="seoTitle" value={form.seoTitle} onChange={(e) => set("seoTitle", e.target.value)} placeholder="Empty = the post title" className={inputCls} />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label className={labelCls} htmlFor="seoDesc">Meta description</label>
                <Counter n={form.seoDesc.trim().length} min={120} max={160} />
              </div>
              <textarea id="seoDesc" rows={3} value={form.seoDesc} onChange={(e) => set("seoDesc", e.target.value)} placeholder="Empty = the excerpt" className={`${inputCls} resize-y`} />
            </div>
            <div className="rounded-xl bg-white p-3">
              <p className="text-[11px] text-slate-500 truncate">metawebstudio.in › blog › {form.slug || "post-url"}</p>
              <p className="text-[15px] leading-snug text-[#1a0dab] line-clamp-1">{form.seoTitle || form.title || "Post title"}</p>
              <p className="text-xs leading-snug text-slate-600 line-clamp-2">{form.seoDesc || form.excerpt || "Meta description"}</p>
            </div>
          </div>

          <details className={`${cardCls} p-5`}>
            <summary className="cursor-pointer text-sm font-extrabold text-white">Author</summary>
            <div className="mt-4 space-y-4">
              <div>
                <label className={labelCls} htmlFor="author">Name</label>
                <input id="author" value={form.author} onChange={(e) => set("author", e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className={labelCls} htmlFor="role">Role</label>
                <input id="role" value={form.authorRole} onChange={(e) => set("authorRole", e.target.value)} className={inputCls} />
              </div>
            </div>
          </details>
        </aside>
      </div>

      {picking && (
        <MediaPicker
          flash={flash}
          onUnauthorized={onUnauthorized}
          onClose={() => setPicking(null)}
          onPick={(url) => {
            if (picking === "cover") {
              set("coverImage", url);
              setPicking(null);
            } else insertImage(url);
          }}
        />
      )}
    </div>
  );
}
