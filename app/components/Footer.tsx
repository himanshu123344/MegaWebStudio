import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { type NavCategory, type SiteSettingsData } from "@/lib/site";
import Logo from "./Logo";
import CookieSettingsButton from "./CookieSettingsButton";
import { SOCIAL, SocialIcon, shownSocials } from "./social";
import type { SiteContent } from "@/lib/cms/docs/site";

const headCls = "font-display text-lg font-bold text-white mb-6";
/** Services listed in the footer under their category, in this order. */
const FOOTER_SERVICES: Record<string, string[]> = {
  "website-designing": ["ecommerce-website-designing", "website-redesigning", "mobile-responsive-designing"],
};

const linkCls = "text-[15px] text-slate-300 transition hover:text-white hover:translate-x-0.5 inline-block";

export default function Footer({ settings, categories, text }: { settings: SiteSettingsData; categories: NavCategory[]; text: SiteContent["footer"] }) {
  const socials = shownSocials(settings.socialLinks);
  const android = categories
    .flatMap((c) => c.services.map((s) => ({ title: s.title, href: `/services/${c.slug}/${s.slug}` })))
    .find((s) => s.href.endsWith("/android-app-development"));
  const tel = `tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`;

  return (
    <footer className="px-3 pb-3 sm:px-5 sm:pb-5 bg-white">
      <div className="relative overflow-hidden rounded-[2rem] bg-night text-slate-300">
        <div className="absolute inset-0 bg-dot-grid opacity-60" aria-hidden />
        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-16 sm:pt-20 pb-10">
          {/* Columns */}
          <div className="grid gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-12 border-b border-white/10">
            <div className="lg:col-span-4">
              <div className="mb-8">
                <Logo siteName={settings.siteName} dark />
              </div>
              <p className={headCls}>{text.aboutTitle}</p>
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
              <p className={headCls}>{text.linksTitle}</p>
              <ul className="space-y-3.5">
                {text.links.filter((l) => l.label && l.link).map(({ link: href, label }) => (
                  <li key={href}>
                    <Link href={href} className={linkCls}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Services" className="lg:col-span-3">
              <p className={headCls}>{text.servicesTitle}</p>
              <ul className="space-y-3.5">
                {categories.flatMap((cat) => [
                  <li key={cat.id}>
                    <Link href={`/services/${cat.slug}`} className={linkCls}>
                      {cat.title}
                    </Link>
                  </li>,
                  ...(FOOTER_SERVICES[cat.slug] ?? []).flatMap((slug) => {
                    const srv = cat.services.find((s) => s.slug === slug);
                    return srv
                      ? [
                          <li key={srv.id}>
                            <Link href={`/services/${cat.slug}/${srv.slug}`} className={linkCls}>
                              {srv.title}
                            </Link>
                          </li>,
                        ]
                      : [];
                  }),
                ])}
                {android && (
                  <li>
                    <Link href={android.href} className={linkCls}>
                      {android.title}
                    </Link>
                  </li>
                )}
              </ul>
            </nav>

            <div className="lg:col-span-3">
              <p className={headCls}>{text.contactTitle}</p>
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
                  {/* TechBehemoths profile badge: keep the link, the data attribute and the image URL as given, their check looks for them. */}
                  <a href="https://techbehemoths.com/company/meta-web-studio" target="_blank" rel="noopener" data-techbehemoths-verification="" className="inline-block rounded-xl bg-white px-4 py-2.5 transition hover:opacity-90">
                    {/* eslint-disable-next-line @next/next/no-img-element -- external badge, served by TechBehemoths. White card: its text is dark navy. */}
                    <img src="https://cdn.techbehemoths.com/public/static/validation/tb-verified-logo.svg" alt="TechBehemoths Verification" width={123} height={40} loading="lazy" className="h-10 w-auto" />
                  </a>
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
