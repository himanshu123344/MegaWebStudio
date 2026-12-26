"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

/**
 * Home page "Recent Projects": filter pills over browser-frame cards. Every card stays in the HTML (filtered-out
 * cards are only hidden), so the H3 titles and links are always readable.
 * Badges show facts only: "Concept project" or "Live website", our role, platform or technology. No result numbers.
 */

export const WORK_GROUPS = ["Fintech", "Hospitality", "Healthcare", "Business"] as const;
export type WorkGroup = (typeof WORK_GROUPS)[number];

export type WorkItem = {
  key: string;
  title: string;
  summary: string;
  href: string;
  external: boolean;
  image: string | null;
  alt: string;
  live: boolean;
  group: WorkGroup;
  frameLabel: string; // shown in the fake address bar
  chips: string[];
};

export default function WorkFilter({ items }: { items: WorkItem[] }) {
  const [filter, setFilter] = useState<"All" | WorkGroup>("All");
  const groups = WORK_GROUPS.filter((g) => items.some((i) => i.group === g));

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by industry">
        {(["All", ...groups] as const).map((g) => {
          const on = filter === g;
          return (
            <button
              key={g}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(g)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                on ? "bg-slate-900 text-white shadow-sm" : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900"
              }`}
            >
              {g}
            </button>
          );
        })}
      </div>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <li key={p.key} hidden={filter !== "All" && p.group !== filter}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.35)]">
              {/* Browser frame */}
              <div className="border-b border-slate-200 bg-slate-50 px-3.5 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="flex gap-1.5" aria-hidden>
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  </span>
                  <span className="ml-1 flex-1 truncate rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] text-slate-500">{p.frameLabel}</span>
                </div>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                {p.image && (
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${p.live ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}
                  >
                    {p.live ? "Live website" : "Concept project"}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">{p.group}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-slate-900">
                  {p.external ? (
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className="hover:text-blue-700">
                      {p.title}
                    </a>
                  ) : (
                    <Link href={p.href} className="hover:text-blue-700">
                      {p.title}
                    </Link>
                  )}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{p.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.chips.map((c) => (
                    <li key={c} className="rounded-md border border-blue-100 bg-blue-50/60 px-2 py-0.5 text-[11px] font-semibold text-blue-800">
                      {c}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto pt-5 inline-flex items-center gap-1 text-sm font-bold text-blue-700" aria-hidden>
                  {p.live ? "Visit the website" : "See the project"} <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
