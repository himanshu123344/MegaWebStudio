"use client";

import { useSyncExternalStore } from "react";
import { CalendarDays, Clock } from "lucide-react";
import { BLOG_PREVIEW_KEY as PREVIEW_KEY, htmlReadTime, htmlSections } from "@/lib/blog-html";
import { formatDate } from "@/lib/blog";

type Draft = { title: string; excerpt: string; category: string; coverImage: string; coverAlt: string; date: string; html: string };

const read = () => (typeof window === "undefined" ? null : localStorage.getItem(PREVIEW_KEY));
const subscribe = (cb: () => void) => {
  window.addEventListener("storage", cb); // updates when Preview is clicked again in the editor tab
  return () => window.removeEventListener("storage", cb);
};

export default function BlogPreview() {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  let d: Draft | null = null;
  try {
    d = raw ? (JSON.parse(raw) as Draft) : null;
  } catch {
    d = null;
  }
  if (!d) return <p className="p-10 text-center text-slate-400">Nothing to preview. Click Preview in the post editor.</p>;
  const parts = htmlSections(d.html || "");

  return (
    <div className="min-h-screen bg-white text-slate-700">
      <p className="sticky top-0 z-10 bg-amber-100 border-b border-amber-300 px-4 py-2 text-center text-sm font-semibold text-amber-900">
        Preview of unsaved changes. Visitors see the post only after you click Publish or Update.
      </p>
      <header className="bg-aurora-soft border-b border-violet-100/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 leading-[1.15]">{d.title || "Untitled post"}</h1>
        </div>
      </header>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
          {d.coverImage && (
            // eslint-disable-next-line @next/next/no-img-element -- preview of an uploaded picture
            <img src={d.coverImage} alt={d.coverAlt || d.title} className="w-full aspect-[16/9] object-cover bg-slate-100" />
          )}
          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-slate-100 pb-6 text-sm text-slate-500">
              <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700 ring-1 ring-violet-100">{d.category}</span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="w-4 h-4 text-violet-500" aria-hidden />
                {formatDate(`${d.date}T12:00:00+05:30`)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-violet-500" aria-hidden />
                {htmlReadTime(d.html || "", d.excerpt)}
              </span>
            </div>
            {d.excerpt && (
              <div className="mt-8 rounded-2xl border-l-4 border-violet-500 bg-violet-50/70 p-5 sm:p-6">
                <p className="font-display text-sm font-bold uppercase tracking-wider text-violet-700">Quick answer</p>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-700">{d.excerpt}</p>
              </div>
            )}
            <div className="mt-10 space-y-10">
              {parts.map((sec, i) => (
                <section key={i}>
                  {sec.heading && <h2 className="mb-4 font-display text-2xl sm:text-[1.7rem] font-bold text-slate-900 leading-snug">{sec.heading}</h2>}
                  <div className="blog-html text-[17px] text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: sec.html }} />
                </section>
              ))}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
