import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { plainText } from "@/lib/seo";
import { seoMetadata } from "@/lib/seo-override";
import { BUSINESS_ID, getSiteSettings, SITE_URL, whatsappHref } from "@/lib/site";
import { INDUSTRY_PAGES } from "@/lib/content/industries";
import { getIndustryContent } from "@/lib/cms/docs/services";
import { fillPrices, planPrices } from "@/lib/price-tokens";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import JsonLd from "@/app/components/JsonLd";
import { SERVICE_AREAS } from "@/lib/business-schema";
import CardImage from "@/app/components/CardImage";
import CtaBanner from "@/app/components/CtaBanner";
import ContentSections from "@/app/components/ContentSections";
import { FaqAccordion } from "@/app/components/HomeInteractive";
import { btnGhostDark, btnLight, card, container, DarkBanner, eyebrow, h2 } from "@/app/components/ui";

type Props = { params: Promise<{ slug: string }> };

const getPage = (slug: string) => INDUSTRY_PAGES.find((p) => p.slug === slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRY_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) return {};
  return seoMetadata({ title: page.seoTitle, description: page.seoDesc, path: `/industries/${slug}`, image: page.image });
}

/** Landing page for one industry. Same layout as a service page, with copy from lib/content/industries.ts. */
export default async function IndustryLandingPage({ params }: Props) {
  const { slug } = await params;
  const base = getPage(slug);
  if (!base) notFound();
  const [edited, settings, prices] = await Promise.all([getIndustryContent(slug), getSiteSettings(), planPrices()]);
  // Text edited in Admin → Content wins; SEO title and description stay with the SEO tab.
  // {price:Plan} tokens in the text become the current prices from the pricing page.
  const page = fillPrices(edited ? { ...base, ...edited } : base, prices);
  const path = `/industries/${slug}`;
  const contactHref = `/contact?service=${encodeURIComponent(page.title)}`;

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: page.title,
            description: page.seoDesc,
            url: `${SITE_URL}${path}`,
            areaServed: SERVICE_AREAS,
            provider: { "@id": BUSINESS_ID },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: plainText(f.answer) } })),
          },
        ]}
      />

      <DarkBanner>
        <div className={`${container} py-14 sm:py-16`}>
          <Breadcrumbs dark items={[{ name: "Home", href: "/" }, { name: page.title, href: path }]} />
          <div className="mt-10 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-semibold text-violet-200 backdrop-blur">
                {page.tag}
              </span>
              <h1 className="mt-6 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">{page.h1}</h1>
              {page.intro.split(/\n{2,}/).map((para, i) => (
                <p key={i} className={`${i ? "mt-4" : "mt-6"} text-lg text-slate-300 leading-relaxed`}>
                  {para}
                </p>
              ))}
              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link href={contactHref} className={btnLight}>
                  {page.cta} <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
                <a href={`tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`} className={btnGhostDark}>
                  <Phone className="w-4 h-4 text-violet-300" aria-hidden /> {settings.contactPhone}
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 bg-slate-800 shadow-2xl shadow-black/40">
                <CardImage src={page.image} alt={page.imageAlt} sizes="(min-width: 1024px) 40vw, 100vw" priority />
              </div>
            </div>
          </div>
        </div>
      </DarkBanner>

      <section className="py-20">
        <div className={`${container} grid lg:grid-cols-12 gap-12 items-start`}>
          <div className="lg:col-span-8 min-w-0">
            <ContentSections sections={page.sections} />
          </div>
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <div className={`${card} p-8`}>
              <h2 className="text-xl font-bold text-slate-900">Key Business Benefits</h2>
              <ul className="mt-5 space-y-4">
                {page.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className={eyebrow}>FAQs</p>
          <h2 className={`${h2} mt-3 mb-8`}>Frequently Asked Questions</h2>
          <FaqAccordion items={page.faqs.map((f) => ({ q: f.question, a: f.answer }))} />
        </div>
      </section>

      <CtaBanner
        title={page.ctaTitle || `Need ${page.title}? Let's talk.`}
        desc={(page.ctaDesc || "Tell us your goal and we will reply within 24 hours with a clear plan and a fixed quote. Call or WhatsApp {phone}.").replaceAll("{phone}", settings.contactPhone)}
        cta={page.cta}
        href={contactHref}
        whatsapp={whatsappHref(settings.whatsappNumber)}
      />
    </>
  );
}
