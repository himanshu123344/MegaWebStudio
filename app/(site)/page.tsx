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
  Flower2,
  GraduationCap,
  Headphones,
  HeartPulse,
  Landmark,
  Layers,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Truck,
  Zap,
} from "lucide-react";
import { FaqAccordion } from "@/app/components/HomeInteractive";
import ServicesBento from "@/app/components/ServicesBento";
import BlogCard from "@/app/components/BlogCard";
import CardImage from "@/app/components/CardImage";
import CtaBanner from "@/app/components/CtaBanner";
import JsonLd from "@/app/components/JsonLd";
import WhatsAppIcon from "@/app/components/WhatsAppIcon";
import TestimonialsSection from "@/app/components/Testimonials";
import RichText from "@/app/components/RichText";
import { HOME_FAQS, HOME_PARTNER_COPY } from "@/app/components/home-data";
import { card, container, SectionHeading } from "@/app/components/ui";
import { prisma } from "@/lib/prisma";
import { getCategories, getSiteSettings, whatsappLink } from "@/lib/site";
import { PROJECT_GRADIENTS, toProject, type Project } from "@/lib/projects";
import { toBlogPost } from "@/lib/blog";
import { toTestimonial } from "@/lib/testimonials";
import { toExplorerCategories } from "@/lib/service-meta";

export const metadata: Metadata = pageMetadata({
  title: "Web Design & Digital Marketing Agency Noida | MetaWebStudio",
  description:
    "Noida agency for website design, development, mobile apps and SEO. 150+ projects delivered. Transparent pricing from ₹25,000. Get a free quote.",
  path: "/",
});

const PROCESS = [
  { step: "01", title: "Discover", desc: "We study your business, customers and competitors before opening any design tool." },
  { step: "02", title: "Plan & Design", desc: "You get a clear sitemap, wireframes and a visual design to approve." },
  { step: "03", title: "Build & Launch", desc: "We develop, test on real devices and launch with speed and security checks done." },
  { step: "04", title: "Grow", desc: "After launch we track results and improve rankings, leads and conversions every month." },
];

const WHY = [
  { title: "One accountable team", desc: "No handoffs between agencies. One point of contact from brief to launch.", Icon: Layers },
  {
    title: "Built for search from day one",
    desc: "Clean code, fast loading, proper headings and schema are part of every build, not an add-on.",
    Icon: Zap,
  },
  {
    title: "Ready for AI search",
    desc: "Your content is structured so Google, ChatGPT and other AI tools can understand and recommend you.",
    Icon: Sparkles,
  },
  { title: "Transparent pricing", desc: "You know the cost and timeline before we start.", Icon: ShieldCheck },
  { title: "Support after launch", desc: "Fixes, updates and monthly reports are available when you need them.", Icon: Headphones },
];

const INDUSTRIES = [
  { name: "Healthcare & Clinics", desc: "Appointment booking, doctor profiles and local SEO.", Icon: HeartPulse, tint: "from-rose-500 to-pink-500" },
  { name: "Real Estate", desc: "Property listings, enquiry forms and lead ads.", Icon: Building2, tint: "from-amber-500 to-orange-500" },
  { name: "Education", desc: "Course pages, admissions and student portals.", Icon: GraduationCap, tint: "from-sky-500 to-blue-600" },
  { name: "eCommerce & Fashion", desc: "Online stores, UPI checkout and catalogue ads.", Icon: ShoppingBag, tint: "from-violet-500 to-purple-600" },
  { name: "Fintech", desc: "Secure dashboards, onboarding and trust-first design.", Icon: Landmark, tint: "from-emerald-500 to-teal-600" },
  { name: "Logistics", desc: "Quote forms, tracking pages and B2B lead flows.", Icon: Truck, tint: "from-cyan-500 to-sky-600" },
  { name: "Spas & Salons", desc: "Service menus, online booking and Instagram growth.", Icon: Flower2, tint: "from-fuchsia-500 to-pink-600" },
  { name: "Professional Services", desc: "Credible sites for CA, legal and consulting firms.", Icon: Briefcase, tint: "from-indigo-500 to-blue-700" },
];

