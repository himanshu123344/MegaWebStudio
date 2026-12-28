"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { Briefcase, ExternalLink, FileSignature, FileText, Inbox, Info, LayoutDashboard, LayoutTemplate, LogOut, MessageSquareQuote, SearchCheck, Settings, Users } from "lucide-react";
import { ghostBtn } from "./ui";
import Overview, { type OverviewStats, type RecentInquiry } from "./Overview";
import InquiriesPanel from "./InquiriesPanel";
import BlogPanel from "./BlogPanel";
import ProjectsPanel from "./ProjectsPanel";
import SettingsPanel from "./SettingsPanel";
import ProposalsPanel, { type ProposalPrefill } from "./ProposalsPanel";
import ReviewsPanel from "./ReviewsPanel";
import SeoPanel from "./SeoPanel";
import ContentPanel from "./ContentPanel";
import HrPanel from "./HrPanel";

export type AdminTab = "overview" | "content" | "inquiries" | "proposals" | "blog" | "portfolio" | "reviews" | "seo" | "settings" | "hr";

/** `help` says in plain words what the section is for and where its changes show on the website. */
export const TABS: { id: AdminTab; label: string; Icon: typeof Inbox; help: string }[] = [
  {
    id: "overview",
    label: "Dashboard",
    Icon: LayoutDashboard,
    help: "A quick summary of your website: new enquiries, blog posts and portfolio projects, and a guide to every section.",
  },
  {
    id: "content",
    label: "Content",
    Icon: LayoutTemplate,
    help: "Change the text and pictures on every page: home, about, pricing, contact, services, industries, legal pages, and the menu, footer, popup and chat. Saved changes show on the website straight away.",
  },
  {
    id: "inquiries",
    label: "Inquiries",
    Icon: Inbox,
    help: "Every form a visitor sends from the website (contact page, Enquiry Now popup, quote forms) lands here. Update the status as you follow up, export to CSV, or turn an enquiry into a proposal.",
  },
  {
    id: "proposals",
    label: "Proposals",
    Icon: FileSignature,
    help: "Create a price quote for a client, preview it, then email them a private link. The client can save it as a PDF and accept it online.",
  },
  {
    id: "blog",
    label: "Blog",
    Icon: FileText,
    help: "Write and publish articles. Published posts appear on the Blog page straight away; drafts stay hidden from visitors.",
  },
  {
    id: "portfolio",
    label: "Portfolio",
    Icon: Briefcase,
    help: "Projects shown on the Portfolio page. Projects marked as featured also appear on the homepage.",
  },
  {
    id: "reviews",
    label: "Reviews",
    Icon: MessageSquareQuote,
    help: "Client reviews. Published reviews appear on the homepage and in the Enquiry Now popup. Add only genuine feedback from real clients.",
  },
  {
    id: "seo",
    label: "SEO",
    Icon: SearchCheck,
    help: "How each page appears in Google: its title and description. See which pages need work, edit the text and preview it before saving.",
  },
  {
    id: "settings",
    label: "Settings",
    Icon: Settings,
    help: "Business details (email, phone, WhatsApp), social links, homepage numbers and the festival offer banner.",
  },
  {
    id: "hr",
    label: "HR",
    Icon: Users,
    help: "Offer letters and joining letters for new team members. An HR login sees only this tab.",
  },
];

/** Tabs an HR login may open. The server also refuses every other admin API for HR (403). */
const HR_TABS: AdminTab[] = ["hr"];

