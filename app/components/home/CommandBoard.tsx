import Link from "next/link";
import { ArrowUpRight, Lock, Smartphone, TrendingUp } from "lucide-react";
import { LIVE_PROJECTS } from "@/lib/content/live-projects";
import { areaPath, linePath, Ring } from "./charts";

/**
 * The three cards under the home page hero. Card titles are not headings on purpose: they sit between the H1 and the
 * first H2, so a heading here would skip a level.
 *
 * No invented numbers: the growth card shows the shape of a report (no values), the projects card lists real live
 * websites from lib/content/live-projects.ts with the role we had, and the Web Vitals card shows Google's
 * thresholds that every build is tested against.
 */

// Only the shape of a rising line; no values are shown.
const SHAPE = [1.1, 1.3, 1.2, 1.6, 2.0, 2.3, 2.9, 3.4, 4.1, 4.8, 5.6, 6.4];

const cardCls = "h-full rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.12)]";
const labelCls = "text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400";
const titleCls = "mt-1 font-display text-[15px] font-bold text-slate-900";

function GrowthCard() {
  const w = 320;
  const h = 120;
  return (
    <div className={cardCls}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className={labelCls}>Search performance</p>
          <p className={titleCls}>Organic Growth Snapshot</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
          <TrendingUp className="h-3 w-3" aria-hidden /> Tracked
        </span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="mt-4 h-28 w-full" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="cb-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((y) => (
          <line key={y} x1="0" x2={w} y1={h * y} y2={h * y} stroke="#E2E8F0" strokeDasharray="3 4" />
        ))}
        <path d={areaPath(SHAPE, w, h)} fill="url(#cb-area)" />
        <path d={linePath(SHAPE, w, h)} fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="mt-1 flex justify-between text-[10px] font-medium text-slate-400" aria-hidden>
        <span>Month 1</span>
        <span>Current</span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-slate-50 px-3 py-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Monthly clicks</p>
          <p className="mt-0.5 text-xs font-semibold text-slate-700">In every report</p>
        </div>
        <div className="rounded-xl bg-slate-50 px-3 py-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Ranked keywords</p>
          <p className="mt-0.5 text-xs font-semibold text-slate-700">In every report</p>
        </div>
      </div>
    </div>
  );
}

function LiveProjectsCard() {
  const projects = LIVE_PROJECTS.slice(0, 3);
  return (
    <div className={cardCls}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className={labelCls}>Our work</p>
          <p className={titleCls}>Live Websites We Worked On</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden /> Live
        </span>
      </div>
      <ul className="mt-4 space-y-2.5">
        {projects.map((p) => (
          <li key={p.url} className="rounded-xl border border-slate-200 px-3.5 py-3">
            <div className="flex items-center justify-between gap-3">
              <p className="truncate text-sm font-bold text-slate-900">{p.name}</p>
              <span className="shrink-0 text-[11px] font-medium text-slate-500">{p.platform[0]}</span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">{p.category}</p>
            <p className="mt-2 inline-block rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">Our role: {p.role}</p>
          </li>
        ))}
      </ul>
      <Link href="/portfolio" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-blue-700 hover:text-blue-900">
        See all live projects <ArrowUpRight className="h-4 w-4" aria-hidden />
      </Link>
    </div>
  );
}

function VitalsCard() {
  return (
    <div className={cardCls}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className={labelCls}>Lighthouse audit</p>
          <p className={titleCls}>Core Web Vitals</p>
        </div>
        <span className="shrink-0 rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700">Targets</span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2">
        <Ring ratio={0.82} value="<2.5s" label="LCP" size={78} />
        <Ring ratio={0.9} value="<0.1" label="CLS" size={78} />
        <Ring ratio={0.9} value="90+" label="SEO score" size={78} color="#2563EB" />
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-2.5 text-xs font-semibold text-slate-700">
        <li className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5">
          <Lock className="h-4 w-4 text-emerald-600" aria-hidden /> SSL Secured
        </li>
        <li className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5">
          <Smartphone className="h-4 w-4 text-blue-600" aria-hidden /> Mobile-First
        </li>
      </ul>
      <p className="mt-3 text-xs text-slate-500">Google&apos;s &quot;good&quot; thresholds that every build is tested against.</p>
    </div>
  );
}

export default function CommandBoard() {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white/70 p-3 shadow-[0_30px_60px_-30px_rgba(15,23,42,0.25)] backdrop-blur sm:p-4">
      <div className="mb-3 flex items-center gap-3 px-1 sm:mb-4">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        </span>
        <span className="mx-auto truncate rounded-md border border-slate-200 bg-white px-3 py-1 text-[11px] text-slate-500">metawebstudio.in / growth-dashboard</span>
      </div>
      <div className="grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
        <GrowthCard />
        <LiveProjectsCard />
        <div className="h-full md:col-span-2 lg:col-span-1">
          <VitalsCard />
        </div>
      </div>
    </div>
  );
}
