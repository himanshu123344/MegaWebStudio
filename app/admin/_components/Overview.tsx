import { ArrowRight, type LucideIcon } from "lucide-react";
import type { AdminTab } from "./AdminDashboard";
import { cardCls, fmtDateTime } from "./ui";
import StatusBadge from "./StatusBadge";

export type OverviewStats = {
  newInquiries: number;
  totalInquiries: number;
  publishedPosts: number;
  draftPosts: number;
  projects: number;
};

export type RecentInquiry = { id: string; name: string; service: string; status: string; createdAt: string };

export default function Overview({
  name,
  stats,
  recent,
  onNavigate,
  sections,
}: {
  name: string;
  stats: OverviewStats;
  recent: RecentInquiry[];
  onNavigate: (t: AdminTab) => void;
  sections: { id: AdminTab; label: string; Icon: LucideIcon; help: string }[];
}) {
  const tiles: { label: string; value: number; hint: string; tab: AdminTab }[] = [
    { label: "New inquiries", value: stats.newInquiries, hint: `${stats.totalInquiries} total`, tab: "inquiries" },
    { label: "Published posts", value: stats.publishedPosts, hint: `${stats.draftPosts} drafts`, tab: "blog" },
    { label: "Portfolio projects", value: stats.projects, hint: "Shown on the website", tab: "portfolio" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white">Welcome back, {name.split(" ")[0]}</h1>
        <p className="text-sm text-slate-400 mt-1.5">Here&apos;s what&apos;s happening on your website.</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {tiles.map((t) => (
          <button
            key={t.label}
            type="button"
            onClick={() => onNavigate(t.tab)}
            className={`${cardCls} p-6 text-left hover:border-white/25 transition-colors cursor-pointer`}
          >
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.label}</div>
            <div className="text-4xl font-extrabold text-white mt-2">{t.value}</div>
            <div className="text-xs text-slate-500 mt-1">{t.hint}</div>
          </button>
        ))}
      </div>

      <section>
        <h2 className="font-bold text-white">What each section does</h2>
        <p className="text-sm text-slate-400 mt-1">Click a section to open it. Changes you save there update the live website.</p>
        <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {sections.map(({ id, label, Icon, help }) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className={`${cardCls} p-5 text-left flex flex-col items-start justify-start hover:border-white/25 transition-colors cursor-pointer`}
            >
              <span className="w-9 h-9 rounded-xl bg-[#3B6EF5]/15 grid place-items-center">
                <Icon className="w-4.5 h-4.5 text-[#9DB4FF]" aria-hidden />
              </span>
              <div className="font-bold text-white mt-3">{label}</div>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">{help}</p>
            </button>
          ))}
        </div>
      </section>

      <section className={`${cardCls} overflow-hidden`}>
        <div className="px-6 py-4 flex items-center justify-between border-b border-white/5">
          <h2 className="font-bold text-white">Latest inquiries</h2>
          <button
            type="button"
            onClick={() => onNavigate("inquiries")}
            className="text-xs font-bold text-[#7C9BFF] hover:text-white flex items-center gap-1 cursor-pointer"
          >
            View all <ArrowRight className="w-3.5 h-3.5" aria-hidden />
          </button>
        </div>
        {recent.length === 0 ? (
          <p className="px-6 py-10 text-center text-sm text-slate-400">
            No inquiries yet. Submissions from the contact form will appear here.
          </p>
        ) : (
          <ul className="divide-y divide-white/5">
            {recent.map((r) => (
              <li key={r.id} className="px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white truncate">{r.name}</div>
                  <div className="text-xs text-slate-500 truncate">
                    {r.service} · {fmtDateTime(r.createdAt)}
                  </div>
                </div>
                <StatusBadge status={r.status} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
