import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, Phone } from "lucide-react";
import { plainText } from "@/lib/seo";
import { seoMetadata } from "@/lib/seo-override";
import { BUSINESS_ID, getSiteSettings, SITE_URL, whatsappHref } from "@/lib/site";
import { getHomeContent } from "@/lib/cms/docs/home";
import { PRICING_PLANS } from "@/lib/content/pricing";
import { LIVE_PROJECTS } from "@/lib/content/live-projects";
import { NOIDA_FAQS, NOIDA_HERO, NOIDA_PATH, NOIDA_PROCESS, NOIDA_SEO, NOIDA_SERVICES } from "@/lib/content/noida-page";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import ContactLink from "@/app/components/ContactLink";
import CtaBanner from "@/app/components/CtaBanner";
import JsonLd from "@/app/components/JsonLd";
import WhatsAppIcon from "@/app/components/WhatsAppIcon";
import { FaqAccordion } from "@/app/components/HomeInteractive";
import LiveProjectCard from "@/app/(site)/portfolio/LiveProjectCard";
import { btnGhostDark, btnLight, btnSecondary, card, container, DarkBanner, eyebrow, h2, lead } from "@/app/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  return seoMetadata({ title: NOIDA_SEO.title, description: NOIDA_SEO.description, path: NOIDA_PATH });
}

/** Plans from the pricing data, without prices: amounts are shown only on /pricing. */
const WEBSITE_PLANS = PRICING_PLANS.find((c) => c.category === "Websites")?.plans ?? [];

