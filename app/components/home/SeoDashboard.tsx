"use client";

import { useState } from "react";
import { BarChart3, Gauge, ListOrdered } from "lucide-react";
import { linePath, Ring, SampleTag } from "./charts";

/**
 * Home page "sample SEO report": three tabs with example data, always marked as a sample.
 * All panels are in the HTML; the inactive ones only get the `hidden` attribute, so their headings and text stay
 * readable for search engines and work without JavaScript as plain stacked content.
 */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const CLICKS = [310, 360, 420, 400, 520, 610, 680, 790, 860, 990, 1120, 1260];
const IMPRESSIONS = [9800, 11200, 12400, 12100, 14900, 16800, 18300, 20500, 22100, 24600, 27300, 30100];

const KEYWORDS = [
  { keyword: "dental clinic near me", position: 1, change: "+4" },
  { keyword: "teeth whitening in pune", position: 1, change: "+6" },
  { keyword: "root canal treatment cost", position: 2, change: "+9" },
  { keyword: "best dentist in pune", position: 2, change: "+3" },
  { keyword: "dental implants pune", position: 3, change: "+11" },
];

const TABS = [
  { id: "console", label: "Search Console View", short: "Search Console", Icon: BarChart3 },
  { id: "vitals", label: "Core Web Vitals", short: "Web Vitals", Icon: Gauge },
  { id: "keywords", label: "Keyword Rankings", short: "Rankings", Icon: ListOrdered },
] as const;

const POSITION_STYLE: Record<number, string> = {
  1: "bg-emerald-600 text-white",
  2: "bg-emerald-100 text-emerald-800",
  3: "bg-blue-100 text-blue-800",
};

function ConsoleChart() {
  const w = 640;
  const h = 220;
  return (
    <div>
      <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-600">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-blue-600" aria-hidden /> Clicks
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" aria-hidden /> Impressions
        </span>
      </div>
      <svg viewBox={`0 0 ${w} ${h + 24}`} className="mt-4 h-56 w-full sm:h-64" preserveAspectRatio="none" role="img" aria-label="Sample chart: clicks and impressions rising over twelve months">
        {[0, 0.25, 0.5, 0.75, 1].map((y) => (
          <line key={y} x1="0" x2={w} y1={6 + (h - 12) * y} y2={6 + (h - 12) * y} stroke="#E2E8F0" strokeDasharray={y === 1 ? undefined : "3 5"} />
        ))}
        <path d={linePath(IMPRESSIONS, w, h)} fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <path d={linePath(CLICKS, w, h, Math.max(...CLICKS) * 1.5)} fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="mt-1 grid grid-cols-6 text-[11px] font-medium text-slate-400 sm:grid-cols-12" aria-hidden>
        {MONTHS.map((m, i) => (
          <span key={m} className={i % 2 === 1 ? "hidden sm:block" : ""}>
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function SeoDashboard() {
  const [active, setActive] = useState<(typeof TABS)[number]["id"]>("console");

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_20px_48px_-24px_rgba(15,23,42,0.18)]">
      <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50/70 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4">
        <div role="tablist" aria-label="Sample SEO report" className="grid grid-cols-3 gap-1.5 sm:flex">
          {TABS.map(({ id, label, short, Icon }) => {
            const on = active === id;
            return (
              <button
                key={id}
                id={`seo-tab-${id}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls={`seo-panel-${id}`}
                onClick={() => setActive(id)}
                className={`inline-flex shrink-0 flex-col items-center justify-center gap-1 rounded-xl px-2 py-2.5 text-xs font-semibold transition sm:flex-row sm:gap-2 sm:px-3.5 sm:text-sm ${
                  on ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200" : "text-slate-600 hover:bg-white/70 hover:text-slate-900"
                }`}
              >
                <Icon className={`h-4 w-4 ${on ? "text-blue-600" : "text-slate-400"}`} aria-hidden />
                <span className="sm:hidden">{short}</span>
                <span className="hidden sm:inline">{label}</span>
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2 px-1 text-xs text-slate-500">
          <SampleTag text="Sample report" /> Example numbers, not a client result
        </div>
      </div>

      <div className="p-5 sm:p-8">
        <section id="seo-panel-console" role="tabpanel" aria-labelledby="seo-tab-console" hidden={active !== "console"}>
          <div className="grid gap-6 lg:grid-cols-[1fr_15rem]">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">Search Console view</h3>
              <p className="mt-1 text-sm text-slate-600">Clicks and impressions from Google Search, month by month.</p>
              <div className="mt-5">
                <ConsoleChart />
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-3 self-start lg:grid-cols-1">
              {[
                ["Total clicks", "8,320", "+306%"],
                ["Impressions", "2.2L", "+207%"],
                ["Average CTR", "3.8%", "+1.2 pts"],
                ["Average position", "8.4", "from 21.7"],
              ].map(([label, value, change]) => (
                <div key={label} className="rounded-2xl border border-slate-200 p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</dt>
                  <dd className="mt-1 font-display text-2xl font-extrabold text-slate-900">{value}</dd>
                  <dd className="text-xs font-semibold text-emerald-700">{change}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="seo-panel-vitals" role="tabpanel" aria-labelledby="seo-tab-vitals" hidden={active !== "vitals"}>
          <h3 className="font-display text-lg font-bold text-slate-900">Core Web Vitals</h3>
          <p className="mt-1 text-sm text-slate-600">How fast and stable the pages feel on a real phone. Green means it passes Google&apos;s threshold.</p>
          <div className="mt-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
            <Ring ratio={0.84} value="1.8s" label="Largest Contentful Paint" size={110} />
            <Ring ratio={0.9} value="120ms" label="Interaction to Next Paint" size={110} />
            <Ring ratio={0.96} value="0.02" label="Cumulative Layout Shift" size={110} />
            <Ring ratio={0.97} value="97" label="Lighthouse SEO" size={110} color="#2563EB" />
          </div>
        </section>

        <section id="seo-panel-keywords" role="tabpanel" aria-labelledby="seo-tab-keywords" hidden={active !== "keywords"}>
          <h3 className="font-display text-lg font-bold text-slate-900">Keyword rankings</h3>
          <p className="mt-1 text-sm text-slate-600">Target keywords for a sample dental clinic website, with the Google position and the change since the first report.</p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th scope="col" className="px-3 py-3 font-semibold sm:px-4">Keyword</th>
                  <th scope="col" className="px-3 py-3 font-semibold sm:px-4">Position</th>
                  <th scope="col" className="px-3 py-3 font-semibold sm:px-4">Change</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {KEYWORDS.map((k) => (
                  <tr key={k.keyword}>
                    <td className="px-3 py-3.5 font-medium text-slate-900 sm:px-4">{k.keyword}</td>
                    <td className="px-3 py-3.5 sm:px-4">
                      <span className={`inline-flex h-7 min-w-7 items-center justify-center rounded-lg px-2 text-xs font-extrabold ${POSITION_STYLE[k.position]}`}>#{k.position}</span>
                    </td>
                    <td className="px-3 py-3.5 font-semibold text-emerald-700 sm:px-4">{k.change}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
