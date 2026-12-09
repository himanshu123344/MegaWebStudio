import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Eye, ShieldCheck, Target } from "lucide-react";
import { getCategories, getSiteSettings, whatsappLink } from "@/lib/site";
import CtaBanner from "@/app/components/CtaBanner";
import { btnPrimary, card, container, eyebrow, h2 } from "@/app/components/ui";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about MegaWebStudio's mission, vision, full-stack engineering expertise, and growth-focused digital approach.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  { title: "Our Mission", desc: "To give every business access to modern, measurable digital solutions that generate leads, sales and brand authority.", Icon: Target, color: "text-blue-600 bg-blue-50" },
  { title: "Our Vision", desc: "To be the most trusted technology and digital growth partner for ambitious brands in India and worldwide.", Icon: Eye, color: "text-violet-600 bg-violet-50" },
  { title: "Our Values", desc: "Transparent communication, clean maintainable code, deadline accountability and data-backed marketing decisions.", Icon: ShieldCheck, color: "text-emerald-600 bg-emerald-50" },
];

export default async function AboutPage() {
  const [settings, categories] = await Promise.all([getSiteSettings(), getCategories()]);

  return (
    <>
      <section className="bg-slate-50 border-b border-slate-200">
        <div className={`${container} py-16 sm:py-20 grid lg:grid-cols-2 gap-12 items-center`}>
          <div>
            <p className={eyebrow}>About {settings.siteName}</p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Building Digital Experiences That Drive Real Business Growth.
            </h1>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              {settings.siteName} is a full-service digital design, engineering and growth-marketing agency. We partner with startups,
              SMEs and enterprises to turn ambitious ideas into high-performing websites, scalable web &amp; mobile apps and
              ROI-driven marketing engines.
            </p>
            <Link href="/contact" className={`${btnPrimary} mt-8`}>
              Schedule a Free Consultation <ArrowRight className="w-4 h-4" aria-hidden />
            </Link>
          </div>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-slate-200 shadow-2xl shadow-slate-900/10">
            <Image src="/images/about/team.jpg" alt={`${settings.siteName} team at work`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" priority />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className={container}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {settings.homeStats.map((s) => (
              <div key={s.label} className={`${card} p-6`}>
                <p className="font-display text-4xl font-extrabold text-slate-900">{s.value}</p>
                <p className="mt-1.5 text-sm text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {VALUES.map(({ title, desc, Icon, color }) => (
              <div key={title} className={`${card} p-8`}>
                <span className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
                  <Icon className="w-6 h-6" aria-hidden />
                </span>
                <h2 className="mt-5 text-xl font-bold text-slate-900">{title}</h2>
                <p className="mt-2.5 text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className={container}>
          <p className={eyebrow}>What We Do</p>
          <h2 className={`${h2} mt-3 mb-10`}>Expertise Across the Full Digital Journey</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {categories.map((c) => (
              <Link key={c.id} href={`/services/${c.slug}`} className={`${card} p-6 hover:border-blue-300 hover:shadow-md transition`}>
                <h3 className="font-bold text-slate-900">{c.title}</h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-3">{c.shortDesc}</p>
                <p className="mt-4 text-sm font-semibold text-blue-600">{c.services.length} services →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner whatsapp={whatsappLink(settings.whatsappNumber)} />
    </>
  );
}
