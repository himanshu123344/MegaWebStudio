"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronRight, FileText, LayoutGrid, LifeBuoy, Menu, Phone, Search, Smartphone, Star, X } from "lucide-react";
import type { NavCategory } from "@/lib/site";
import { CategoryIcon } from "./icons";
import Logo from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";

const LINKS = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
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
  const [activeCat, setActiveCat] = useState(0);
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedCat, setExpandedCat] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close menus whenever the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
    setQuery("");
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Small close delay so moving the pointer from the button down into the panel doesn't close it.
  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const closeMegaSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 160);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const navLink = (active: boolean) =>
    `relative px-3.5 py-2 text-[15px] font-medium transition-colors after:absolute after:left-3.5 after:right-3.5 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-gradient-to-r after:from-violet-600 after:to-fuchsia-500 after:origin-left after:transition-transform after:duration-300 ${
      active ? "text-slate-900 after:scale-x-100" : "text-slate-600 hover:text-slate-900 after:scale-x-0 hover:after:scale-x-100"
    }`;
  const cat = categories[activeCat] ?? categories[0];
  const q = query.trim().toLowerCase();
  const results = q ? categories.flatMap((c) => c.services.filter((srv) => srv.title.toLowerCase().includes(q)).map((srv) => ({ srv, c }))) : [];
  const tel = `tel:${phone.replace(/[^\d+]/g, "")}`;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled || megaOpen
          ? "bg-white/95 backdrop-blur-xl border-slate-200 shadow-[0_8px_30px_-12px_rgb(15_23_42/0.18)]"
          : "bg-white/80 backdrop-blur-md border-transparent"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 transition-[height] duration-300 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <Logo siteName={siteName} />

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden lg:flex items-center gap-1">
          <div onMouseEnter={openMega} onMouseLeave={closeMegaSoon}>
            <button
              type="button"
              onClick={() => (megaOpen ? setMegaOpen(false) : openMega())}
              aria-expanded={megaOpen}
              aria-haspopup="true"
              aria-controls="mega-menu"
              className={`${navLink(isActive("/services") || megaOpen)} inline-flex items-center gap-1`}
            >
              Services
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${megaOpen ? "rotate-180 text-violet-600" : ""}`} aria-hidden />
            </button>

            {megaOpen && cat && (
              <div id="mega-menu" className="absolute left-0 right-0 top-full animate-menu-in">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-6">
                  <div className="grid grid-cols-[17rem_1fr] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-violet-950/10">
                    {/* Category list */}
                    <div className="border-r border-slate-100 bg-slate-50/60 p-3">
                      <ul className="space-y-0.5" role="list">
                        {categories.map((c, i) => {
                          const on = i === activeCat && !q;
                          return (
                            <li key={c.id}>
                              <Link
                                href={`/services/${c.slug}`}
                                onMouseEnter={() => {
                                  setActiveCat(i);
                                  setQuery("");
                                }}
                                onFocus={() => setActiveCat(i)}
                                className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-[15px] transition ${
                                  on ? "bg-white font-bold text-violet-700 shadow-sm ring-1 ring-violet-100" : "font-medium text-slate-700 hover:bg-white/80"
                                }`}
                              >
                                <CategoryIcon name={c.icon} className={`w-[18px] h-[18px] ${on ? "text-violet-600!" : "text-slate-500!"}`} />
                                <span className="flex-1">{c.title}</span>
                                {on && <ChevronRight className="w-4 h-4" aria-hidden />}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                      <div className="mt-2 border-t border-slate-200 pt-2">
                        <Link
                          href="/services"
                          className="flex items-center gap-3 rounded-xl px-3.5 py-3 text-[15px] font-medium text-slate-700 transition hover:bg-white/80"
                        >
                          <LayoutGrid className="w-[18px] h-[18px] text-slate-500" aria-hidden />
                          Browse every service
                        </Link>
                      </div>
                    </div>

                    {/* Active category (or search results) */}
                    <div className="flex flex-col p-7">
                      <div className="flex items-start justify-between gap-6">
                        <div className="min-w-0">
                          {q ? (
                            <p className="font-display text-xl font-bold text-slate-900">Results for &ldquo;{query.trim()}&rdquo;</p>
                          ) : (
                            <Link href={`/services/${cat.slug}`} className="group inline-flex items-center gap-1 font-display text-xl font-bold text-slate-900 hover:text-violet-700">
                              {cat.title}
                              <ChevronRight className="w-5 h-5 transition group-hover:translate-x-0.5" aria-hidden />
                            </Link>
                          )}
                          <p className="mt-1 text-sm text-slate-500">
                            {q ? `${results.length} matching ${results.length === 1 ? "service" : "services"}` : cat.shortDesc}
                          </p>
                        </div>
                        <label className="relative shrink-0">
                          <span className="sr-only">Search services</span>
                          <Search className="pointer-events-none absolute left-3.5 top-1/2 w-4 h-4 -translate-y-1/2 text-slate-400" aria-hidden />
                          <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search services"
                            className="w-64 rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-violet-300 focus:ring-4 focus:ring-violet-100"
                          />
                        </label>
                      </div>

                      <ul key={q ? "search" : cat.id} className="mt-5 grid grid-cols-3 gap-x-6 gap-y-1 animate-menu-in" role="list">
                        {(q ? results : cat.services.map((srv) => ({ srv, c: cat }))).map(({ srv, c }) => (
                          <li key={srv.id}>
                            <Link
                              href={`/services/${c.slug}/${srv.slug}`}
                              className="group flex items-center gap-1.5 rounded-lg py-2.5 text-[15px] text-slate-700 transition hover:text-violet-700"
                            >
                              <span>
                                {srv.title}
                                {q && <span className="block text-xs text-slate-400">{c.title}</span>}
                              </span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-violet-500 opacity-0 transition group-hover:opacity-100" aria-hidden />
                            </Link>
                          </li>
                        ))}
                        {q && results.length === 0 && (
                          <li className="col-span-3 py-2.5 text-sm text-slate-500">
                            Nothing found.{" "}
                            <Link href="/contact" className="font-semibold text-violet-700 hover:underline">
                              Tell us what you need
                            </Link>{" "}
                            and we will point you the right way.
                          </li>
                        )}
                      </ul>

                      {/* Highlight card */}
                      <div className="mt-6 rounded-2xl border border-violet-100 bg-aurora-soft p-5">
                        <div className="flex items-center gap-4">
                          <span className="flex w-10 h-10 shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-violet-100">
                            <Star className="w-[18px] h-[18px] text-violet-600" aria-hidden />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="font-display font-bold text-slate-900">Not sure where to start?</p>
                            <p className="mt-0.5 text-sm text-slate-600">Share your goal and get an honest plan with a fixed price within 24 hours.</p>
                          </div>
                          <Link
                            href="/contact"
                            className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-600/25 transition hover:brightness-110"
                          >
                            {ctaText} <ArrowRight className="w-4 h-4" aria-hidden />
                          </Link>
                        </div>
                        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-violet-100 pt-4 text-sm font-medium text-slate-700" role="list">
                          {[
                            { Icon: FileText, t: "Written quote before work starts" },
                            { Icon: Smartphone, t: "Checked on real phones" },
                            { Icon: LifeBuoy, t: "Help after go-live" },
                          ].map(({ Icon, t }) => (
                            <li key={t} className="flex items-center gap-2">
                              <span className="flex w-7 h-7 items-center justify-center rounded-full bg-white ring-1 ring-violet-100">
                                <Icon className="w-3.5 h-3.5 text-violet-600" aria-hidden />
                              </span>
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-slate-100 pt-4 text-sm font-semibold">
                        <Link href={`/services/${cat.slug}`} className="text-violet-700 hover:text-violet-900">
                          {cat.title} overview ›
                        </Link>
                        <Link href="/services" className="text-violet-700 hover:text-violet-900">
                          Every service ›
                        </Link>
                        <Link href="/pricing" className="text-slate-600 hover:text-slate-900">
                          Starting prices
                        </Link>
                        <Link href="/portfolio" className="text-slate-600 hover:text-slate-900">
                          Recent work
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {LINKS.map(({ href, label }) => (
            <Link key={href} href={href} className={navLink(isActive(href))} aria-current={isActive(href) ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/contact"
            className="group relative hidden sm:inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 bg-[length:200%_100%] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-violet-600/30 transition-[background-position,transform] duration-500 hover:bg-right hover:-translate-y-0.5"
          >
            <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-shine motion-loop" aria-hidden />
            <span className="relative">{ctaText}</span>
            <ArrowRight className="relative w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden p-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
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
          data-native-scroll
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 max-h-[calc(100dvh-4rem)] overflow-y-auto text-sm animate-menu-in"
        >
          <Link href="/" className="block px-3 py-2.5 rounded-xl font-semibold text-slate-800 hover:bg-slate-50">
            Home
          </Link>
          <div className="my-1 rounded-2xl bg-slate-50 p-2">
            <Link href="/services" className="block px-3 py-2 font-semibold text-slate-800">
              All Services
            </Link>
            {categories.map((c) => (
              <div key={c.id}>
                <button
                  type="button"
                  onClick={() => setExpandedCat(expandedCat === c.id ? null : c.id)}
                  aria-expanded={expandedCat === c.id}
                  className="w-full flex items-center justify-between px-3 py-2 text-left text-slate-700"
                >
                  <span className="flex items-center gap-2">
                    <CategoryIcon name={c.icon} className="w-4 h-4" />
                    {c.title}
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${expandedCat === c.id ? "rotate-180" : ""}`} aria-hidden />
                </button>
                {expandedCat === c.id && (
                  <div className="ml-5 pl-3 border-l-2 border-violet-100 space-y-1 pb-2 animate-menu-in">
                    {c.services.map((srv) => (
                      <Link key={srv.id} href={`/services/${c.slug}/${srv.slug}`} className="block py-1.5 text-[13px] text-slate-600">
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
            {whatsapp ? (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 font-bold text-white"
              >
                <WhatsAppIcon className="w-[18px] h-[18px]" /> WhatsApp
              </a>
            ) : (
              <a href={tel} className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 font-bold text-slate-800">
                <Phone className="w-4 h-4" aria-hidden /> Call
              </a>
            )}
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 py-3 font-bold text-white"
            >
              {ctaText}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
