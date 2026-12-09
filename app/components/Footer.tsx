import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import type { NavCategory, SiteSettingsData } from "@/lib/site";
import Logo from "./Logo";

const SOCIAL_LABELS: Record<string, string> = {
  linkedin: "LinkedIn",
  instagram: "Instagram",
  facebook: "Facebook",
  twitter: "X (Twitter)",
  youtube: "YouTube",
};

const linkCls = "text-slate-400 hover:text-white transition";
const headCls = "text-xs font-bold uppercase tracking-[0.15em] text-white mb-5";

export default function Footer({
  settings,
  categories,
  posts,
}: {
  settings: SiteSettingsData;
  categories: NavCategory[];
  posts: { slug: string; title: string }[];
}) {
  const socials = Object.entries(settings.socialLinks).filter(([, url]) => url);

  return (
    <footer className="bg-[#050b18] text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-4 space-y-5">
            <Logo siteName={settings.siteName} dark />
            <p className="text-sm leading-relaxed max-w-sm">{settings.footerAbout}</p>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={`tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`} className={`flex items-center gap-3 ${linkCls}`}>
                  <Phone className="w-4 h-4 text-blue-400 shrink-0" aria-hidden />
                  {settings.contactPhone}
                </a>
              </li>
              <li>
                <a href={`mailto:${settings.contactEmail}`} className={`flex items-center gap-3 ${linkCls}`}>
                  <Mail className="w-4 h-4 text-blue-400 shrink-0" aria-hidden />
                  {settings.contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden />
                <address className="not-italic">{settings.address}</address>
              </li>
            </ul>
            {socials.length > 0 && (
              <ul className="flex flex-wrap gap-2 pt-1">
                {socials.map(([key, url]) => (
                  <li key={key}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-200 hover:bg-white/10"
                    >
                      {SOCIAL_LABELS[key] ?? key}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Navigation" className="lg:col-span-2">
            <h2 className={headCls}>Navigation</h2>
            <ul className="space-y-3 text-sm">
              {[
                ["/", "Home"],
                ["/services", "All Services"],
                ["/portfolio", "Portfolio"],
                ["/pricing", "Pricing"],
                ["/about", "About Us"],
                ["/contact", "Contact & Free Quote"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className={linkCls}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="lg:col-span-2">
            <h2 className={headCls}>Services</h2>
            <ul className="space-y-3 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link href={`/services/${cat.slug}`} className={linkCls}>
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Blog" className="lg:col-span-2">
            <h2 className={headCls}>Insights</h2>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/blog" className="text-blue-400 hover:text-blue-300 font-semibold inline-flex items-center gap-1">
                  All articles <ArrowRight className="w-3.5 h-3.5" aria-hidden />
                </Link>
              </li>
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className={`${linkCls} line-clamp-2`}>
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal" className="lg:col-span-2">
            <h2 className={headCls}>Legal</h2>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/privacy-policy" className={linkCls}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className={linkCls}>
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <a href="/sitemap.xml" className={linkCls}>
                  Sitemap
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10">
          <p className="flex items-center gap-2 text-sm text-slate-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400" aria-hidden /> We accept secure payments:
          </p>
          <ul className="flex flex-wrap gap-2">
            {["UPI", "Razorpay", "Bank Transfer", "Visa", "Mastercard", "PayPal"].map((m) => (
              <li key={m} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-bold text-slate-200">
                {m}
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {settings.siteName}. All rights reserved.
          </p>
          <p>{settings.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
