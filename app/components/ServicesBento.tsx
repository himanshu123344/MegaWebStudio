import Link from "next/link";
import { ArrowUpRight, Code2, Megaphone, MonitorSmartphone, Palette, Smartphone, Sparkles } from "lucide-react";
import type { ExplorerCategory } from "./ServicesExplorer";

/**
 * Homepage services overview: one white card per category. The category title is the H3 and two or three of its
 * services are H4 links under it; the rest stay as small pills. The outcome line names the goal of the service,
 * not a measured result.
 */

const META: Record<string, { Icon: typeof Code2; outcome: string }> = {
  "website-designing": { Icon: MonitorSmartphone, outcome: "More qualified leads" },
  "website-development": { Icon: Code2, outcome: "Effortless management" },
  "graphics-designing": { Icon: Palette, outcome: "One consistent brand" },
  "mobile-app-development": { Icon: Smartphone, outcome: "Seamless mobile reach" },
  "digital-marketing": { Icon: Megaphone, outcome: "Higher Google visibility" },
};

/**
 * The services shown as H4 sub-headings under each card, in this order (at most 3). The rest stay as pills.
 * A category not listed here, or a slug that no longer exists, falls back to its first services.
 */
const FEATURED: Record<string, string[]> = {
  "website-designing": ["ecommerce-website-designing", "website-redesigning", "mobile-responsive-designing"],
  "website-development": ["wordpress-website-development", "ecommerce-website-development", "crm-software-development"],
  "graphics-designing": ["logo-designing", "pdf-brochure-design", "social-media-post-design"],
  "mobile-app-development": ["android-app-development", "ios-app-development"],
  "digital-marketing": ["search-engine-optimization", "google-adwords-ppc", "meta-ads-lead-generation"],
};
const MAX_FEATURED = 3;

function splitServices(c: ExplorerCategory) {
  const wanted = FEATURED[c.slug] ?? [];
  let featured = wanted.map((slug) => c.services.find((s) => s.slug === slug)).filter((s) => s !== undefined);
  if (featured.length === 0) featured = c.services.slice(0, MAX_FEATURED);
  featured = featured.slice(0, MAX_FEATURED);
  const rest = c.services.filter((s) => !featured.includes(s));
  return { featured, rest };
}

export default function ServicesBento({ categories }: { categories: ExplorerCategory[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((c) => {
        const { featured, rest } = splitServices(c);
        const { Icon, outcome } = META[c.slug] ?? { Icon: Sparkles, outcome: "Built around your goals" };
        return (
          <article
            key={c.id}
            className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_20px_40px_-24px_rgba(37,99,235,0.35)] sm:p-7"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 ring-1 ring-blue-100">
              <Icon className="h-5 w-5 text-blue-600" aria-hidden />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
              <Link href={`/services/${c.slug}`} className="hover:text-blue-700">
                {c.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.shortDesc}</p>
            <ul className="mt-5 space-y-2">
              {featured.map((s) => (
                <li key={s.id}>
                  <h4 className="text-sm font-semibold leading-snug">
                    <Link
                      href={`/services/${c.slug}/${s.slug}`}
                      className="group/sub inline-flex items-start gap-2 text-slate-800 transition hover:text-blue-700"
                    >
                      <span className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" aria-hidden />
                      {s.title}
                      <ArrowUpRight className="mt-[0.2em] h-3.5 w-3.5 shrink-0 text-slate-400 transition group-hover/sub:text-blue-600" aria-hidden />
                    </Link>
                  </h4>
                </li>
              ))}
            </ul>
            {rest.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {rest.map((s) => (
                  <li key={s.id}>
                    <Link
                      href={`/services/${c.slug}/${s.slug}`}
                      className="inline-block rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-blue-200 hover:text-blue-700"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-auto pt-6">
              <span className="inline-flex rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">Outcome: {outcome}</span>
            </p>
          </article>
        );
      })}
      <Link
        href="/services"
        className="group flex flex-col justify-between rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 p-6 text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 sm:p-7"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
          <Sparkles className="h-5 w-5" aria-hidden />
        </span>
        <span>
          <span className="mt-6 block font-display text-xl font-bold">Not sure what you need?</span>
          <span className="mt-2 block text-sm leading-relaxed text-blue-100">See every service, or ask for a free SEO audit and we will suggest the right mix.</span>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold">
            Explore every service <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </span>
        </span>
      </Link>
    </div>
  );
}
