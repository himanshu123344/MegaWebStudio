"use client";

import { useState } from "react";
import { BarChart3, Gauge, ListOrdered, Monitor, Smartphone } from "lucide-react";
import { LIGHTHOUSE, type LighthouseRun } from "@/lib/content/lighthouse";

/**
 * Home page SEO section (dark panel): three tabs. Traffic and Rankings list what we track for a client and where
 * the data comes from (no client numbers are published). Speed shows our own site's real Lighthouse results
 * from lib/content/lighthouse.ts.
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
    intro: `Real Lighthouse results for our own home page, ${LIGHTHOUSE.url}. We run the same test on every site we build, before launch and every month.`,
    rows: [] as Row[],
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
            {t.id === "vitals" ? (
              <SpeedResults />
            ) : (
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
            )}
          </section>
        ))}
      </div>
    </div>
  );
}

/** Lighthouse colours: 90+ good, 50–89 needs work, under 50 poor. */
const scoreColor = (n: number) => (n >= 90 ? "#34D399" : n >= 50 ? "#FBBF24" : "#F87171");

type Status = "Good" | "Needs improvement" | "Poor";
const STATUS_CLS: Record<Status, string> = {
  Good: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/30",
  "Needs improvement": "bg-amber-400/10 text-amber-300 ring-amber-400/30",
  Poor: "bg-rose-400/10 text-rose-300 ring-rose-400/30",
};
/** Google's thresholds for LCP and CLS, and Lighthouse's for TBT. */
const status = (v: number, good: number, poor: number): Status => (v <= good ? "Good" : v <= poor ? "Needs improvement" : "Poor");

function ScoreRing({ value, label }: { value: number; label: string }) {
  const r = 40;
  const c = 2 * Math.PI * r;
  return (
    <figure className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-5">
      <div className="relative h-20 w-20 sm:h-24 sm:w-24">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
          <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
          <circle cx="50" cy="50" r={r} fill="none" stroke={scoreColor(value)} strokeWidth="8" strokeLinecap="round" strokeDasharray={`${((c * value) / 100).toFixed(1)} ${c.toFixed(1)}`} />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-display text-xl font-extrabold text-white sm:text-2xl">{value}</span>
      </div>
      <figcaption className="text-center text-sm font-semibold text-white">{label}</figcaption>
    </figure>
  );
}

function SpeedResults() {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const run: LighthouseRun = LIGHTHOUSE[device];
  const metrics = [
    { name: "LCP", full: "Largest Contentful Paint", value: `${run.lcp} s`, status: status(run.lcp, 2.5, 4), note: "Google's target: under 2.5 s." },
    { name: "CLS", full: "Cumulative Layout Shift", value: String(run.cls), status: status(run.cls, 0.1, 0.25), note: "Google's target: under 0.1." },
    { name: "TBT", full: "Total Blocking Time", value: `${run.tbt} ms`, status: status(run.tbt, 200, 600), note: "Lab stand-in for INP. Target: under 200 ms." },
  ];
  const devices = [
    { id: "desktop", label: "Desktop", Icon: Monitor },
    { id: "mobile", label: "Mobile", Icon: Smartphone },
  ] as const;

  return (
    <div className="mt-6">
      <div className="mb-5 inline-flex rounded-xl border border-white/10 bg-white/[0.04] p-1" role="group" aria-label="Device">
        {devices.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={device === id}
            onClick={() => setDevice(id)}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${device === id ? "bg-white text-slate-900" : "text-slate-300 hover:text-white"}`}
          >
            <Icon className="h-4 w-4" aria-hidden /> {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <ScoreRing value={run.scores.performance} label="Performance" />
        <ScoreRing value={run.scores.accessibility} label="Accessibility" />
        <ScoreRing value={run.scores.bestPractices} label="Best Practices" />
        <ScoreRing value={run.scores.seo} label="SEO" />
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {metrics.map((m) => (
          <div key={m.name} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm font-semibold text-white">
                {m.name} <span className="font-normal text-slate-400">({m.full})</span>
              </p>
              <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${STATUS_CLS[m.status]}`}>{m.status}</span>
            </div>
            <p className="mt-3 font-display text-3xl font-extrabold text-white">{m.value}</p>
            <p className="mt-2 text-sm text-slate-400">{m.note}</p>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-slate-400">
        Lighthouse lab test of our home page on {LIGHTHOUSE.testedOn}, median of {LIGHTHOUSE.runs} runs. The mobile test simulates a slower phone and network, so its scores are lower.
      </p>
    </div>
  );
}
