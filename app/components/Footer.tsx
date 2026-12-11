import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import type { NavCategory, SiteSettingsData } from "@/lib/site";
import Logo from "./Logo";
import NewsletterForm from "./NewsletterForm";

/** Brand marks drawn inline (lucide no longer ships brand icons). */
const SOCIAL: Record<string, { label: string; path: string }> = {
  facebook: {
    label: "Facebook",
    path: "M14 8.5V6.8c0-.8.5-1.3 1.4-1.3H17V2.2C16.6 2.1 15.4 2 14 2c-2.9 0-4.6 1.7-4.6 4.7v1.8H6.5V12h2.9v10H14V12h2.8l.4-3.5H14Z",
  },
  instagram: {
    label: "Instagram",
    path: "M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM12 3.6c2.7 0 3 0 4.1.1 2.7.1 4 1.4 4.1 4.1.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c-.1 2.7-1.4 4-4.1 4.1-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-2.7-.1-4-1.4-4.1-4.1C3.7 15 3.6 14.7 3.6 12s0-3 .1-4.1c.1-2.7 1.4-4 4.1-4.1 1.1-.1 1.4-.1 4.2-.2ZM12 2C9.3 2 8.9 2 7.9 2.1 4.2 2.2 2.2 4.2 2.1 7.9 2 8.9 2 9.3 2 12s0 3.1.1 4.1c.1 3.7 2.1 5.7 5.8 5.8 1 .1 1.4.1 4.1.1s3.1 0 4.1-.1c3.7-.1 5.7-2.1 5.8-5.8.1-1 .1-1.4.1-4.1s0-3.1-.1-4.1c-.1-3.7-2.1-5.7-5.8-5.8C15.1 2 14.7 2 12 2Z",
  },
  linkedin: {
    label: "LinkedIn",
    path: "M5 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V21h-4V9.5Z",
  },
  twitter: {
    label: "X (Twitter)",
    path: "M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.3 22H3.2l7.3-8.3L1 2h6.3l4.4 5.8L18.9 2Zm-1.1 18h1.7L6.3 3.9H4.5L17.8 20Z",
  },
  youtube: {
    label: "YouTube",
    path: "M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15.1V8.9l5.8 3.1-5.8 3.1Z",
  },
};

const SHOWN_SOCIALS = { facebook: true };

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
  // Only Facebook is shown for now; it appears once its URL is saved in Admin → Settings.
  const socials = Object.entries(settings.socialLinks).filter(([key, url]) => url && key in SHOWN_SOCIALS);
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
                        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
                          <path d={SOCIAL[key].path} />
                        </svg>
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
                    <MapPin className="h-4 w-4 text-violet-400" aria-hidden /> Office
                  </p>
                  <address className="mt-1 not-italic text-[15px] text-slate-200">{settings.address}</address>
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
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
