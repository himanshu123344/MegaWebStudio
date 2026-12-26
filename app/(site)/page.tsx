import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo-override";
import { plainText } from "@/lib/seo";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Building2,
  CheckCircle2,
  Code2,
  Compass,
  FileCheck2,
  Flower2,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  LifeBuoy,
  MessagesSquare,
  PenTool,
  Rocket,
  SearchCheck,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Truck,
  Zap,
} from "lucide-react";
import { FaqAccordion } from "@/app/components/HomeInteractive";
import ServicesBento from "@/app/components/ServicesBento";
import BlogCard from "@/app/components/BlogCard";
import JsonLd from "@/app/components/JsonLd";
import TestimonialsSection from "@/app/components/Testimonials";
import WhatsAppIcon from "@/app/components/WhatsAppIcon";
import ContactForm from "@/app/(site)/contact/ContactForm";
import CommandBoard from "@/app/components/home/CommandBoard";
import SeoDashboard from "@/app/components/home/SeoDashboard";
import WorkFilter, { type WorkGroup, type WorkItem } from "@/app/components/home/WorkFilter";
import { getHomeContent } from "@/lib/cms/docs/home";
import { container } from "@/app/components/ui";
import { prisma } from "@/lib/prisma";
import { businessSchema } from "@/lib/business-schema";
import { getCategories, getNavCategories, getSiteSettings, whatsappHref } from "@/lib/site";
import { shownSocials } from "@/app/components/social";
import { toPublicProject, type Project } from "@/lib/projects";
import { LIVE_PROJECTS } from "@/lib/content/live-projects";
import { getPublicPosts } from "@/lib/public-posts";
import { toTestimonial } from "@/lib/testimonials";
import { toExplorerCategories } from "@/lib/service-meta";

export async function generateMetadata(): Promise<Metadata> {
  return seoMetadata({
    title: "Meta Web Studio | Web Design, Apps & SEO Agency in India",
    description:
      "Web design studio in India with 40+ client websites. WordPress, eCommerce, apps, SEO and ads that turn visitors into leads. Get a free website review.",
    path: "/",
  });
}

/*
 * Home page design: light, enterprise style. Off-white #F8FAFC sections, white cards with #E2E8F0 borders,
 * navy #0F172A headings, slate #475569 text, blue #2563EB / indigo #4F46E5 accents and emerald #059669 for growth.
 * No prices anywhere on this page: they are shown only on /pricing.
 */

// Icons follow the order of the items edited in Admin → Content → Home page.
const PROCESS_ICONS = [Compass, PenTool, Code2, Rocket];
const WHY_ICONS = [Layers, Smartphone, Zap, ShieldCheck];
const INDUSTRY_ICONS = [HeartPulse, Building2, GraduationCap, ShoppingBag, Landmark, Truck, Flower2, Briefcase];

// Approved company facts (see the About page), shown before the Settings → Homepage statistics.
const COMPANY_FACTS = [
  { value: "40+", label: "Client websites delivered" },
  { value: "6+", label: "Years building websites" },
];

// Short promises already made elsewhere on the site, plus the free SEO audit (confirmed by the owner).
const TRUST_BADGES = [
  { Icon: SearchCheck, label: "Free SEO audit" },
  { Icon: FileCheck2, label: "Price and scope agreed in writing" },
  { Icon: MessagesSquare, label: "Direct contact with our team" },
  { Icon: LifeBuoy, label: "Help after go-live" },
];

const h2Cls = "font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-slate-900 leading-[1.12]";
const linkCls = "inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 hover:text-blue-900 shrink-0";
const cardCls = "rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]";

/** A heading whose last part is shown in the blue-to-emerald accent (lighter shades on the dark panels). */
function Split({ start, highlight, dark = false }: { start: string; highlight: string; dark?: boolean }) {
  return (
    <>
      {start}
      {highlight && (
        <>
          {" "}
          <span className={`bg-gradient-to-r bg-clip-text text-transparent ${dark ? "from-blue-400 via-indigo-300 to-emerald-400" : "from-blue-600 via-indigo-600 to-emerald-600"}`}>{highlight}</span>
        </>
      )}
    </>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
      {children}
    </p>
  );
}

function Heading({
  kicker,
  title,
  desc,
  center = false,
  action,
  id,
}: {
  kicker: string;
  title: React.ReactNode;
  desc?: React.ReactNode;
  center?: boolean;
  action?: React.ReactNode;
  id?: string;
}) {
  if (center) {
    return (
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <Eyebrow>{kicker}</Eyebrow>
        <h2 id={id} className={`${h2Cls} mt-3`}>
          {title}
        </h2>
        {desc && <p className="mt-4 text-slate-600 leading-relaxed">{desc}</p>}
      </div>
    );
  }
  return (
    <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="max-w-3xl">
        <Eyebrow>{kicker}</Eyebrow>
        <h2 id={id} className={`${h2Cls} mt-3`}>
          {title}
        </h2>
        {desc && <p className="mt-4 text-slate-600 leading-relaxed">{desc}</p>}
      </div>
      {action}
    </div>
  );
}