/** Large featured case study card (image with text overlay). */
function FeaturedProjectLarge({ p }: { p: Project }) {
  return (
    <Link
      href={`/portfolio/${p.slug}`}
      className="group relative flex min-h-[460px] flex-col justify-end overflow-hidden rounded-3xl bg-slate-900 p-8 text-white shadow-xl shadow-slate-900/10 lg:row-span-2"
    >
      {p.imageUrl ? (
        <CardImage src={p.imageUrl} alt={`${p.title} – ${p.category} project by MetaWebStudio`} sizes="(min-width: 1024px) 58vw, 100vw" className="transition duration-700 group-hover:scale-105" />
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-br ${PROJECT_GRADIENTS[0]}`} aria-hidden />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" aria-hidden />
      <div className="relative">
        <span className="inline-block rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-bold">{p.category}</span>
        {p.concept && <span className="ml-2 inline-block rounded-full bg-cyan-400/20 backdrop-blur px-3 py-1 text-xs font-bold text-cyan-200">Concept design</span>}
        <h3 className="mt-4 text-3xl sm:text-4xl font-bold leading-tight max-w-xl">{p.title}</h3>
        <p className="mt-3 max-w-xl text-slate-300 leading-relaxed">{p.summary}</p>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {p.technologies.slice(0, 4).map((t) => (
            <span key={t} className="rounded-md bg-white/10 px-2.5 py-1 text-xs text-white/90">
              {t}
            </span>
          ))}
          <span className="ml-auto inline-flex items-center gap-1.5 text-sm font-bold">
            View Case Study <ArrowUpRight className="w-4 h-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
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
          <CardImage src={p.imageUrl} alt={`${p.title} – ${p.category} project by MetaWebStudio`} sizes="(min-width: 1024px) 17vw, 40vw" className="transition duration-700 group-hover:scale-105" />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-br ${PROJECT_GRADIENTS[index % PROJECT_GRADIENTS.length]}`} aria-hidden />
        )}
      </div>
      <div className="col-span-3 flex flex-col justify-between p-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
            {p.category}
            {p.concept && <span className="ml-2 text-cyan-600">· Concept</span>}
          </p>
          <h3 className="mt-2 text-lg font-bold text-slate-900 leading-snug group-hover:text-blue-600 transition">{p.title}</h3>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">{p.summary}</p>
        </div>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
          View Case Study <ArrowRight className="w-3.5 h-3.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export default async function HomePage() {
  const [settings, categories, projectRows, postRows, reviewRows] = await Promise.all([
    getSiteSettings(),
    getCategories(),
    prisma.project.findMany({ where: { featured: true }, orderBy: [{ order: "asc" }, { createdAt: "desc" }], take: 3 }),
    prisma.blogPost.findMany({ where: { published: true }, orderBy: { createdAt: "desc" }, take: 3 }),
    prisma.testimonial.findMany({ where: { published: true }, orderBy: [{ order: "asc" }, { createdAt: "desc" }], take: 12 }),
  ]);

  const projects = projectRows.map(toProject);
  const posts = postRows.map(toBlogPost);
  const reviews = reviewRows.map(toTestimonial);
  const explorer = toExplorerCategories(categories);
  const wa = whatsappLink(settings.whatsappNumber, "Hi MetaWebStudio, I'd like to discuss a project.");
  const [statA, , , statD] = settings.homeStats;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })),
        }}
      />

      {/* HERO — copy + animated photo collage */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
        <div className="absolute inset-0 bg-hero-grid" aria-hidden />
        <div className="absolute -top-32 right-[-8%] h-[520px] w-[520px] rounded-full bg-blue-200/50 blur-3xl animate-blob motion-loop" aria-hidden />
        <div className="absolute top-48 -left-40 h-[440px] w-[440px] rounded-full bg-violet-200/45 blur-3xl animate-blob motion-loop [animation-delay:-7s]" aria-hidden />
        <div className={`${container} relative pt-12 pb-20 lg:pt-20 lg:pb-28`}>
          <div className="grid lg:grid-cols-[1.05fr_1fr] gap-14 lg:gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white/80 backdrop-blur px-4 py-1.5 text-sm font-semibold text-slate-700 shadow-sm animate-fade-up">
                <span className="relative flex h-2.5 w-2.5" aria-hidden>
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping motion-loop" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                Design · Development · Apps · Marketing
              </span>
              <h1 className="mt-7 font-display text-[2.5rem] sm:text-[3.6rem] font-extrabold tracking-tight text-slate-900 leading-[1.05]">
                Website Design &amp;{" "}
                <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-blue-600 bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient-x motion-loop">
                  Digital Marketing Agency
                </span>{" "}
                in Noida
              </h1>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl animate-fade-up [animation-delay:120ms]">
                We design, build and market websites that load fast, rank on Google and turn visitors into enquiries. One team for design,
                development, apps and growth.
              </p>
              <div className="mt-9 flex flex-wrap gap-3.5 animate-fade-up [animation-delay:220ms]">
                <Link
                  href="/contact"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-7 py-3.5 font-bold text-white shadow-xl shadow-blue-600/30 transition hover:-translate-y-0.5 hover:shadow-blue-600/40"
                >
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-shine motion-loop" aria-hidden />
                  <span className="relative">Get a Free Quote</span>
                  <ArrowRight className="relative w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
                {wa && (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 font-bold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-[#25D366]" /> Chat on WhatsApp
                  </a>
                )}
              </div>
              <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-[15px] font-medium text-slate-700 animate-fade-up [animation-delay:320ms]">
                {["Fixed-price quotes", "Fast, SEO-ready builds", "Support after launch"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <CheckCircle2 className="w-[18px] h-[18px] text-emerald-500" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-start gap-2 text-sm text-slate-500 max-w-xl animate-fade-up [animation-delay:400ms]">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" aria-hidden />
                Based in Sector 63, Noida. Working with businesses across India, the USA, the UK and Europe.
              </p>
            </div>

            {/* Photo collage */}
            <div className="relative mx-auto w-full max-w-xl lg:max-w-none animate-rise">
              <div className="relative ml-auto w-[82%]">
                <div
                  className="absolute -inset-3 rounded-[2.4rem] bg-[conic-gradient(from_0deg,#2563eb,#7c3aed,#06b6d4,#2563eb)] opacity-60 blur-xl animate-spin-slow motion-loop"
                  aria-hidden
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl shadow-slate-900/20">
                  <Image
                    src="/images/projects/scalepulse-b2b-growth-engine.jpg"
                    alt="Our team planning a client project"
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(min-width: 1024px) 40vw, 80vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute bottom-10 left-0 aspect-[4/3] w-[46%] overflow-hidden rounded-3xl border-[6px] border-white shadow-2xl shadow-slate-900/25 animate-float-slow motion-loop">
                <Image src="/images/services/website-designing.jpg" alt="Website design work on screen at MetaWebStudio, Noida" fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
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
                <div className="absolute -bottom-4 right-6 rounded-2xl bg-slate-900 px-5 py-4 text-white shadow-xl shadow-slate-900/30 animate-float motion-loop [animation-delay:-3s]">
                  <span className="block font-display text-2xl font-extrabold leading-none">{statD.value}</span>
                  <span className="block text-xs text-slate-300 mt-1">{statD.label}</span>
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
                  <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* STATS BAND */}
      <section className="bg-slate-900" aria-label="Key numbers">
        <div className={`${container} grid grid-cols-2 lg:grid-cols-4`}>
          {settings.homeStats.map((st, i) => (
            <div
              key={st.label}
              className={`py-10 px-4 text-center ${i % 2 === 1 ? "border-l border-white/10" : ""} ${i >= 2 ? "border-t border-white/10 lg:border-t-0" : ""} ${
                i === 2 ? "lg:border-l lg:border-white/10" : ""
              }`}
            >
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-white">{st.value}</p>
              <p className="mt-2 text-sm text-slate-400">{st.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES — bento */}
      <section className="py-24">
        <div className={container}>
          <SectionHeading
            kicker="What We Do"
            title="Web, App and Marketing Services Under One Roof"
            desc="Most businesses juggle a designer, a developer and a marketer who never talk to each other. At MetaWebStudio one team handles all of it, so your website, your ads and your SEO work towards the same goal: more customers."
            action={
              <Link href="/services" className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 shrink-0">
                View All Services <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
            }
          />
          <ServicesBento categories={explorer} />
        </div>
      </section>

      {/* SEO INTRO — who we are, with links into every service area */}
      <section className="pb-24" aria-labelledby="partner-title">
        <div className={container}>
          <div className="grid lg:grid-cols-12 gap-10 rounded-3xl border border-slate-200 bg-slate-50 p-8 sm:p-12">
            <h2 id="partner-title" className="lg:col-span-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Your Web Design and Digital Marketing Partner in Noida
            </h2>
            <RichText text={HOME_PARTNER_COPY} className="lg:col-span-8 text-lg text-slate-600 leading-relaxed" />
          </div>
        </div>
      </section>

      {/* WORK — bento */}
      {projects.length > 0 && (
        <section className="py-24 bg-slate-50 border-y border-slate-200">
          <div className={container}>
            <SectionHeading
              kicker="Featured Work"
              title={
                <>
                  Built for Real Business Results,
                  <br className="hidden sm:block" /> Not Vanity Metrics
                </>
              }
              action={
                <Link href="/portfolio" className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 shrink-0">
                  View Full Portfolio <ArrowRight className="w-4 h-4" aria-hidden />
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
      <TestimonialsSection reviews={reviews} />

      {/* PROCESS — timeline */}
      <section className="py-24">
        <div className={container}>
          <SectionHeading center kicker="How We Work" title="A Simple 4-Step Process" desc="You always know what happens next, and what it costs." />
          <div className="relative">
          <div className="absolute left-7 top-7 bottom-7 w-px bg-gradient-to-b from-blue-600 via-violet-500 to-emerald-500 lg:left-[12.5%] lg:right-[12.5%] lg:top-7 lg:bottom-auto lg:h-px lg:w-auto lg:bg-gradient-to-r" aria-hidden />
          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-6">
            {PROCESS.map((p) => (
              <li key={p.step} className="relative flex gap-5 lg:flex-col lg:items-center lg:text-center">
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-900 font-display text-lg font-extrabold text-white shadow-lg shadow-slate-900/20 ring-8 ring-white">
                  {p.step}
                </span>
                <div className="lg:mt-6">
                  <h3 className="text-lg font-bold text-slate-900">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed lg:max-w-[16rem] lg:mx-auto">{p.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          </div>
        </div>
      </section>

      {/* WHY + INDUSTRIES */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className={container}>
          <SectionHeading center kicker={`Why ${settings.siteName}`} title="Why Businesses Choose Us" />
          <div className="flex flex-wrap justify-center gap-5 *:w-full sm:*:w-[calc(50%-0.625rem)] lg:*:w-[calc(33.333%-0.834rem)]">
            {WHY.map(({ title, desc, Icon }) => (
              <div key={title} className={`${card} p-7`}>
                <span className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-blue-600" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="relative mt-16 overflow-hidden rounded-[2rem] bg-slate-950 p-8 sm:p-12 text-white">
            <div className="absolute inset-0 bg-hero-grid opacity-[0.15] invert" aria-hidden />
            <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blue-600/30 blur-3xl animate-blob motion-loop" aria-hidden />
            <div className="absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-violet-600/25 blur-3xl animate-blob motion-loop [animation-delay:-8s]" aria-hidden />
            <div className="relative grid gap-10 lg:grid-cols-[0.8fr_1.6fr] lg:gap-14 items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
                  <Layers className="w-3.5 h-3.5" aria-hidden /> Industries
                </span>
                <h2 className="mt-5 font-display text-3xl sm:text-4xl font-extrabold leading-tight">
                  Built for the way <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">your industry</span> sells
                </h2>
                <p className="mt-4 text-slate-300 leading-relaxed">
                  Every industry wins customers differently. We plan the pages, features and campaigns around how your buyers actually decide.
                </p>
                <Link
                  href="/contact"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-900 transition hover:-translate-y-0.5 hover:bg-blue-50"
                >
                  Discuss Your Project <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </div>
              <ul className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-3.5" role="list">
                {INDUSTRIES.map(({ name, desc, Icon, tint }) => (
                  <li
                    key={name}
                    className="group relative rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.08]"
                  >
                    <span
                      className={`flex w-11 h-11 items-center justify-center rounded-xl bg-gradient-to-br ${tint} shadow-lg shadow-black/20 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}
                    >
                      <Icon className="w-5 h-5 text-white" aria-hidden />
                    </span>
                    <h3 className="mt-3.5 sm:mt-4 text-sm sm:text-[15px] font-bold leading-snug">{name}</h3>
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
              kicker="Latest Insights"
              title="Guides From Our Blog"
              action={
                <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 shrink-0">
                  Read All Articles <ArrowRight className="w-4 h-4" aria-hidden />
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
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading center kicker="FAQ" title="Frequently Asked Questions" desc="Straight answers on cost, timelines, SEO, editing and support." />
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      <CtaBanner
        title="Ready to Grow Your Business Online?"
        desc={`Tell us what you need and we will reply within 24 hours with a clear plan and quote. Call or WhatsApp ${settings.contactPhone}, or send us a message.`}
        cta="Start Your Project"
        whatsapp={wa}
      />
    </>
  );
}
