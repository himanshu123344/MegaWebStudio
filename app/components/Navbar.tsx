"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Briefcase,
  ChevronDown,
  LayoutGrid,
  Mail,
  Menu,
  MessageCircle,
  Newspaper,
  Phone,
  Sparkles,
  Tag,
  Users,
  X,
} from "lucide-react";
import type { NavCategory } from "@/lib/site";
import { CategoryIcon } from "./icons";
import Logo from "./Logo";

const LINKS = [
  { href: "/portfolio", label: "Portfolio", Icon: Briefcase },
  { href: "/pricing", label: "Pricing", Icon: Tag },
  { href: "/blog", label: "Blog", Icon: Newspaper },
  { href: "/about", label: "About", Icon: Users },
  { href: "/contact", label: "Contact", Icon: Mail },
];

export default function Navbar({
  categories,
  siteName,
  ctaText,
  phone,
  whatsapp,
}: {
  categories: NavCategory[];
  siteName: string;
  ctaText: string;
  phone: string;
  whatsapp: string | null;
}) {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedCat, setExpandedCat] = useState<string | null>(null);
  const [lastPath, setLastPath] = useState(pathname);

  // Close menus whenever the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const navItem = (href: string) =>
    `flex items-center gap-1.5 px-3.5 py-2 rounded-xl transition ${
      isActive(href) ? "bg-white text-slate-900 shadow-sm font-semibold" : "text-slate-600 hover:text-slate-900"
    }`;
  const serviceCount = categories.reduce((n, c) => n + c.services.length, 0);
  const contactHref = whatsapp ?? `tel:${phone.replace(/[^\d+]/g, "")}`;

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200">
      <div className="h-[3px] bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400" aria-hidden />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Logo siteName={siteName} />

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden lg:flex items-center gap-0.5 p-1 rounded-2xl bg-slate-50 border border-slate-200 text-sm">
          <div className="relative" onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
            <button
              type="button"
              onClick={() => setMegaOpen((o) => !o)}
              aria-expanded={megaOpen}
              aria-haspopup="true"
              className={navItem("/services")}
            >
              <LayoutGrid className="w-4 h-4 text-blue-600" aria-hidden />
              Services
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${megaOpen ? "rotate-180" : ""}`} aria-hidden />
            </button>

            {megaOpen && (
              <div className="fixed left-0 right-0 top-[83px] mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-3 z-50">
                <div className="bg-white border border-slate-200 rounded-3xl shadow-2xl shadow-slate-900/10 overflow-hidden">
                  <div className="grid grid-cols-12 gap-6 p-6">
                    <div className="col-span-9 grid grid-cols-3 gap-3">
                      {categories.map((cat) => (
                        <div key={cat.id} className="p-4 rounded-2xl hover:bg-slate-50 transition">
                          <Link href={`/services/${cat.slug}`} className="flex items-center gap-2.5 mb-2 group">
                            <span className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
                              <CategoryIcon name={cat.icon} className="w-4 h-4" />
                            </span>
                            <span className="font-display font-bold text-slate-900 text-sm group-hover:text-blue-600 transition">{cat.title}</span>
                          </Link>
                          <ul className="space-y-1.5 pl-1">
                            {cat.services.map((srv) => (
                              <li key={srv.id}>
                                <Link
                                  href={`/services/${cat.slug}/${srv.slug}`}
                                  className="text-[13px] text-slate-600 hover:text-blue-600 flex items-center gap-2 transition"
                                >
                                  <span className="w-1 h-1 rounded-full bg-slate-300" aria-hidden />
                                  {srv.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="col-span-3 rounded-2xl bg-slate-900 p-6 flex flex-col justify-between text-white">
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300 bg-emerald-400/10 px-2.5 py-1 rounded-full mb-4">
                          <Sparkles className="w-3 h-3" aria-hidden /> Free Consultation
                        </span>
                        <p className="font-display text-xl font-bold leading-snug mb-2">Let&apos;s grow your business</p>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          Get a tailored roadmap for your website, app and marketing — free, within 24 hours.
                        </p>
                      </div>
                      <Link
                        href="/contact"
                        className="mt-6 inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 font-bold text-sm py-3 px-4 rounded-xl transition"
                      >
                        Start Your Project <ArrowRight className="w-4 h-4" aria-hidden />
                      </Link>
                    </div>
                  </div>
                  <div className="bg-slate-50 border-t border-slate-200 px-6 py-3.5 flex items-center justify-between text-xs text-slate-500">
                    <span>
                      {categories.length} service categories · {serviceCount} specialised services
                    </span>
                    <Link href="/services" className="font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1">
                      View all services <ArrowRight className="w-3.5 h-3.5" aria-hidden />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {LINKS.map(({ href, label, Icon }) => (
            <Link key={href} href={href} className={navItem(href)} aria-current={isActive(href) ? "page" : undefined}>
              <Icon className="w-4 h-4 text-slate-400" aria-hidden />
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={contactHref}
            {...(whatsapp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="hidden md:inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-700 hover:bg-emerald-100 transition"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden />
            {whatsapp ? "WhatsApp" : "Call Us"}
          </a>
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-slate-900/15 hover:bg-slate-800 transition"
          >
            {ctaText} <ArrowRight className="w-4 h-4" aria-hidden />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 max-h-[calc(100vh-5rem)] overflow-y-auto text-sm"
        >
          <Link href="/" className="block px-3 py-2.5 rounded-xl font-semibold text-slate-800 hover:bg-slate-50">
            Home
          </Link>
          <div className="my-1 rounded-2xl bg-slate-50 p-2">
            <Link href="/services" className="block px-3 py-2 font-semibold text-slate-800">
              All Services
            </Link>
            {categories.map((cat) => (
              <div key={cat.id}>
                <button
                  type="button"
                  onClick={() => setExpandedCat(expandedCat === cat.id ? null : cat.id)}
                  aria-expanded={expandedCat === cat.id}
                  className="w-full flex items-center justify-between px-3 py-2 text-left text-slate-700"
                >
                  <span className="flex items-center gap-2">
                    <CategoryIcon name={cat.icon} className="w-4 h-4" />
                    {cat.title}
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${expandedCat === cat.id ? "rotate-180" : ""}`} aria-hidden />
                </button>
                {expandedCat === cat.id && (
                  <div className="ml-5 pl-3 border-l-2 border-blue-100 space-y-1 pb-2">
                    {cat.services.map((srv) => (
                      <Link key={srv.id} href={`/services/${cat.slug}/${srv.slug}`} className="block py-1.5 text-[13px] text-slate-600">
                        {srv.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          {LINKS.map(({ href, label }) => (
            <Link key={href} href={href} className="block px-3 py-2.5 rounded-xl font-semibold text-slate-800 hover:bg-slate-50">
              {label}
            </Link>
          ))}
          <div className="grid grid-cols-2 gap-2 mt-3">
            <a
              href={contactHref}
              {...(whatsapp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 py-3 font-bold text-emerald-700"
            >
              {whatsapp ? <MessageCircle className="w-4 h-4" aria-hidden /> : <Phone className="w-4 h-4" aria-hidden />}
              {whatsapp ? "WhatsApp" : "Call"}
            </a>
            <Link href="/contact" className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 font-bold text-white">
              {ctaText}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
