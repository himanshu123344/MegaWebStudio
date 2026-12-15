import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo-override";
import { plainText } from "@/lib/seo";
import { planPrice, PRICING_PLANS } from "@/lib/content/pricing";
import { hasAmount } from "@/lib/pricing";
import { BUSINESS_ID, getSiteSettings, SITE_URL, whatsappHref } from "@/lib/site";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import RichText from "@/app/components/RichText";
import JsonLd from "@/app/components/JsonLd";
import CtaBanner from "@/app/components/CtaBanner";
import { FaqAccordion } from "@/app/components/HomeInteractive";
import { PRICING_FAQS } from "@/app/components/home-data";
import { container, PageHero } from "@/app/components/ui";
import PricingTable, { type PricingGroup } from "./PricingTable";

export async function generateMetadata(): Promise<Metadata> {
  return seoMetadata({
    title: "Website Design Price in India | Meta Web Studio",
    description:
      `Website design price in India: 5-page sites from ${planPrice("Starter")}, business websites from ${planPrice("Business Website")}, online stores from ${planPrice("eCommerce Website")}. Fixed written quotes.`,
    path: "/pricing",
  });
}

const GUIDES =
  "Planning your budget? Read our guides to [website development cost in India](/blog/website-development-cost-india) and [eCommerce website development cost in India](/blog/ecommerce-website-development-cost-india). To see what each service covers, visit [website designing](/services/website-designing), [WordPress development](/services/website-development/wordpress-website-development) and [SEO services](/services/digital-marketing/search-engine-optimization).";

export default async function PricingPage() {
  const settings = await getSiteSettings();
  const groups: PricingGroup[] = PRICING_PLANS.map(({ category, plans }) => ({
    category,
    plans: plans.map((p) => ({ ...p, id: p.tier, popular: Boolean(p.popular) })),
  }));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: PRICING_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })),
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
        kicker="Pricing"
        title="Website Design Price in India, Clear and Upfront"
        desc={`Our website design price in India starts from ${planPrice("Starter")} for a 5-page site, ${planPrice("Business Website")} for a business website and ${planPrice("eCommerce Website")} for an online store. You will also find prices for apps, branding, SEO and ads. These are starting prices, and you always get a fixed written quote before work begins.`}
      />
      <section className="py-16">
        <div className={container}>
          {groups.length ? (
            <PricingTable groups={groups} offer={settings.offer} />
          ) : (
            <p className="text-center text-slate-500">Pricing is available on request. Please contact us.</p>
          )}
          <p className="text-center text-sm text-slate-500 mt-12">
            Prices exclude third-party costs such as domain, hosting, paid plugins and ad spend.
          </p>
          <RichText text={GUIDES} className="mx-auto mt-6 max-w-3xl text-center text-slate-600 leading-relaxed" />
        </div>
      </section>
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-slate-900 mb-10">Questions About Pricing</h2>
          <FaqAccordion items={PRICING_FAQS} />
        </div>
      </section>
      <CtaBanner
        title="Want an exact price?"
        desc="Tell us what you need and get a written quote and timeline within 24 hours."
        cta="Get My Custom Quote"
        whatsapp={whatsappHref(settings.whatsappNumber)}
      />
    </>
  );
}