/** Featured concept projects first, then the live websites from the portfolio, for the filterable work grid. */
function workItems(projects: Project[]): WorkItem[] {
  const conceptGroup = (p: Project): WorkGroup => {
    const t = `${p.title} ${p.category}`.toLowerCase();
    if (/fintech|finance|bank|insur|wealth|expense/.test(t)) return "Fintech";
    if (/health|clinic|diagnos|dental|medic/.test(t)) return "Healthcare";
    if (/hotel|restaurant|travel|hospitality/.test(t)) return "Hospitality";
    return "Business";
  };
  const liveGroup = (category: string): WorkGroup => {
    const t = category.toLowerCase();
    if (/financ|insur/.test(t)) return "Fintech";
    if (/health/.test(t)) return "Healthcare";
    if (/hotel|hospitality/.test(t)) return "Hospitality";
    return "Business";
  };
  const concepts: WorkItem[] = projects.map((p) => ({
    key: p.id,
    title: p.title,
    summary: p.summary,
    href: `/portfolio/${p.slug}`,
    external: false,
    image: p.imageUrl,
    alt: `${p.title} – ${p.category} project by Meta Web Studio`,
    live: false,
    group: conceptGroup(p),
    frameLabel: "Concept design",
    chips: [...new Set([p.category, ...p.technologies])].slice(0, 3),
  }));
  const live: WorkItem[] = LIVE_PROJECTS.slice(0, 3).map((p) => ({
    key: p.url,
    title: p.name,
    summary: p.description,
    href: p.url,
    external: true,
    image: p.image,
    alt: `Screenshot of the ${p.name} website`,
    live: true,
    group: liveGroup(p.category),
    frameLabel: p.url.replace(/^https?:\/\//, "").replace(/\/$/, ""),
    chips: [`Role: ${p.role}`, ...p.platform.slice(0, 1)],
  }));
  return [...concepts, ...live];
}

export default async function HomePage() {
  const [c, settings, categories, navCategories, projectRows, allPosts, reviewRows] = await Promise.all([
    getHomeContent(),
    getSiteSettings(),
    getCategories(),
    getNavCategories(),
    prisma.project.findMany({ where: { featured: true }, orderBy: [{ order: "asc" }, { createdAt: "desc" }], take: 3 }),
    getPublicPosts(),
    prisma.testimonial.findMany({ where: { published: true }, orderBy: [{ order: "asc" }, { createdAt: "desc" }], take: 12 }),
  ]);

  const projects = projectRows.map(toPublicProject);
  const posts = allPosts.slice(0, 3);
  const reviews = reviewRows.map(toTestimonial);
  const explorer = toExplorerCategories(categories);
  const stats = [...COMPANY_FACTS, ...settings.homeStats].slice(0, 4);
  const wa = whatsappHref(settings.whatsappNumber);
  const formServices = ["Free SEO Audit", ...categories.flatMap((cat) => cat.services.map((s) => s.title))];
  const work = workItems(projects);

  return (
    <div className="bg-[#F8FAFC]">
      <JsonLd data={businessSchema(settings, navCategories, reviews)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: c.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })),
        }}
      />

      {/* HERO — centred editorial headline over an architectural grid, then the sample command board */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#F8FAFC]">
        <div
          className="absolute inset-0 [background-image:linear-gradient(to_right,#E2E8F0_1px,transparent_1px),linear-gradient(to_bottom,#E2E8F0_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_30%,#000_45%,transparent_100%)] opacity-70"
          aria-hidden
        />
        <div className="absolute left-1/2 top-[-12rem] h-[34rem] w-[52rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.16),transparent)]" aria-hidden />
        <div className="absolute right-[-10rem] top-[18rem] h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(closest-side,rgba(5,150,105,0.12),transparent)]" aria-hidden />

        <div className={`${container} relative pt-14 pb-16 sm:pt-20 lg:pt-24 lg:pb-20`}>
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-semibold text-slate-700 shadow-sm animate-fade-up">
              <span className="relative flex h-2.5 w-2.5" aria-hidden>
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping motion-loop" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              {c.hero.badge}
            </span>
            <h1 className="mt-7 font-display text-[2.35rem] sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-[-0.03em] text-slate-900 leading-[1.06]">
              <Split start={c.hero.titleStart} highlight={c.hero.titleHighlight} />
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed animate-fade-up [animation-delay:120ms]">{c.hero.intro}</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row animate-fade-up [animation-delay:220ms]">
              <Link
                href={c.hero.primaryLink || "/contact"}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3.5 font-bold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:shadow-blue-600/35 sm:w-auto"
              >
                {c.hero.primaryLabel}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
              {c.hero.secondaryLabel && (
                <Link
                  href={c.hero.secondaryLink || "/portfolio"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 font-bold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 sm:w-auto"
                >
                  {c.hero.secondaryLabel}
                </Link>
              )}
            </div>
            <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2.5 text-[15px] font-medium text-slate-700 animate-fade-up [animation-delay:320ms]">
              {c.hero.ticks.filter(Boolean).map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="h-[18px] w-[18px] text-emerald-600" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14 lg:mt-16 animate-rise">
            <CommandBoard />
          </div>
        </div>
      </section>

      {/* TRUST & METRICS BAR — approved facts and Settings → Homepage statistics, no headings */}
      <section className="border-b border-slate-200 bg-white" aria-label="Key facts">
        <dl className={`${container} grid grid-cols-2 lg:grid-cols-4`}>
          {stats.map((st, i) => (
            <div
              key={st.label}
              className={`flex flex-col-reverse px-4 py-8 text-center sm:py-10 ${i % 2 === 1 ? "border-l border-slate-200" : ""} ${
                i >= 2 ? "border-t border-slate-200 lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="mt-1.5 text-sm text-slate-600">{st.label}</dt>
              <dd className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{st.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* SERVICES — bento */}
      <section className="py-20 sm:py-24">
        <div className={container}>
          <Heading
            kicker={c.services.kicker}
            title={c.services.title}
            action={
              <Link href="/services" className={linkCls}>
                {c.services.linkLabel} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            }
          />
          <ServicesBento categories={explorer} />
        </div>
      </section>

      {/* SAMPLE SEO REPORT — three tabs, always labelled as sample data */}
      <section className="border-y border-slate-200 bg-white py-20 sm:py-24" aria-labelledby="report-title">
        <div className={container}>
          <Heading
            id="report-title"
            kicker={c.report.kicker}
            title={c.report.title}
            desc={c.report.intro}
            action={
              <Link href="/services/digital-marketing/search-engine-optimization" className={linkCls}>
                SEO services <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            }
          />
          <SeoDashboard />
        </div>
      </section>

      {/* WORK — filterable concept projects and live websites */}
      {work.length > 0 && (
        <section className="py-20 sm:py-24">
          <div className={container}>
            <Heading
              kicker={c.projects.kicker}
              title={c.projects.title}
              action={
                <Link href="/portfolio" className={linkCls}>
                  {c.projects.linkLabel} <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              }
            />
            <WorkFilter items={work} />
          </div>
        </section>
      )}

      {/* PROCESS */}
      <section className="border-y border-slate-200 bg-white py-20 sm:py-24" aria-labelledby="process-title">
        <div className={container}>
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <Eyebrow>{c.process.kicker}</Eyebrow>
            <h2 id="process-title" className={`${h2Cls} mt-3 sm:text-[2.6rem]`}>
              <Split start={c.process.titleStart} highlight={c.process.titleHighlight} />
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">{c.process.intro}</p>
          </div>

          <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <span className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-gradient-to-r from-blue-200 via-indigo-200 to-emerald-200 lg:block" aria-hidden />
            {c.process.steps.map(({ title, desc, gets }, i) => {
              const Icon = PROCESS_ICONS[i % PROCESS_ICONS.length];
              const step = String(i + 1).padStart(2, "0");
              return (
                <li key={i} className="relative flex flex-col">
                  <span className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <Icon className="h-6 w-6 text-blue-600" strokeWidth={1.8} aria-hidden />
                  </span>
                  <div className={`${cardCls} mt-5 flex flex-1 flex-col bg-[#F8FAFC] p-6`}>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Step {step}</span>
                    <h3 className="mt-2 font-display text-xl font-bold text-slate-900">{title}</h3>
                    <p className="mt-2.5 text-[15px] text-slate-600 leading-relaxed">{desc}</p>
                    {gets && (
                      <div className="mt-auto pt-5">
                        <div className="border-t border-slate-200 pt-4">
                          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-700">You get</p>
                          <h4 className="mt-1 font-display text-base font-semibold leading-snug text-slate-900">{gets}</h4>
                        </div>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          <p className="mx-auto mt-12 flex max-w-2xl items-start justify-center gap-3 text-center text-slate-600 sm:items-center">
            <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 sm:mt-0" aria-hidden />
            <span>{c.process.footnote}</span>
          </p>
        </div>
      </section>

      {/* TRUST — why choose us, promises and (when published) client reviews */}
      <section className="py-20 sm:py-24">
        <div className={container}>
          <Heading center kicker={c.why.kicker} title={c.why.title} />
          <div className="flex flex-wrap justify-center gap-5 *:w-full sm:*:w-[calc(50%-0.625rem)] xl:*:w-[calc(25%-0.9375rem)]">
            {c.why.items.map(({ title, desc }, i) => {
              const Icon = WHY_ICONS[i % WHY_ICONS.length];
              return (
                <div key={i} className={`${cardCls} p-7`}>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 ring-1 ring-blue-100">
                    <Icon className="h-5 w-5 text-blue-600" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{desc}</p>
                </div>
              );
            })}
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_BADGES.map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-semibold text-slate-800">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50">
                  <Icon className="h-4 w-4 text-emerald-600" aria-hidden />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CLIENT REVIEWS — only published reviews; hidden when there are none */}
      <TestimonialsSection reviews={reviews} profiles={shownSocials(settings.socialLinks)} />

      {/* INDUSTRIES — same dark panel as the free audit section */}
      <section className="px-3 py-10 sm:px-5">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#0F172A] text-white">
          <div
            className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:48px_48px]"
            aria-hidden
          />
          <div className="absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.35),transparent)]" aria-hidden />
          <div className="absolute -bottom-48 right-0 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgba(5,150,105,0.25),transparent)]" aria-hidden />
          <div className={`${container} relative py-16 sm:py-20`}>
            <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.6fr] lg:gap-14">
              <div className="lg:sticky lg:top-28">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
                  {c.industries.kicker}
                </p>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.02em] leading-[1.12] sm:text-4xl">
                  <Split dark start={c.industries.titleStart} highlight={c.industries.titleHighlight} />
                </h2>
                <p className="mt-4 text-slate-300 leading-relaxed">{c.industries.intro}</p>
                <Link
                  href="/contact"
                  className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-900 transition hover:-translate-y-0.5 hover:bg-blue-50"
                >
                  {c.industries.button} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </div>
              <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4" role="list">
                {c.industries.items.map(({ name, link: href, desc }, i) => {
                  const Icon = INDUSTRY_ICONS[i % INDUSTRY_ICONS.length];
                  return (
                    <li
                      key={i}
                      className="group relative rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08] sm:p-5"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15 transition group-hover:ring-blue-300/40">
                        <Icon className="h-5 w-5 text-blue-300" aria-hidden />
                      </span>
                      <h3 className="mt-3.5 text-sm font-bold leading-snug text-white sm:mt-4 sm:text-[15px]">
                        {href ? (
                          <Link href={href} className="after:absolute after:inset-0 hover:text-blue-200">
                            {name}
                          </Link>
                        ) : (
                          name
                        )}
                      </h3>
                      <p className="mt-1.5 hidden text-[13px] leading-relaxed text-slate-400 sm:block">{desc}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* BLOG */}
      {posts.length > 0 && (
        <section className="py-20 sm:py-24">
          <div className={container}>
            <Heading
              kicker={c.blog.kicker}
              title={c.blog.title}
              action={
                <Link href="/blog" className={linkCls}>
                  {c.blog.linkLabel} <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              }
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <BlogCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="border-t border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Heading center kicker={c.faq.kicker} title={c.faq.title} desc={c.faq.intro} />
          <FaqAccordion items={c.faq.items} accent="blue" />
        </div>
      </section>

      {/* FREE AUDIT CTA — high-contrast panel with the enquiry form. No prices. */}
      <section className="px-3 pb-10 sm:px-5" aria-labelledby="audit-title">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#0F172A] text-white">
          <div
            className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:48px_48px]"
            aria-hidden
          />
          <div className="absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.35),transparent)]" aria-hidden />
          <div className="absolute -bottom-48 right-0 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgba(5,150,105,0.25),transparent)]" aria-hidden />
          <div className={`${container} relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16`}>
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
                {c.audit.kicker}
              </p>
              <h2 id="audit-title" className="mt-3 font-display text-3xl font-extrabold tracking-[-0.02em] leading-[1.12] sm:text-[2.6rem]">
                {c.audit.title}
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">{c.audit.intro}</p>
              <ul className="mt-7 space-y-3">
                {c.audit.points.filter(Boolean).map((t) => (
                  <li key={t} className="flex items-start gap-3 text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                {wa && (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-2.5 rounded-xl bg-emerald-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-emerald-900/30 transition hover:-translate-y-0.5 hover:bg-emerald-500"
                  >
                    <WhatsAppIcon className="h-5 w-5" /> {c.audit.whatsappLabel}
                  </a>
                )}
                <Link href="/pricing" className="inline-flex items-center gap-1.5 px-2 py-3 text-sm font-bold text-slate-200 hover:text-white">
                  See plans <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>
            <div className="rounded-3xl bg-white p-6 text-slate-900 shadow-2xl shadow-black/30 sm:p-8">
              <ContactForm
                services={formServices}
                compact
                askWebsite
                accent="blue"
                source="Home Page"
                title=""
                submitLabel="Get My Free SEO Audit"
                idPrefix="home-"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
