"use client";

import { useState } from "react";
import { BarChart3, Gauge, ListOrdered } from "lucide-react";

/**
 * Home page SEO section (dark panel): three tabs listing what we track for a client and where the data comes from.
 * No numbers: there is no published client data, so the panel describes the report instead of inventing results.
 * All panels are in the HTML; inactive ones only get the `hidden` attribute, so their headings stay readable.
 */

type Row = { what: string; source: string; how: string };

const TABS = [
  {
    id: "console",
    label: "Search Console & Traffic",
    short: "Traffic",
    Icon: BarChart3,
    title: "Search Console and traffic",
    intro: "How many people find you on Google, what they searched and which pages they land on.",
    rows: [
      { what: "Clicks and impressions from Google Search", source: "Google Search Console", how: "Monthly report" },
      { what: "Top search queries and landing pages", source: "Google Search Console", how: "Monthly report" },
      { what: "Visitors, enquiries and calls from the website", source: "Google Analytics 4", how: "Monthly report" },
      { what: "Indexing and crawl errors", source: "Google Search Console", how: "Checked every month" },
    ] as Row[],
  },
  {
    id: "vitals",
    label: "Core Web Vitals & Speed",
    short: "Speed",
    Icon: Gauge,
    title: "Core Web Vitals and speed",
    intro: "How fast and stable your pages feel on a real phone, measured against Google's thresholds.",
    rows: [
      { what: "Largest Contentful Paint (target under 2.5 s)", source: "PageSpeed Insights and Lighthouse", how: "Before launch and monthly" },
      { what: "Interaction to Next Paint (target under 200 ms)", source: "PageSpeed Insights", how: "Before launch and monthly" },
      { what: "Cumulative Layout Shift (target under 0.1)", source: "PageSpeed Insights and Lighthouse", how: "Before launch and monthly" },
      { what: "Mobile-friendliness, HTTPS and structured data", source: "Lighthouse and Rich Results Test", how: "Before launch" },
    ] as Row[],
  },
  {
    id: "keywords",
    label: "Keyword Rankings",
    short: "Rankings",
    Icon: ListOrdered,
    title: "Keyword rankings",
    intro: "Where your target keywords rank on Google, compared with your first report.",
    rows: [
      { what: "Keyword research and the target keyword list", source: "Agreed with you at the start", how: "Once, then reviewed" },
      { what: "Starting position of every target keyword", source: "Initial ranking report", how: "First month" },
      { what: "Current position and change since the start", source: "Rank tracking", how: "Monthly report" },
      { what: "Google Maps and local pack visibility", source: "Google Business Profile", how: "Monthly report" },
    ] as Row[],
  },
] as const;

export default function SeoDashboard() {
  const [active, setActive] = useState<(typeof TABS)[number]["id"]>("console");

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur">
      <div className="border-b border-white/10 p-3 sm:p-4">
        <div role="tablist" aria-label="What the SEO report tracks" className="grid grid-cols-3 gap-1.5 sm:flex">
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
                  on ? "bg-white text-slate-900 shadow-sm" : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className={`h-4 w-4 ${on ? "text-blue-600" : "text-slate-400"}`} aria-hidden />
                <span className="sm:hidden">{short}</span>
                <span className="hidden sm:inline">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-5 sm:p-8">
        {TABS.map((t) => (
          <section key={t.id} id={`seo-panel-${t.id}`} role="tabpanel" aria-labelledby={`seo-tab-${t.id}`} hidden={active !== t.id}>
            <h3 className="font-display text-lg font-bold text-white">{t.title}</h3>
            <p className="mt-1 text-sm text-slate-300">{t.intro}</p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/[0.06] text-xs uppercase tracking-wider text-slate-400">
                  <tr>
                    <th scope="col" className="px-3 py-3 font-semibold sm:px-4">What we track</th>
                    <th scope="col" className="hidden px-4 py-3 font-semibold sm:table-cell">Data from</th>
                    <th scope="col" className="px-3 py-3 font-semibold sm:px-4">How often</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {t.rows.map((r) => (
                    <tr key={r.what}>
                      <td className="px-3 py-3.5 font-medium text-white sm:px-4">
                        {r.what}
                        <span className="mt-0.5 block text-xs font-normal text-slate-400 sm:hidden">{r.source}</span>
                      </td>
                      <td className="hidden px-4 py-3.5 text-slate-300 sm:table-cell">{r.source}</td>
                      <td className="px-3 py-3.5 sm:px-4">
                        <span className="inline-flex rounded-md bg-emerald-400/10 px-2 py-0.5 text-xs font-semibold text-emerald-300">{r.how}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
