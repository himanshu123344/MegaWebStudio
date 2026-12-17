import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo-override";
import { plainText } from "@/lib/seo";
import { planPrice } from "@/lib/content/pricing";
import { getPricingContent } from "@/lib/cms/docs/pages";
import { hasAmount } from "@/lib/pricing";
import { BUSINESS_ID, getSiteSettings, SITE_URL, whatsappHref } from "@/lib/site";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import RichText from "@/app/components/RichText";
import JsonLd from "@/app/components/JsonLd";
import CtaBanner from "@/app/components/CtaBanner";
import { FaqAccordion } from "@/app/components/HomeInteractive";
import { container, PageHero } from "@/app/components/ui";
import PricingTable, { type PricingGroup } from "./PricingTable";

export async function generateMetadata(): Promise<Metadata> {
  // Prices come from Admin → Content → Pricing, falling back to the default list.
  const c = await getPricingContent();
  const price = (tier: string) => c.groups.flatMap((g) => g.plans).find((p) => p.tier === tier)?.inr || planPrice(tier);
  return seoMetadata({
    title: "Website Design Price in India | Meta Web Studio",
    description: `Website design price in India: 5-page sites from ${price("Starter")}, business websites from ${price("Business Website")}, online stores from ${price("eCommerce Website")}. Fixed written quotes.`,
    path: "/pricing",
  });
}

export default async function PricingPage() {
  const [c, settings] = await Promise.all([getPricingContent(), getSiteSettings()]);
  const groups: PricingGroup[] = c.groups
    .filter((g) => g.category && g.plans.length)
    .map(({ category, plans }) => ({
      category,
      plans: plans.filter((p) => p.tier).map((p, i) => ({ ...p, features: p.features.filter(Boolean), id: `${p.tier}-${i}` })),
    }));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: `${settings.siteName} Service Packages`,
          url: `${SITE_URL}/pricing`,
          itemListElement: groups.map((g) => ({
            "@type": "OfferCatalog",
            name: g.category,
            itemListElement: g.plans.map((p) => ({
              "@type": "Offer",
              name: p.tier,
              description: p.desc,
              // Plans quoted per project have no price to publish.
              ...(hasAmount(p.inr) ? { priceCurrency: "INR", price: p.inr.replace(/[^\d]/g, "") } : {}),
              seller: { "@id": BUSINESS_ID },
            })),
          })),
        }}
      />
      <PageHero
        breadcrumb={<Breadcrumbs dark items={[{ name: "Home", href: "/" }, { name: "Pricing", href: "/pricing" }]} />}
        kicker={c.hero.kicker}
        title={c.hero.title}
        desc={c.hero.intro}
      />
      <section className="py-16">
        <div className={container}>
          {groups.length ? (
            <PricingTable groups={groups} offer={settings.offer} />
          ) : (
            <p className="text-center text-slate-500">Pricing is available on request. Please contact us.</p>
          )}
          {c.note && <p className="text-center text-sm text-slate-500 mt-12">{c.note}</p>}
          <RichText text={c.guides} className="mx-auto mt-6 max-w-3xl text-center text-slate-600 leading-relaxed" />
        </div>
      </section>
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-slate-900 mb-10">{c.faqTitle}</h2>
          <FaqAccordion items={c.faqs} />
        </div>
      </section>
      <CtaBanner
        title={c.cta.title}
        desc={c.cta.desc}
        cta={c.cta.button}
        whatsapp={whatsappHref(settings.whatsappNumber)}
      />
    </>
  );
}
