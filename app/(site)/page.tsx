import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Check,
  GraduationCap,
  Headphones,
  HeartPulse,
  Landmark,
  Layers,
  Phone,
  Plane,
  Quote,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Zap,
  Globe,
} from "lucide-react";
import { FaqAccordion } from "@/app/components/HomeInteractive";
import ServicesBento from "@/app/components/ServicesBento";
import BlogCard from "@/app/components/BlogCard";
import CardImage from "@/app/components/CardImage";
import CtaBanner from "@/app/components/CtaBanner";
import JsonLd from "@/app/components/JsonLd";
import { HOME_FAQS, TESTIMONIALS } from "@/app/components/home-data";
import { btnPrimary, btnSecondary, card, container, gradientText, SectionHeading } from "@/app/components/ui";
import { prisma } from "@/lib/prisma";
import { getCategories, getSiteSettings, whatsappLink } from "@/lib/site";
import { PROJECT_GRADIENTS, toProject, type Project } from "@/lib/projects";
import { toBlogPost } from "@/lib/blog";
import { toExplorerCategories } from "@/lib/service-meta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const PROCESS = [
  { step: "01", title: "Discover & Audit", desc: "We study your business, audience, competitors and analytics to set clear, measurable goals." },
  { step: "02", title: "Plan & Design", desc: "Sitemap, wireframes, UI design and tech-stack decisions — approved by you before any code is written." },
  { step: "03", title: "Build & Launch", desc: "Fast, secure, SEO-ready development with weekly previews, full QA and a smooth launch." },
  { step: "04", title: "Grow & Scale", desc: "SEO, Google Ads, Meta Ads and conversion improvements with transparent monthly reports." },
];

const WHY = [
  { title: "Customised Solutions", desc: "Every website, app and campaign is built around your business model — no generic templates.", Icon: Layers },
  { title: "Modern Technology", desc: "Next.js, React, Laravel, WordPress, Kotlin, Swift and AI-ready stacks that scale with you.", Icon: Zap },
  { title: "Mobile-First Design", desc: "A flawless experience on phones, tablets, laptops and large desktop screens.", Icon: Globe },
  { title: "SEO & AI-Search Ready", desc: "Clean semantic code, schema markup and GEO so you rank on Google and AI assistants.", Icon: Sparkles },
  { title: "Speed & Security", desc: "Sub-second page loads, strong Core Web Vitals, SSL and security best practices.", Icon: ShieldCheck },
  { title: "Dedicated Support", desc: "A single point of contact, clear milestones and reliable post-launch support.", Icon: Headphones },
];

const INDUSTRIES = [
  { name: "Healthcare", Icon: HeartPulse },
  { name: "Education", Icon: GraduationCap },
  { name: "Real Estate", Icon: Building2 },
  { name: "Ecommerce", Icon: ShoppingBag },
  { name: "Finance", Icon: Landmark },
  { name: "Travel", Icon: Plane },
  { name: "Corporate", Icon: Briefcase },
  { name: "Startups", Icon: Rocket },
];

