"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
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
  industries,
  siteName,
  ctaText,
  phone,
  whatsapp,
}: {
  categories: NavCategory[];
  industries: { href: string; label: string }[];
  siteName: string;
  ctaText: string;
  phone: string;
  whatsapp: string | null;
}) {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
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
    `relative px-3.5 py-2 text-[15px] font-medium transition-colors after:absolute after:left-3.5 after:right-3.5 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-gradient-to-r after:from-violet-600 after:to-fuchsia-500 after:origin-left after:transition-transform after:duration-300 ${
      active ? "text-slate-900 after:scale-x-100" : "text-slate-600 hover:text-slate-900 after:scale-x-0 hover:after:scale-x-100"
    }`;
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

            {megaOpen && (
              <div id="mega-menu" className="absolute left-0 right-0 top-full animate-menu-in">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-6">
                  <div
                    data-native-scroll
                    className="max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-violet-950/15"
                  >
                    {/* Every category and service at once: nothing to hover through */}
                    <ul className="grid grid-cols-5 gap-x-7 px-8 pt-8 pb-7" role="list">
                      {categories.map((c) => (
                        <li key={c.id} className="row-span-2 grid min-w-0 grid-rows-subgrid">
                          <Link href={`/services/${c.slug}`} className="group block border-b border-slate-200 pb-4 transition-colors hover:border-violet-500">
                            <CategoryIcon name={c.icon} className="w-6 h-6" />
                            <span className="mt-3 flex items-start justify-between gap-2 font-display text-[15px] font-bold leading-snug text-slate-900 transition-colors group-hover:text-violet-700">
                              {c.title}
                              <ArrowRight className="mt-0.5 w-4 h-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-violet-700" aria-hidden />
                            </span>
                          </Link>
                          <ul className="mt-2.5" role="list">
                            {c.services
                              .filter((srv) => srv.slug !== c.slug)
                              .map((srv) => {
                                const href = `/services/${c.slug}/${srv.slug}`;
                                const here = pathname === href;
                                return (
                                  <li key={srv.id}>
                                    <Link
                                      href={href}
                                      aria-current={here ? "page" : undefined}
                                      className={`-mx-2.5 block rounded-lg px-2.5 py-2 text-sm leading-snug transition-colors hover:bg-violet-50 hover:text-violet-800 ${
                                        here ? "bg-violet-50 font-semibold text-violet-800" : "text-slate-600"
                                      }`}
                                    >
                                      {srv.title}
                                    </Link>
                                  </li>
                                );
                              })}
                          </ul>
                        </li>
                      ))}
                    </ul>

                    {/* Industry pages */}
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200 px-8 py-4 text-sm">
                      <span className="font-display font-bold text-slate-900">By industry</span>
                      {industries.map(({ href, label }) => (
                        <Link key={href} href={href} className="text-slate-600 transition-colors hover:text-violet-800">
                          {label}
                        </Link>
                      ))}
                    </div>

                    {/* Help strip */}
                    <div className="flex items-center justify-between gap-8 bg-slate-950 px-8 py-5 text-white">
                      <div>
                        <p className="font-display text-lg font-bold">Not sure which one you need?</p>
                        <p className="mt-0.5 text-sm text-slate-300">Tell us about your business and we will suggest the right service, with a fixed price.</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-6 text-sm font-semibold">
                        <Link href="/services" className="text-slate-200 hover:text-white hover:underline underline-offset-4">
                          All services
                        </Link>
                        <Link href="/pricing" className="text-slate-200 hover:text-white hover:underline underline-offset-4">
                          See prices
                        </Link>
                        <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-slate-900 transition hover:bg-violet-100">
                          {ctaText} <ArrowRight className="w-4 h-4" aria-hidden />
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
            {industries.map(({ href, label }) => (
              <Link key={href} href={href} className="block px-3 py-2 text-slate-700">
                {label}
              </Link>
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
