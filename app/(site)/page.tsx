import type { Metadata } from "next";
import { pageMetadata, plainText } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Code2,
  Compass,
  Flower2,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  PenTool,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  TrendingUp,
  Truck,
  Zap,
} from "lucide-react";
import { FaqAccordion } from "@/app/components/HomeInteractive";
import HomeEnquiry from "@/app/components/HomeEnquiry";
import ServicesBento from "@/app/components/ServicesBento";
import BlogCard from "@/app/components/BlogCard";
import CardImage from "@/app/components/CardImage";
import CtaBanner from "@/app/components/CtaBanner";
import JsonLd from "@/app/components/JsonLd";
import TestimonialsSection from "@/app/components/Testimonials";
import RichText from "@/app/components/RichText";
import { HOME_FAQS, HOME_PARTNER_COPY } from "@/app/components/home-data";
import { card, container, SectionHeading } from "@/app/components/ui";
import { prisma } from "@/lib/prisma";
import { businessSchema } from "@/lib/business-schema";
import { getCategories, getNavCategories, getSiteSettings, SERVICE_AREA, whatsappHref } from "@/lib/site";
import { shownSocials } from "@/app/components/social";
import { PROJECT_GRADIENTS, toPublicProject, type Project } from "@/lib/projects";
import { getPublicPosts } from "@/lib/public-posts";
import { toTestimonial } from "@/lib/testimonials";
import { toExplorerCategories } from "@/lib/service-meta";

export const metadata: Metadata = pageMetadata({
  title: "Website Development Company in India | Meta Web Studio",
  description:
    "Website development company in India for business websites, WordPress, online stores and SEO. Work directly with our small team. Get a free quote.",
  path: "/",
});

const PROCESS = [
  { step: "01", title: "Discuss", desc: "Share your business, goals and examples of websites you like.", Icon: Compass },
  { step: "02", title: "Plan and quote", desc: "Pages, features and price are agreed before work begins.", Icon: PenTool },
  { step: "03", title: "Design and develop", desc: "You review the design, then it is built and tested on different screen sizes.", Icon: Code2 },
  { step: "04", title: "Launch", desc: "The website goes live and the contact forms are checked.", Icon: Rocket },
];

const WHY = [
  {
    title: "Direct communication with the people building your website",
    desc: "You speak with our team from kickoff to launch. Your project is never passed on to another agency.",
    Icon: Layers,
  },
  {
    title: "Mobile-responsive design as standard",
    desc: "Every layout is built mobile-first, planned for search, and tested before launch.",
    Icon: Smartphone,
  },
  {
    title: "SEO-friendly page structure from the start",
    desc: "Lean code, quick pages, tidy headings and structured data come with every build. They are never sold as extras.",
    Icon: Zap,
  },
  {
    title: "A quote based on your actual requirements",
    desc: "Scope, price and timeline are agreed in writing before any work begins.",
    Icon: ShieldCheck,
  },
];