export default async function NoidaPage() {
  const [settings, home] = await Promise.all([getSiteSettings(), getHomeContent()]);
  const tel = `tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`;
  const wa = whatsappHref(settings.whatsappNumber);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Website design and development in Noida",
            serviceType: "Website development",
            description: NOIDA_SEO.description,
            url: `${SITE_URL}${NOIDA_PATH}`,
            areaServed: { "@type": "City", name: "Noida" },
            provider: { "@id": BUSINESS_ID },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: NOIDA_FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: plainText(f.answer) } })),
          },
        ]}
      />

      {/* 1. Intro */}
      <DarkBanner>
        <div className={`${container} py-14 sm:py-20`}>
          <Breadcrumbs dark items={[{ name: "Home", href: "/" }, { name: "Website Development Company in Noida", href: NOIDA_PATH }]} />
          <div className="mt-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-semibold text-violet-200 backdrop-blur">
              {NOIDA_HERO.tag}
            </span>
            <h1 className="mt-6 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">{NOIDA_HERO.h1}</h1>
            {NOIDA_HERO.intro.map((para, i) => (
              <p key={i} className={`${i ? "mt-4" : "mt-6"} text-lg text-slate-300 leading-relaxed`}>
                {para}
              </p>
            ))}
            <div className="mt-8 flex flex-wrap gap-3.5">
              <ContactLink service={NOIDA_HERO.service} className={btnLight}>
                {NOIDA_HERO.cta} <ArrowRight className="w-4 h-4" aria-hidden />
              </ContactLink>
              <a href={tel} className={btnGhostDark}>
                <Phone className="w-4 h-4 text-violet-300" aria-hidden /> {settings.contactPhone}
              </a>
              {wa && (
                <a href={wa} target="_blank" rel="noopener" className={btnGhostDark}>
                  <WhatsAppIcon className="w-4 h-4 text-emerald-300" /> WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </DarkBanner>

      {/* 2. Services */}
      <section className="py-20" aria-labelledby="noida-services">
        <div className={container}>
          <div className="max-w-3xl">
            <p className={eyebrow}>Services</p>
            <h2 id="noida-services" className={`${h2} mt-3`}>
              Web development services for Noida businesses
            </h2>
            <p className={`mt-4 ${lead}`}>
              As a web development company in Noida, we handle design, development and launch in one place, so you do not have to coordinate several vendors.
            </p>
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {NOIDA_SERVICES.map((s) => (
              <li key={s.title} className={`${card} flex flex-col p-7`}>
                <h3 className="font-display text-lg font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-slate-600">{s.desc}</p>
                <Link href={s.href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-600 hover:text-violet-700">
                  Learn more <span className="sr-only">about {s.title.toLowerCase()}</span> <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Plans (prices only on /pricing) */}
      <section className="py-20 bg-slate-50 border-y border-slate-200" aria-labelledby="noida-plans">
        <div className={container}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p className={eyebrow}>Plans</p>
              <h2 id="noida-plans" className={`${h2} mt-3`}>
                Website plans with clear inclusions
              </h2>
              <p className={`mt-4 ${lead}`}>Every plan has a fixed price, listed on our pricing page. Here is what each one includes.</p>
            </div>
            <Link href="/pricing" className={`${btnSecondary} shrink-0`}>
              See prices <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WEBSITE_PLANS.map((plan) => (
              <li key={plan.tier} className={`${card} relative flex flex-col p-7 ${plan.popular ? "ring-2 ring-violet-500" : ""}`}>
                {plan.popular && (
                  <span className="absolute -top-3 left-7 rounded-full bg-violet-600 px-3 py-1 text-xs font-bold text-white">Most popular</span>
                )}
                <h3 className="font-display text-lg font-bold text-slate-900">{plan.tier}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{plan.desc}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {plan.features
                    .filter((f) => !f.startsWith("✗ "))
                    .map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden /> {f}
                      </li>
                    ))}
                </ul>
                <ContactLink service={plan.tier} className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white transition hover:bg-slate-800">
                  Get a Quote <ArrowRight className="h-4 w-4" aria-hidden />
                </ContactLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Process */}
      <section className="py-20" aria-labelledby="noida-process">
        <div className={container}>
          <div className="max-w-3xl">
            <p className={eyebrow}>Process</p>
            <h2 id="noida-process" className={`${h2} mt-3`}>
              How we build your website
            </h2>
            <p className={`mt-4 ${lead}`}>Five clear steps, each ending with an update and your approval.</p>
          </div>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {NOIDA_PROCESS.map((s, i) => (
              <li key={s.title} className={`${card} flex flex-col p-6`}>
                <span className="font-display text-sm font-extrabold text-violet-600">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{s.desc}</p>
                <p className="mt-4 border-t border-slate-100 pt-4 text-sm text-slate-700">
                  <strong className="font-semibold text-slate-900">You get:</strong> {s.gets}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Why choose us (claims already on the home page) */}
      <section className="py-20 bg-slate-50 border-y border-slate-200" aria-labelledby="noida-why">
        <div className={`${container} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <p className={eyebrow}>Why choose us</p>
            <h2 id="noida-why" className={`${h2} mt-3`}>
              Why Noida businesses choose Meta Web Studio
            </h2>
            <p className={`mt-4 ${lead}`}>As a website designing company in Noida, our team brings 6+ years of experience and 50+ client websites delivered.</p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {home.why.items.map((w) => (
              <li key={w.title} className={`${card} p-6`}>
                <CheckCircle2 className="h-6 w-6 text-emerald-600" aria-hidden />
                <h3 className="mt-3 font-display text-base font-bold text-slate-900">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{w.desc}</p>
              </li>
            ))}
            <li className={`${card} p-6`}>
              <CheckCircle2 className="h-6 w-6 text-emerald-600" aria-hidden />
              <h3 className="mt-3 font-display text-base font-bold text-slate-900">You own your website</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">The code, domain and data are yours, with no retainers required.</p>
            </li>
            <li className={`${card} p-6`}>
              <CheckCircle2 className="h-6 w-6 text-emerald-600" aria-hidden />
              <h3 className="mt-3 font-display text-base font-bold text-slate-900">A free website and SEO audit</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Already have a website? We review its speed and Google visibility and send clear next steps.</p>
            </li>
          </ul>
        </div>
      </section>

      {/* 6. Portfolio */}
      <section className="py-20" aria-labelledby="noida-work">
        <div className={container}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p className={eyebrow}>Our work</p>
              <h2 id="noida-work" className={`${h2} mt-3`}>
                Websites we have worked on
              </h2>
              <p className={`mt-4 ${lead}`}>Live websites we have worked on, each with our exact role.</p>
            </div>
            <Link href="/portfolio" className={`${btnSecondary} shrink-0`}>
              View portfolio <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {LIVE_PROJECTS.slice(0, 3).map((p) => (
              <LiveProjectCard key={p.url} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQs */}
      <section className="py-20 bg-slate-50 border-y border-slate-200" aria-labelledby="noida-faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className={eyebrow}>FAQs</p>
          <h2 id="noida-faq" className={`${h2} mt-3 mb-8`}>
            Questions about website development in Noida
          </h2>
          <FaqAccordion items={NOIDA_FAQS.map((f) => ({ q: f.question, a: f.answer }))} />
        </div>
      </section>

      {/* 8. Final call to action */}
      <CtaBanner
        title="Planning a new website in Noida?"
        desc={`Tell us what you need and we will reply with a clear plan and a fixed written quote. Call or WhatsApp ${settings.contactPhone}.`}
        cta={NOIDA_HERO.cta}
        service={NOIDA_HERO.service}
        whatsapp={wa}
      />
    </>
  );
}
