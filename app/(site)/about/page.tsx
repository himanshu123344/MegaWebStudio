import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Handshake, MapPin, Wrench } from "lucide-react";
import { getCategories, getSiteSettings, whatsappLink } from "@/lib/site";
import CtaBanner from "@/app/components/CtaBanner";
import { btnLight, card, container, DarkBanner, eyebrow, eyebrowDark, h2 } from "@/app/components/ui";

export const metadata: Metadata = pageMetadata({
  title: "About MetaWebStudio | Web & Digital Marketing Team in Noida",
  description:
    "Meet MetaWebStudio, a Noida team of designers, developers and marketers helping businesses in India and abroad grow online with honest, result-focused work.",
  path: "/about",
});

const BELIEFS = [
  "Your website should earn its keep, not just look nice.",
  "Fast pages, plain language and visible proof turn visitors into buyers.",
  "Straight answers about time and cost beat big promises every time.",
];

export default async function AboutPage() {
  const [settings, categories] = await Promise.all([getSiteSettings(), getCategories()]);

  return (
    <>
      <DarkBanner>
        <div className={`${container} py-16 sm:py-20 grid lg:grid-cols-2 gap-12 items-center`}>
          <div>
            <p className={eyebrowDark}>Who We Are</p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
              About {settings.siteName}
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed">
              {settings.siteName} began with a problem we kept running into: businesses paying for attractive websites that no customer ever
              found. So we built a Noida studio where designers, developers and marketers sit together, and every page is planned to rank and to
              sell from the first day.
            </p>
            <Link href="/contact" className={`${btnLight} mt-8`}>
              Schedule a Free Intro Call <ArrowRight className="w-4 h-4" aria-hidden />
            </Link>
          </div>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/40">
            <Image src="/images/about/team.jpg" alt={`The ${settings.siteName} studio in Noida`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" preload />
          </div>
        </div>
      </DarkBanner>

      <section className="py-20">
        <div className={container}>
          <div className="grid md:grid-cols-3 gap-6">
            <div className={`${card} p-8`}>
              <span className="w-12 h-12 rounded-xl flex items-center justify-center text-violet-600 bg-violet-50">
                <CheckCircle2 className="w-6 h-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-xl font-bold text-slate-900">What we stand for</h2>
              <ul className="mt-4 space-y-3 text-slate-600 leading-relaxed">
                {BELIEFS.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-600" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${card} p-8`}>
              <span className="w-12 h-12 rounded-xl flex items-center justify-center text-violet-600 bg-violet-50">
                <Handshake className="w-6 h-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-xl font-bold text-slate-900">Working with us</h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                A compact, senior team you can reach directly on WhatsApp and email. Scope and price are fixed in writing before we start, and
                at handover you get full ownership of your website, domain and data.
              </p>
            </div>
            <div className={`${card} p-8`}>
              <span className="w-12 h-12 rounded-xl flex items-center justify-center text-emerald-600 bg-emerald-50">
                <Wrench className="w-6 h-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-xl font-bold text-slate-900">What we are good at</h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                WordPress and custom PHP builds, Next.js and React web apps, online stores, Android and iOS apps, SEO, and paid ads on Google and
                Meta.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-8">
            <span className="w-12 h-12 shrink-0 rounded-xl flex items-center justify-center text-amber-600 bg-white border border-slate-200">
              <MapPin className="w-6 h-6" aria-hidden />
            </span>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Where to find us</h2>
              <p className="mt-1.5 text-slate-600 leading-relaxed">
                Sector 63, Noida, Uttar Pradesh. We work with clients all over India, and remotely with companies in the USA, UK and Europe.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-aurora-soft">
        <div className={container}>
          <p className={eyebrow}>Our Services</p>
          <h2 className={`${h2} mt-3 mb-10`}>One Studio for Design, Code and Marketing</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {categories.map((c) => (
              <Link key={c.id} href={`/services/${c.slug}`} className={`${card} p-6 hover:border-violet-300 hover:shadow-md transition`}>
                <h3 className="font-bold text-slate-900">{c.title}</h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-3">{c.shortDesc}</p>
                <p className="mt-4 text-sm font-semibold text-violet-600">Explore {c.services.length} services →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Wondering if we are a good match?"
        desc="Grab a free 20-minute call. We will hear your goals, share what we would do and give you an honest idea of the cost."
        cta="Schedule a Call"
        whatsapp={whatsappLink(settings.whatsappNumber)}
      />
    </>
  );
}
