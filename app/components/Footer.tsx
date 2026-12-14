import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { SERVICE_AREA, type NavCategory, type SiteSettingsData } from "@/lib/site";
import { INDUSTRY_LINKS } from "@/lib/content/industries";
import Logo from "./Logo";
import NewsletterForm from "./NewsletterForm";
import CookieSettingsButton from "./CookieSettingsButton";
import { SOCIAL, SocialIcon, shownSocials } from "./social";

const QUICK_LINKS: [string, string][] = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/services", "Services"],
  ["/portfolio", "Our Work"],
  ["/pricing", "Pricing"],
  ["/blog", "Blog"],
  ["/contact", "Contact Us"],
];

const headCls = "font-display text-lg font-bold text-white mb-6";
const linkCls = "text-[15px] text-slate-300 transition hover:text-white hover:translate-x-0.5 inline-block";

export default function Footer({ settings, categories }: { settings: SiteSettingsData; categories: NavCategory[] }) {
  const socials = shownSocials(settings.socialLinks);
  const tel = `tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`;

  return (
    <footer className="px-3 pb-3 sm:px-5 sm:pb-5 bg-white">
      <div className="relative overflow-hidden rounded-[2rem] bg-night text-slate-300">
        <div className="absolute inset-0 bg-dot-grid opacity-60" aria-hidden />
        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-16 sm:pt-20 pb-10">
          {/* Brand + newsletter */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center pb-14 border-b border-white/10">
            <div className="lg:col-span-4">
              <Logo siteName={settings.siteName} dark />
            </div>
            <div className="lg:col-span-8 grid gap-6 rounded-3xl bg-white/[0.06] p-6 sm:p-8 ring-1 ring-white/10 backdrop-blur md:grid-cols-[1.1fr_1fr] md:items-center">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-white">Get growth tips in your inbox</p>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-300">
                  Occasional, practical notes on websites, SEO and getting more enquiries online. No spam, unsubscribe anytime.
                </p>
              </div>
              <NewsletterForm />
            </div>
          </div>

          {/* Columns */}
          <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 border-b border-white/10">
            <div className="lg:col-span-4">
              <p className={headCls}>About the Studio</p>
              <p className="text-[15px] leading-relaxed max-w-sm">{settings.footerAbout}</p>
              {socials.length > 0 && (
                <ul className="mt-7 flex flex-wrap gap-3">
                  {socials.map(([key, url]) => (
                    <li key={key}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={SOCIAL[key].label}
                        className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-white/15 text-white transition hover:bg-gradient-to-br hover:from-violet-500 hover:to-fuchsia-500 hover:ring-transparent"
                      >
                        <SocialIcon name={key} />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <nav aria-label="Quick links" className="lg:col-span-2">
              <p className={headCls}>Quick Links</p>
              <ul className="space-y-3.5">
                {QUICK_LINKS.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className={linkCls}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Services" className="lg:col-span-3">
              <p className={headCls}>What We Offer</p>
              <ul className="space-y-3.5">
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <Link href={`/services/${cat.slug}`} className={linkCls}>
                      {cat.title}
                    </Link>
                  </li>
                ))}
                {INDUSTRY_LINKS.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className={linkCls}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lg:col-span-3">
              <p className={headCls}>Get in Touch</p>
              <ul className="space-y-5">
                <li>
                  <p className="flex items-center gap-2 text-sm text-slate-400">
                    <Phone className="h-4 w-4 text-violet-400" aria-hidden /> Phone
                  </p>
                  <a href={tel} className="mt-1 block font-display text-lg font-bold text-white hover:text-violet-200 transition">
                    {settings.contactPhone}
                  </a>
                </li>
                <li className="border-t border-white/10 pt-5">
                  <p className="flex items-center gap-2 text-sm text-slate-400">
                    <Mail className="h-4 w-4 text-violet-400" aria-hidden /> Email
                  </p>
                  <a href={`mailto:${settings.contactEmail}`} className="mt-1 block font-display text-lg font-bold text-white break-all hover:text-violet-200 transition">
                    {settings.contactEmail}
                  </a>
                </li>
                <li className="border-t border-white/10 pt-5">
                  <p className="flex items-center gap-2 text-sm text-slate-400">
                    <MapPin className="h-4 w-4 text-violet-400" aria-hidden /> Service Area
                  </p>
                  <p className="mt-1 text-[15px] font-semibold text-white">{SERVICE_AREA}</p>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col-reverse gap-4 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
            <p>
              Copyright © {new Date().getFullYear()} {settings.siteName}. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <a href="/sitemap.xml" className="hover:text-white transition">
                  Sitemap
                </a>
              </li>
              <li>
                <CookieSettingsButton className="hover:text-white transition" />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
