"use client";

import { useState } from "react";
import ServiceCard, { type ServiceCardData } from "./ServiceCard";

export type ExplorerCategory = { id: string; slug: string; title: string; shortDesc: string; services: ServiceCardData[] };

/** Filter pills + numbered category groups of service cards (home page and /services). */
export default function ServicesExplorer({ categories }: { categories: ExplorerCategory[] }) {
  const [active, setActive] = useState<string>("all");
  const total = categories.reduce((n, c) => n + c.services.length, 0);
  const visible = active === "all" ? categories : categories.filter((c) => c.slug === active);

  const pillCls = (on: boolean) =>
    `px-4 py-2.5 rounded-xl text-sm font-semibold border transition whitespace-nowrap ${
      on ? "bg-slate-900 text-white border-slate-900 shadow-md" : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
    }`;

  return (
    <div>
      <div className="flex gap-2.5 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap" role="group" aria-label="Filter services">
        <button type="button" onClick={() => setActive("all")} aria-pressed={active === "all"} className={pillCls(active === "all")}>
          All Services ({total})
        </button>
        {categories.map((c, i) => (
          <button key={c.id} type="button" onClick={() => setActive(c.slug)} aria-pressed={active === c.slug} className={pillCls(active === c.slug)}>
            {String(i + 1).padStart(2, "0")}. {c.title}
          </button>
        ))}
      </div>

      <div className="mt-10 space-y-14">
        {visible.map((c) => {
          const num = String(categories.indexOf(c) + 1).padStart(2, "0");
          return (
            <section key={c.id} aria-labelledby={`grp-${c.slug}`}>
              <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
                <h3 id={`grp-${c.slug}`} className="flex items-center gap-3 text-2xl sm:text-3xl font-bold text-slate-900">
                  <span className="w-9 h-9 rounded-lg bg-slate-900 text-white text-sm font-bold flex items-center justify-center font-sans">{num}</span>
                  {c.title}
                </h3>
                <span className="text-sm font-medium text-slate-500">{c.services.length} Services</span>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {c.services.map((s) => (
                  <ServiceCard key={s.id} s={s} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