// Desktop columns for the stats band, so 1–4 stats always fill the row.
const STAT_COLS: Record<number, string> = { 1: "lg:grid-cols-1", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

const INDUSTRIES: { name: string; href?: string; desc: string; Icon: typeof HeartPulse; tint: string }[] = [
  { name: "Healthcare & Clinics", href: "/industries/clinic-website-design", desc: "Online appointments, doctor pages and near-me search visibility.", Icon: HeartPulse, tint: "from-rose-500 to-pink-500" },
  { name: "Real Estate", href: "/industries/real-estate-website-design", desc: "Project microsites, enquiry capture and site-visit campaigns.", Icon: Building2, tint: "from-amber-500 to-orange-500" },
  { name: "Education", desc: "Course listings, admission forms and student login areas.", Icon: GraduationCap, tint: "from-sky-500 to-indigo-600" },
  { name: "eCommerce & Fashion", desc: "Shops with UPI checkout and product catalogue ads.", Icon: ShoppingBag, tint: "from-violet-500 to-purple-600" },
  { name: "Fintech", desc: "Clear dashboards, smooth sign-ups and design that earns trust.", Icon: Landmark, tint: "from-emerald-500 to-teal-600" },
  { name: "Logistics", desc: "Rate request forms, shipment tracking and B2B enquiries.", Icon: Truck, tint: "from-cyan-500 to-sky-600" },
  { name: "Spas & Salons", desc: "Treatment menus, slot booking and Instagram reach.", Icon: Flower2, tint: "from-fuchsia-500 to-pink-600" },
  { name: "Professional Services", desc: "Polished sites for CAs, lawyers and consultants.", Icon: Briefcase, tint: "from-indigo-500 to-violet-700" },
];

/** Large featured case study card (image with text overlay). */
function FeaturedProjectLarge({ p }: { p: Project }) {
  return (
    <Link
      href={`/portfolio/${p.slug}`}
      className="group relative flex min-h-[460px] flex-col justify-end overflow-hidden rounded-3xl bg-slate-900 p-8 text-white shadow-xl shadow-slate-900/10 lg:row-span-2"
    >
      {p.imageUrl ? (
        <CardImage src={p.imageUrl} alt={`${p.title} – ${p.category} project by Meta Web Studio`} sizes="(min-width: 1024px) 58vw, 100vw" className="transition duration-700 group-hover:scale-105" />
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-br ${PROJECT_GRADIENTS[0]}`} aria-hidden />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" aria-hidden />
      <div className="relative">
        <span className="inline-block rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-bold">{p.category}</span>
        {p.concept && <span className="ml-2 inline-block rounded-full bg-cyan-400/20 backdrop-blur px-3 py-1 text-xs font-bold text-cyan-200">Concept project</span>}
        <h3 className="mt-4 text-3xl sm:text-4xl font-bold leading-tight max-w-xl">{p.title}</h3>
        <p className="mt-3 max-w-xl text-slate-300 leading-relaxed">{p.summary}</p>
        {!p.concept && p.results.length > 0 && (
          <dl className="mt-5 flex flex-wrap gap-6">
            {p.results.slice(0, 3).map((r) => (
              <div key={r.label} className="flex flex-col-reverse">
                <dt className="text-xs text-slate-300">{r.label}</dt>
                <dd className="font-display text-2xl font-extrabold">{r.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {p.technologies.slice(0, 4).map((t) => (
            <span key={t} className="rounded-md bg-white/10 px-2.5 py-1 text-xs text-white/90">
              {t}
            </span>
          ))}
          <span className="ml-auto inline-flex items-center gap-1.5 text-sm font-bold">
            See the Project <ArrowUpRight className="w-4 h-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}

/** Compact horizontal case study card. */
function FeaturedProjectSmall({ p, index }: { p: Project; index: number }) {
  return (
    <Link
      href={`/portfolio/${p.slug}`}
      className="group grid grid-cols-5 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-xl hover:shadow-slate-200/80"
    >
      <div className="relative col-span-2 min-h-[200px] bg-slate-100">
        {p.imageUrl ? (
          <CardImage src={p.imageUrl} alt={`${p.title} – ${p.category} project by Meta Web Studio`} sizes="(min-width: 1024px) 17vw, 40vw" className="transition duration-700 group-hover:scale-105" />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-br ${PROJECT_GRADIENTS[index % PROJECT_GRADIENTS.length]}`} aria-hidden />
        )}
      </div>
      <div className="col-span-3 flex flex-col justify-between p-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-violet-600">
            {p.category}
            {p.concept && <span className="ml-2 text-cyan-600">· Concept</span>}
          </p>
          <h3 className="mt-2 text-lg font-bold text-slate-900 leading-snug group-hover:text-violet-700 transition">{p.title}</h3>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">{p.summary}</p>
          {!p.concept && p.results[0] && (
            <p className="mt-2 text-sm font-bold text-violet-700">
              {p.results[0].value} <span className="font-medium text-slate-600">{p.results[0].label}</span>
            </p>
          )}
        </div>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-violet-700">
          See the Project <ArrowRight className="w-3.5 h-3.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export default async function HomePage() {
  const [settings, categories, navCategories, projectRows, allPosts, reviewRows] = await Promise.all([
    getSiteSettings(),
    getCategories(),
    getNavCategories(),
    prisma.project.findMany({ where: { featured: true }, orderBy: [{ order: "asc" }, { createdAt: "desc" }], take: 3 }),
    getPublicPosts(),
    prisma.testimonial.findMany({ where: { published: true }, orderBy: [{ order: "asc" }, { createdAt: "desc" }], take: 12 }),
  ]);

  const projects = projectRows.map(toPublicProject);
  // The results heading only appears once real, measured numbers are filled in for a featured project.
  const hasResults = projects.some((p) => !p.concept && p.results.length > 0);
  const posts = allPosts.slice(0, 3);
  const reviews = reviewRows.map(toTestimonial);
  const explorer = toExplorerCategories(categories);
  const wa = whatsappHref(settings.whatsappNumber);
  const stats = settings.homeStats;
  const statA = stats[0];
  const statD = stats.length > 1 ? stats[stats.length - 1] : undefined;

  return (
    <>
      <JsonLd data={businessSchema(settings, navCategories, reviews)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })),
        }}
      />

      {/* HERO — copy + animated photo collage */}
      <section className="relative overflow-hidden bg-aurora">
        <div className="absolute inset-0 bg-hero-grid" aria-hidden />
        <div className="absolute -top-32 right-[-8%] h-[520px] w-[520px] rounded-full bg-violet-200/50 blur-3xl animate-blob motion-loop" aria-hidden />
        <div className="absolute top-48 -left-40 h-[440px] w-[440px] rounded-full bg-pink-200/45 blur-3xl animate-blob motion-loop [animation-delay:-7s]" aria-hidden />
        <div className={`${container} relative pt-12 pb-20 lg:pt-20 lg:pb-28`}>
          <div className="grid lg:grid-cols-[1.05fr_1fr] gap-14 lg:gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white/80 backdrop-blur px-4 py-1.5 text-sm font-semibold text-slate-700 shadow-sm animate-fade-up">
                <span className="relative flex h-2.5 w-2.5" aria-hidden>
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping motion-loop" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                Websites · Apps · SEO · Paid Ads
              </span>
              <h1 className="mt-7 font-display text-[2.25rem] sm:text-[2.85rem] font-extrabold tracking-tight text-slate-900 leading-[1.05]">
                Website Development Company in India for <span className="text-gradient">Growing Businesses</span>
              </h1>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl animate-fade-up [animation-delay:120ms]">
                Meta Web Studio is a website development company in India. We design and build fast, mobile-friendly websites, and you speak
                directly to the people who work on yours.
              </p>
              <div className="mt-9 flex flex-wrap gap-3.5 animate-fade-up [animation-delay:220ms]">
                <Link
                  href="/contact"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 px-7 py-3.5 font-bold text-white shadow-xl shadow-violet-600/30 transition hover:-translate-y-0.5 hover:shadow-fuchsia-600/40"
                >
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-shine motion-loop" aria-hidden />
                  <span className="relative">Get a Free Quote</span>
                  <ArrowRight className="relative w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 font-bold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-md"
                >
                  See Prices
                </Link>
              </div>
              <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-[15px] font-medium text-slate-700 animate-fade-up [animation-delay:320ms]">
                {["Price agreed upfront", "Mobile-first, quick pages", "Help after go-live"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <CheckCircle2 className="w-[18px] h-[18px] text-emerald-500" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-start gap-2 text-sm text-slate-500 max-w-xl animate-fade-up [animation-delay:400ms]">
                {SERVICE_AREA}, and open to enquiries from the UK. Calls, reviews and updates can all happen online.
              </p>
            </div>

            {/* Photo collage */}
            <div className="relative mx-auto w-full max-w-xl lg:max-w-none animate-rise">
              <div className="relative ml-auto w-[82%]">
                <div
                  className="absolute -inset-3 rounded-[2.4rem] bg-[conic-gradient(from_0deg,#6366f1,#a855f7,#ec4899,#fb923c,#6366f1)] opacity-60 blur-xl animate-spin-slow motion-loop"
                  aria-hidden
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl shadow-slate-900/20">
                  <Image
                    src="/images/projects/scalepulse-b2b-growth-engine.jpg"
                    alt="Planning a website layout on a whiteboard"
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(min-width: 1024px) 40vw, 80vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute bottom-10 left-0 aspect-[4/3] w-[46%] overflow-hidden rounded-3xl border-[6px] border-white shadow-2xl shadow-slate-900/25 animate-float-slow motion-loop">
                <Image src="/images/services/website-designing.jpg" alt="Website design work on a desktop screen" fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
              </div>
              {statA && (
                <div className="absolute top-8 left-[4%] flex items-center gap-3 rounded-2xl border border-white/60 bg-white/90 backdrop-blur px-4 py-3 shadow-xl shadow-slate-900/10 animate-float motion-loop">
                  <span className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-emerald-600" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-display text-xl font-extrabold text-slate-900 leading-none">{statA.value}</span>
                    <span className="block text-xs text-slate-500 mt-1">{statA.label}</span>
                  </span>
                </div>
              )}
              {statD && (
                <div className="absolute -bottom-4 right-6 rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500 px-5 py-4 text-white shadow-xl shadow-violet-900/30 animate-float motion-loop [animation-delay:-3s]">
                  <span className="block font-display text-2xl font-extrabold leading-none">{statD.value}</span>
                  <span className="block text-xs text-white/80 mt-1">{statD.label}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES MARQUEE */}
      <div className="relative overflow-hidden border-y border-slate-200 bg-white py-4" aria-hidden>
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />
        <div className="flex w-max animate-marquee motion-loop hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center">
              {categories.flatMap((c) => c.services).map((s) => (
                <li key={`${copy}-${s.id}`} className="flex items-center gap-6 px-6 text-sm font-semibold text-slate-500 whitespace-nowrap">
                  {s.title}
                  <span className="text-fuchsia-500">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* STATS BAND */}
      <section className="bg-gradient-to-r from-indigo-700 via-violet-700 to-fuchsia-600" aria-label="Key numbers">
        <div className={`${container} grid grid-cols-2 ${STAT_COLS[stats.length] ?? "lg:grid-cols-4"}`}>
          {stats.map((st, i) => (
            <div
              key={st.label}
              className={`py-10 px-4 text-center ${i % 2 === 1 ? "border-l border-white/15" : ""} ${i >= 2 ? "border-t border-white/15 lg:border-t-0" : ""} ${
                i === 2 ? "lg:border-l lg:border-white/15" : ""
              }`}
            >
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-white">{st.value}</p>
              <p className="mt-2 text-sm text-white/75">{st.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ENQUIRY FORM — shows the festival offer while one is running */}
      <HomeEnquiry
        offer={settings.offer}
        services={categories.flatMap((c) => c.services.map((s) => s.title))}
        phone={settings.contactPhone}
        whatsapp={wa}
      />

      {/* SERVICES — bento */}
      <section className="py-24">
        <div className={container}>
          <SectionHeading
            kicker="Services"
            title="Website design and development services"
            action={
              <Link href="/services" className="inline-flex items-center gap-1.5 text-sm font-bold text-violet-700 hover:text-violet-900 shrink-0">
                Explore Every Service <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
            }
          />
          <ServicesBento categories={explorer} />
        </div>
      </section>

      {/* SEO INTRO — who we are, with links into every service area */}
      <section className="pb-24" aria-labelledby="partner-title">
        <div className={container}>
          <div className="grid lg:grid-cols-12 gap-10 rounded-3xl border border-violet-100 bg-aurora-soft p-8 sm:p-12">
            <h2 id="partner-title" className="lg:col-span-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
              A website designing company in India, without the layers
            </h2>
            <RichText text={HOME_PARTNER_COPY} className="lg:col-span-8 text-lg text-slate-600 leading-relaxed" />
          </div>
        </div>
      </section>

      {/* WORK — bento */}
      {projects.length > 0 && (
        <section className="py-24 bg-aurora-soft">
          <div className={container}>
            <SectionHeading
              kicker="Selected Projects"
              title={
                hasResults ? (
                  <>
                    Real Numbers, <span className="text-gradient">Real Results</span>
                  </>
                ) : (
                  "Recent Projects"
                )
              }
              action={
                <Link href="/portfolio" className="inline-flex items-center gap-1.5 text-sm font-bold text-violet-700 hover:text-violet-900 shrink-0">
                  Browse All Work <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
              }
            />
            <div className="grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 grid">
                <FeaturedProjectLarge p={projects[0]} />
              </div>
              <div className="lg:col-span-5 grid gap-6">
                {projects.slice(1).map((p, i) => (
                  <FeaturedProjectSmall key={p.id} p={p} index={i + 1} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CLIENT REVIEWS — only published reviews; hidden when there are none */}
      <TestimonialsSection reviews={reviews} profiles={shownSocials(settings.socialLinks)} />

      {/* PROCESS — dark panel with step cards */}
      <section className="px-3 py-10 sm:px-5" aria-labelledby="process-title">
        <div className="relative overflow-hidden rounded-[2rem] bg-night text-white">
          <div className="absolute inset-0 bg-dot-grid" aria-hidden />
          <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-white/[0.06] to-transparent" aria-hidden />
          <div className={`${container} relative py-20 sm:py-24`}>
            <div className="text-center max-w-3xl mx-auto">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" aria-hidden /> Process
              </p>
              <h2 id="process-title" className="mt-4 font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                How your website <span className="text-gradient">gets built</span>
              </h2>
              <p className="mt-5 text-slate-300 leading-relaxed">
                A clear routine, so you always know what is happening now, what comes next and what it costs.
              </p>
            </div>

            <ol className="relative mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <span className="absolute left-0 right-0 top-[22px] hidden h-px bg-white/10 lg:block" aria-hidden />
              {PROCESS.map(({ step, title, desc, Icon }) => (
                <li key={step} className="relative">
                  <span className="relative inline-flex items-center gap-2.5 rounded-xl bg-[#1e2540] px-4 py-2.5 text-sm font-semibold uppercase tracking-[0.2em] text-white ring-1 ring-white/10">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-400" aria-hidden />
                    Step {step}
                  </span>
                  <div className="group mt-8 h-[calc(100%-4.75rem)] rounded-3xl bg-white/[0.05] p-7 ring-1 ring-white/10 backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/[0.08]">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/25 to-fuchsia-500/20 ring-1 ring-white/10 transition group-hover:scale-105">
                      <Icon className="h-7 w-7 text-violet-200" strokeWidth={1.6} aria-hidden />
                    </span>
                    <h3 className="mt-8 font-display text-xl font-bold">{title}</h3>
                    <p className="mt-3 text-[15px] text-slate-300 leading-relaxed">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-14 flex flex-col items-center justify-center gap-5 sm:flex-row">
              <div className="flex -space-x-3" aria-hidden>
                {[Compass, PenTool, Code2, Rocket].map((Icon, i) => (
                  <span
                    key={i}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 ring-4 ring-[#0d1226]"
                  >
                    <Icon className="h-5 w-5 text-white" aria-hidden />
                  </span>
                ))}
              </div>
              <p className="max-w-sm text-center text-slate-200 sm:text-left">
                Every stage ends with a written update and your approval, so nothing moves forward on guesswork.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY + INDUSTRIES */}
      <section className="py-24 bg-aurora-soft">
        <div className={container}>
          <SectionHeading center kicker="Why Us" title={`Why choose ${settings.siteName}`} />
          <div className="flex flex-wrap justify-center gap-5 *:w-full sm:*:w-[calc(50%-0.625rem)] xl:*:w-[calc(25%-0.9375rem)]">
            {WHY.map(({ title, desc, Icon }) => (
              <div key={title} className={`${card} p-7`}>
                <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 flex items-center justify-center shadow-md shadow-violet-500/25">
                  <Icon className="w-5 h-5 text-white" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="relative mt-16 overflow-hidden rounded-[2rem] bg-night p-8 sm:p-12 text-white">
            <div className="absolute inset-0 bg-hero-grid opacity-[0.15] invert" aria-hidden />
            <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-violet-600/30 blur-3xl animate-blob motion-loop" aria-hidden />
            <div className="absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-fuchsia-600/20 blur-3xl animate-blob motion-loop [animation-delay:-8s]" aria-hidden />
            <div className="relative grid gap-10 lg:grid-cols-[0.8fr_1.6fr] lg:gap-14 items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
                  <Layers className="w-3.5 h-3.5" aria-hidden /> Industries
                </span>
                <h2 className="mt-5 font-display text-3xl sm:text-4xl font-extrabold leading-tight">
                  Websites for <span className="text-gradient">your type of business</span>
                </h2>
                <p className="mt-4 text-slate-300 leading-relaxed">
                  Every industry has different customers and questions. Websites can be planned for clinics and healthcare, real estate,
                  education, eCommerce and fashion, fintech, logistics, spas and salons, and professionals such as CAs, lawyers and consultants.
                </p>
                <Link
                  href="/contact"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-900 transition hover:-translate-y-0.5 hover:bg-violet-50"
                >
                  Talk About Your Industry <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </div>
              <ul className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-3.5" role="list">
                {INDUSTRIES.map(({ name, href, desc, Icon, tint }) => (
                  <li
                    key={name}
                    className="group relative rounded-2xl border border-white/15 bg-white/[0.04] p-4 sm:p-5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.08]"
                  >
                    <span
                      className={`flex w-11 h-11 items-center justify-center rounded-xl bg-gradient-to-br ${tint} shadow-lg shadow-black/20 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}
                    >
                      <Icon className="w-5 h-5 text-white" aria-hidden />
                    </span>
                    <h3 className="mt-3.5 sm:mt-4 text-sm sm:text-[15px] font-bold leading-snug">
                      {href ? (
                        <Link href={href} className="after:absolute after:inset-0">
                          {name}
                        </Link>
                      ) : (
                        name
                      )}
                    </h3>
                    <p className="mt-1.5 hidden sm:block text-[13px] text-slate-400 leading-relaxed">{desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* BLOG */}
      {posts.length > 0 && (
        <section className="py-24">
          <div className={container}>
            <SectionHeading
              kicker="From the Blog"
              title="Practical Reads for Business Owners"
              action={
                <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-bold text-violet-700 hover:text-violet-900 shrink-0">
                  See Every Article <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
              }
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((p) => (
                <BlogCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="py-24 bg-aurora-soft">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading center kicker="Questions" title="Frequently Asked Questions" desc="Quick answers about pricing, timelines, SEO, updates and support." />
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      <CtaBanner
        title="Ready to start your website?"
        desc="Tell us what your business needs and get a free quote."
        cta="Get a Free Quote"
        whatsapp={wa}
      />
    </>
  );
}
