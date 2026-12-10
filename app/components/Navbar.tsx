"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronRight, Menu, Phone, Sparkles, X } from "lucide-react";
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
    `relative px-3.5 py-2 text-[15px] font-medium transition-colors after:absolute after:left-3.5 after:right-3.5 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-gradient-to-r after:from-blue-600 after:to-violet-500 after:origin-left after:transition-transform after:duration-300 ${
      active ? "text-slate-900 after:scale-x-100" : "text-slate-600 hover:text-slate-900 after:scale-x-0 hover:after:scale-x-100"
    }`;
  const serviceCount = categories.reduce((n, c) => n + c.services.length, 0);
  const cat = categories[activeCat] ?? categories[0];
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
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${megaOpen ? "rotate-180 text-blue-600" : ""}`} aria-hidden />
            </button>

            {megaOpen && cat && (
              <div id="mega-menu" className="absolute left-0 right-0 top-full animate-menu-in">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-6">
                  <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/15">
                    <div className="grid grid-cols-12">
                      {/* Category tabs */}
                      <ul className="col-span-3 border-r border-slate-100 bg-slate-50/70 p-3 space-y-1" role="list">
                        {categories.map((c, i) => {
                          const on = i === activeCat;
                          return (
                            <li key={c.id}>
                              <Link
                                href={`/services/${c.slug}`}
                                onMouseEnter={() => setActiveCat(i)}
                                onFocus={() => setActiveCat(i)}
                                className={`group flex items-center gap-3 rounded-2xl px-3 py-3 transition ${
                                  on ? "bg-white shadow-md shadow-slate-900/5 ring-1 ring-slate-200" : "hover:bg-white/70"
                                }`}
                              >
                                <span
                                  className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center transition ${
                                    on ? "bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-600/30" : "bg-white ring-1 ring-slate-200"
                                  }`}
                                >
                                  <CategoryIcon name={c.icon} className={`w-[18px] h-[18px] ${on ? "text-white!" : ""}`} />
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className={`block text-sm font-bold ${on ? "text-slate-900" : "text-slate-700"}`}>{c.title}</span>
                                  <span className="block text-xs text-slate-500">{c.services.length} services</span>
                                </span>
                                <ChevronRight
                                  className={`w-4 h-4 transition ${on ? "text-blue-600 translate-x-0.5" : "text-slate-300"}`}
                                  aria-hidden
                                />
                              </Link>
                            </li>
                          );
                        })}
                      </ul>

                      {/* Services of the active category */}
                      <div key={cat.id} className="col-span-6 p-7 animate-menu-in">
                        <div className="flex items-start justify-between gap-6">
                          <div>
                            <p className="font-display text-xl font-bold text-slate-900">{cat.title}</p>
                            {cat.shortDesc && <p className="mt-1.5 text-sm text-slate-500 leading-relaxed line-clamp-2">{cat.shortDesc}</p>}
                          </div>
                          <Link
                            href={`/services/${cat.slug}`}
                            className="shrink-0 inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-100 transition"
                          >
                            Overview <ArrowRight className="w-3.5 h-3.5" aria-hidden />
                          </Link>
                        </div>
                        <ul className="mt-6 grid grid-cols-2 gap-2.5" role="list">
                          {cat.services.map((srv) => (
                            <li key={srv.id}>
                              <Link
                                href={`/services/${cat.slug}/${srv.slug}`}
                                className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50/60 hover:text-blue-700"
                              >
                                {srv.title}
                                <ArrowUpRight
                                  className="w-4 h-4 shrink-0 text-slate-300 transition group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                  aria-hidden
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Promo */}
                      <div className="col-span-3 p-3">
                        <div className="relative h-full overflow-hidden rounded-2xl bg-slate-950 p-6 text-white flex flex-col">
                          <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-blue-600/40 blur-3xl animate-blob motion-loop" aria-hidden />
                          <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-violet-600/30 blur-3xl animate-blob motion-loop [animation-delay:-6s]" aria-hidden />
                          <div className="relative flex-1">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                              <Sparkles className="w-3 h-3" aria-hidden /> Free Consultation
                            </span>
                            <p className="mt-4 font-display text-xl font-bold leading-snug">Not sure what you need?</p>
                            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                              Tell us about your business and we&apos;ll suggest the right plan with a fixed quote.
                            </p>
                          </div>
                          <div className="relative mt-6 space-y-2">
                            <Link
                              href="/contact"
                              className="flex items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-bold text-slate-900 hover:bg-blue-50 transition"
                            >
                              {ctaText} <ArrowRight className="w-4 h-4" aria-hidden />
                            </Link>
                            {whatsapp && (
                              <a
                                href={whatsapp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-sm font-bold text-white hover:bg-[#1ebe5b] transition"
                              >
                                <WhatsAppIcon className="w-4 h-4" /> WhatsApp Us
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-6 py-3 text-xs text-slate-500">
                      <span>
                        {categories.length} service categories · {serviceCount} specialised services
                      </span>
                      <Link href="/services" className="inline-flex items-center gap-1 font-bold text-blue-600 hover:text-blue-700">
                        View all services <ArrowRight className="w-3.5 h-3.5" aria-hidden />
                      </Link>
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
          {whatsapp ? (
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              className="relative hidden md:flex w-11 h-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-600/25 hover:scale-105 transition"
            >
              <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping motion-loop [animation-duration:2.5s]" aria-hidden />
              <WhatsAppIcon className="relative w-[22px] h-[22px]" />
            </a>
          ) : (
            <a
              href={tel}
              aria-label="Call us"
              className="hidden md:flex w-11 h-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 transition"
            >
              <Phone className="w-5 h-5" aria-hidden />
            </a>
          )}
          <Link
            href="/contact"
            className="group relative hidden sm:inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-[length:200%_100%] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition-[background-position,transform] duration-500 hover:bg-right hover:-translate-y-0.5"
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
                  <div className="ml-5 pl-3 border-l-2 border-blue-100 space-y-1 pb-2 animate-menu-in">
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
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 py-3 font-bold text-white"
            >
              {ctaText}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