/** Large featured case study card (image with text overlay). */
function FeaturedProjectLarge({ p }: { p: Project }) {
  return (
    <Link
      href={`/portfolio/${p.slug}`}
      className="group relative flex min-h-[460px] flex-col justify-end overflow-hidden rounded-3xl bg-slate-900 p-8 text-white shadow-xl shadow-slate-900/10 lg:row-span-2"
    >
      {p.imageUrl ? (
        <CardImage src={p.imageUrl} alt="" sizes="(min-width: 1024px) 58vw, 100vw" className="transition duration-700 group-hover:scale-105" />
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-br ${PROJECT_GRADIENTS[0]}`} aria-hidden />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" aria-hidden />
      <div className="relative">
        <span className="inline-block rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-bold">{p.category}</span>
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
          <CardImage src={p.imageUrl} alt="" sizes="(min-width: 1024px) 17vw, 40vw" className="transition duration-700 group-hover:scale-105" />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-br ${PROJECT_GRADIENTS[index % PROJECT_GRADIENTS.length]}`} aria-hidden />
        )}
      </div>
      <div className="col-span-3 flex flex-col justify-between p-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600">{p.category}</p>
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
  const [settings, categories, projectRows, postRows] = await Promise.all([
    getSiteSettings(),
    getCategories(),
    prisma.project.findMany({ where: { featured: true }, orderBy: [{ order: "asc" }, { createdAt: "desc" }], take: 3 }),
    prisma.blogPost.findMany({ where: { published: true }, orderBy: { createdAt: "desc" }, take: 3 }),
  ]);

  const projects = projectRows.map(toProject);
  const posts = postRows.map(toBlogPost);
  const explorer = toExplorerCategories(categories);
  const serviceCount = explorer.reduce((n, c) => n + c.services.length, 0);
  const wa = whatsappLink(settings.whatsappNumber, "Hi MegaWebStudio, I'd like to discuss a project.");
  const [statA, , , statD] = settings.homeStats;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />

      {/* HERO — copy + photo collage */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-blue-100/70 blur-3xl" aria-hidden />
        <div className="absolute top-40 -left-40 h-[420px] w-[420px] rounded-full bg-violet-100/60 blur-3xl" aria-hidden />
        <div className={`${container} relative pt-14 pb-20 lg:pt-20 lg:pb-28`}>
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-10 items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-700">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" aria-hidden /> Full-Service Digital Growth Agency
              </span>
              <h1 className="mt-7 font-display text-[2.6rem] sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.05]">
                Your Vision. Our Creativity. <span className={gradientText}>Powerful Digital Results.</span>
              </h1>
              <p className="mt-7 text-lg text-slate-600 leading-relaxed max-w-xl">
                {settings.siteName} brings together <strong className="font-semibold text-slate-900">website design</strong>,{" "}
                <strong className="font-semibold text-slate-900">web &amp; app development</strong>,{" "}
                <strong className="font-semibold text-slate-900">branding</strong> and{" "}
                <strong className="font-semibold text-slate-900">digital marketing</strong> — one team accountable for your growth.
              </p>
              <div className="mt-9 flex flex-wrap gap-3.5">
                <Link href="/contact" className={btnPrimary}>
                  Get Free Consultation <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
                <a href={`tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`} className={btnSecondary}>
                  <Phone className="w-4 h-4 text-blue-600" aria-hidden /> {settings.contactPhone}
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[15px] text-slate-700">
                {[`${serviceCount} specialised services`, "INR & USD pricing", "Reply within 24 hours"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Photo collage */}
            <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
              <div className="relative ml-auto aspect-[4/5] w-[82%] overflow-hidden rounded-[2rem] shadow-2xl shadow-slate-900/20">
                <Image
                  src="/images/projects/scalepulse-b2b-growth-engine.jpg"
                  alt="Our team planning a client project"
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 80vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-10 left-0 aspect-[4/3] w-[46%] overflow-hidden rounded-3xl border-[6px] border-white shadow-2xl shadow-slate-900/20">
                <Image src="/images/services/website-designing.jpg" alt="Website design work on screen" fill priority sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
              </div>
              {statA && (
                <div className="absolute top-8 left-[6%] flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-slate-900/10">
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
                <div className="absolute -bottom-4 right-6 rounded-2xl bg-slate-900 px-5 py-4 text-white shadow-xl shadow-slate-900/30">
                  <span className="block font-display text-2xl font-extrabold leading-none">{statD.value}</span>
                  <span className="block text-xs text-slate-300 mt-1">{statD.label}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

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
            title={`${explorer.length} Expert Divisions. ${serviceCount} Specialised Services.`}
            desc="Everything you need to launch, run and grow your business online — under one roof."
            action={
              <Link href="/services" className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 shrink-0">
                View All Services <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
            }
          />
          <ServicesBento categories={explorer} />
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

      {/* PROCESS — timeline */}
      <section className="py-24">
        <div className={container}>
          <SectionHeading center kicker="How We Work" title="From First Call to Measurable Growth" desc="A simple, transparent four-step process — you always know what happens next." />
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
          <SectionHeading center kicker={`The ${settings.siteName} Advantage`} title="Why Growing Brands Choose Us" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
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

          <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-8 sm:p-10">
            <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-slate-500">Industries We Serve</p>
            <ul className="mt-6 flex flex-wrap justify-center gap-3">
              {INDUSTRIES.map(({ name, Icon }) => (
                <li key={name} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700">
                  <Icon className="w-4 h-4 text-blue-600" aria-hidden /> {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24">
        <div className={container}>
          <SectionHeading center kicker="Client Stories" title="Trusted by Growth-Focused Leaders" />
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <figure key={t.author} className={`${card} p-7 flex flex-col`}>
                <Quote className="w-8 h-8 text-blue-200" aria-hidden />
                <blockquote className="mt-4 flex-1 text-slate-700 leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 pt-5 border-t border-slate-100">
                  <p className="font-bold text-slate-900">{t.author}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                  <span className="mt-3 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">{t.tag}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG */}
      {posts.length > 0 && (
        <section className="py-24 bg-slate-50 border-y border-slate-200">
          <div className={container}>
            <SectionHeading
              kicker="Growth Playbooks"
              title="Latest Insights & Guides"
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
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading center kicker="Clarity Before Commitment" title="Frequently Asked Questions" desc="Straight answers on timelines, pricing, SEO, ownership and support." />
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      <CtaBanner whatsapp={wa} />
    </>
  );
}
