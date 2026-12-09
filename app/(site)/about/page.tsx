import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Handshake, MapPin, Wrench } from "lucide-react";
import { getCategories, getSiteSettings, whatsappLink } from "@/lib/site";
import CtaBanner from "@/app/components/CtaBanner";
import { btnPrimary, card, container, eyebrow, h2 } from "@/app/components/ui";

export const metadata: Metadata = {
  title: { absolute: "About MetaWebStudio | Web & Digital Marketing Team in Noida" },
  description:
    "Meet MetaWebStudio, a Noida team of designers, developers and marketers helping businesses in India and abroad grow online with honest, result-focused work.",
  alternates: { canonical: "/about" },
};

const BELIEFS = [
  "A website is a sales tool, not a brochure.",
  "Speed, clarity and trust decide whether a visitor becomes a customer.",
  "Honest timelines and honest advice build longer client relationships than big promises.",
];

export default async function AboutPage() {
  const [settings, categories] = await Promise.all([getSiteSettings(), getCategories()]);

  return (
    <>
      <section className="bg-slate-50 border-b border-slate-200">
        <div className={`${container} py-16 sm:py-20 grid lg:grid-cols-2 gap-12 items-center`}>
          <div>
            <p className={eyebrow}>Our Story</p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              About {settings.siteName}
            </h1>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              {settings.siteName} started with a simple frustration: too many businesses pay for a good-looking website that nobody finds. We set
              up in Noida to fix that by putting design, development and marketing in one team, so every page we build is made to be found and
              to convert.
            </p>
            <Link href="/contact" className={`${btnPrimary} mt-8`}>
              Book a Free 20-Minute Call <ArrowRight className="w-4 h-4" aria-hidden />
            </Link>
          </div>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-slate-200 shadow-2xl shadow-slate-900/10">
            <Image src="/images/about/team.jpg" alt={`${settings.siteName} team at work`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" priority />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className={container}>
          <div className="grid md:grid-cols-3 gap-6">
            <div className={`${card} p-8`}>
              <span className="w-12 h-12 rounded-xl flex items-center justify-center text-blue-600 bg-blue-50">
                <CheckCircle2 className="w-6 h-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-xl font-bold text-slate-900">What we believe</h2>
              <ul className="mt-4 space-y-3 text-slate-600 leading-relaxed">
                {BELIEFS.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${card} p-8`}>
              <span className="w-12 h-12 rounded-xl flex items-center justify-center text-violet-600 bg-violet-50">
                <Handshake className="w-6 h-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-xl font-bold text-slate-900">How we work</h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Small senior team, direct communication on WhatsApp and email, fixed scope and fixed quote before work begins, and a written
                handover so you always own your website, domain and data.
              </p>
            </div>
            <div className={`${card} p-8`}>
              <span className="w-12 h-12 rounded-xl flex items-center justify-center text-emerald-600 bg-emerald-50">
                <Wrench className="w-6 h-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-xl font-bold text-slate-900">Our strengths</h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                WordPress and custom development, Next.js and React web apps, eCommerce, mobile apps, SEO and paid advertising.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-8">
            <span className="w-12 h-12 shrink-0 rounded-xl flex items-center justify-center text-amber-600 bg-white border border-slate-200">
              <MapPin className="w-6 h-6" aria-hidden />
            </span>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Where we are</h2>
              <p className="mt-1.5 text-slate-600 leading-relaxed">
                Sector 63, Noida, Uttar Pradesh. We serve clients across India and work remotely with businesses in the USA, UK and Europe.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className={container}>
          <p className={eyebrow}>What We Do</p>
          <h2 className={`${h2} mt-3 mb-10`}>Design, Development and Marketing in One Team</h2>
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

      <CtaBanner
        title="Want to know if we are the right fit?"
        desc="Book a free 20-minute call. We will listen to your goals and tell you honestly what we would do, and what it would cost."
        cta="Book a Free Call"
        whatsapp={whatsappLink(settings.whatsappNumber)}
      />
    </>
  );
}