export default function AdminDashboard({
  admin,
  initialTab,
  stats,
  recentInquiries,
}: {
  admin: { name: string; email: string; role: "ADMIN" | "HR" };
  initialTab: AdminTab;
  stats: OverviewStats;
  recentInquiries: RecentInquiry[];
}) {
  const router = useRouter();
  const tabs = admin.role === "HR" ? TABS.filter((t) => HR_TABS.includes(t.id)) : TABS;
  const [tab, setTab] = useState<AdminTab>(tabs.some((t) => t.id === initialTab) ? initialTab : tabs[0].id);
  const [toast, setToast] = useState<{ msg: string; error: boolean } | null>(null);
  const [prefill, setPrefill] = useState<ProposalPrefill | null>(null);

  const flash = useCallback((msg: string, tone?: "error") => {
    const error = tone === "error";
    setToast({ msg, error });
    // Errors stay longer so there is time to read them.
    window.setTimeout(() => setToast((t) => (t?.msg === msg ? null : t)), error ? 9000 : 2600);
  }, []);

  // Session expired: re-render the server page, which shows the login form.
  const onUnauthorized = useCallback(() => router.refresh(), [router]);

  const go = (t: AdminTab) => {
    if (t !== "proposals") setPrefill(null);
    setTab(t);
    window.history.replaceState(null, "", t === "overview" ? "/admin" : `/admin?tab=${t}`);
    if (t === "overview") router.refresh(); // refresh counts
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  };

  const panelProps = { flash, onUnauthorized };

  return (
    <>
      <header className="border-b border-white/10 bg-[#050714]/90 backdrop-blur sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-extrabold text-white leading-tight">{admin.role === "HR" ? "Meta Web Studio HR" : "Meta Web Studio Admin"}</div>
            <div className="text-[11px] text-slate-500 leading-tight truncate">{admin.email}</div>
          </div>
          <div className="flex items-center gap-2">
            <a href="/" target="_blank" rel="noreferrer" className={ghostBtn}>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden /> <span className="hidden sm:inline">View site</span>
            </a>
            <button type="button" onClick={logout} className={ghostBtn}>
              <LogOut className="w-3.5 h-3.5" aria-hidden /> <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
        <nav aria-label="Admin sections" className="max-w-6xl mx-auto px-4 sm:px-6 flex gap-1 overflow-x-auto">
          {tabs.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => go(id)}
              aria-current={tab === id ? "page" : undefined}
              className={`px-4 py-3 text-sm font-semibold flex items-center gap-2 border-b-2 whitespace-nowrap cursor-pointer transition-colors ${
                tab === id ? "border-[#3B6EF5] text-white" : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden />
              {label}
              {id === "inquiries" && stats.newInquiries > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#3B6EF5] text-[10px] text-white">{stats.newInquiries}</span>
              )}
            </button>
          ))}
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {tab !== "overview" && (
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-[#3B6EF5]/25 bg-[#3B6EF5]/[0.07] px-4 py-3 text-sm text-slate-300">
            <Info className="w-4 h-4 mt-0.5 shrink-0 text-[#7C9BFF]" aria-hidden />
            <p>
              <span className="font-bold text-white">What happens here: </span>
              {TABS.find((x) => x.id === tab)?.help}
            </p>
          </div>
        )}
        {tab === "overview" && <Overview name={admin.name} stats={stats} recent={recentInquiries} onNavigate={go} sections={TABS.slice(1)} />}
        {tab === "content" && <ContentPanel {...panelProps} />}
        {tab === "inquiries" && (
          <InquiriesPanel
            {...panelProps}
            onCreateProposal={(p) => {
              setPrefill(p);
              go("proposals");
            }}
          />
        )}
        {tab === "proposals" && <ProposalsPanel {...panelProps} prefill={prefill} />}
        {tab === "blog" && <BlogPanel {...panelProps} />}
        {tab === "portfolio" && <ProjectsPanel {...panelProps} />}
        {tab === "reviews" && <ReviewsPanel {...panelProps} />}
        {tab === "seo" && <SeoPanel {...panelProps} />}
        {tab === "settings" && <SettingsPanel {...panelProps} />}
        {tab === "hr" && <HrPanel {...panelProps} />}
      </main>

      {toast && (
        <div
          role={toast.error ? "alert" : "status"}
          className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[90vw] px-5 py-3 rounded-xl border text-sm font-semibold shadow-xl ${
            toast.error
              ? "bg-red-950/90 border-red-500/40 text-red-200"
              : "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
          }`}
        >
          {toast.msg}
        </div>
      )}
    </>
  );
}

export type PanelProps = { flash: (msg: string, tone?: "error") => void; onUnauthorized: () => void };
