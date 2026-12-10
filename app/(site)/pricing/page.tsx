import type { Metadata } from "next";
import { pageMetadata, plainText } from "@/lib/seo";
import { prisma } from "@/lib/prisma";
import { parseJson } from "@/lib/json";
import { getSiteSettings, SITE_URL, whatsappLink } from "@/lib/site";
import JsonLd from "@/app/components/JsonLd";
import CtaBanner from "@/app/components/CtaBanner";
import { FaqAccordion } from "@/app/components/HomeInteractive";
import { container, PageHero } from "@/app/components/ui";
import PricingTable, { type PricingGroup } from "./PricingTable";

export const metadata: Metadata = pageMetadata({
  title: "Website Design & SEO Pricing in India | MetaWebStudio",
  description:
    "Clear starting prices for website design, eCommerce, mobile apps, SEO and ads in INR and USD. Fixed quotes, no hidden charges. Get your custom quote.",
  path: "/pricing",
});

const PRICING_FAQS = [
  { q: "Do you take advance payment?", a: "Yes, typically 40 to 50 percent to start and the rest in milestones." },
  { q: "Can I pay in USD?", a: "Yes, international clients can pay in USD via bank transfer or PayPal." },
  {
    q: "Is there a refund?",
    a: "Work already completed is not refundable, but we agree on clear milestones so you only pay as the project moves forward.",
  },
];

export default async function PricingPage() {
  const [plans, settings] = await Promise.all([
    prisma.pricingPlan.findMany({ orderBy: [{ order: "asc" }, { id: "asc" }] }),
    getSiteSettings(),
  ]);

  const groups: PricingGroup[] = [];
  for (const p of plans) {
    let g = groups.find((x) => x.category === p.category);
    if (!g) groups.push((g = { category: p.category, plans: [] }));
    g.plans.push({
      id: p.id,
      tier: p.tier,
      inr: p.priceINR,
      usd: p.priceUSD,
      desc: p.description,
      features: parseJson<string[]>(p.features, []),
      popular: p.isPopular,
    });
  }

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
              priceCurrency: "INR",
              price: p.inr.replace(/[^\d]/g, ""),
              seller: { "@id": `${SITE_URL}/#organization` },
            })),
          })),
        }}
      />
      <PageHero
        kicker="Pricing"
        title="Transparent Pricing for Websites, Apps and Marketing"
        desc="Every project is different, so final pricing depends on scope. These starting prices show what to expect. You always get a fixed written quote before we begin."
      />
      <section className="py-16">
        <div className={container}>
          {groups.length ? (
            <PricingTable groups={groups} />
          ) : (
            <p className="text-center text-slate-500">Pricing is available on request. Please contact us.</p>
          )}
          <p className="text-center text-sm text-slate-500 mt-12">
            Prices exclude GST and third-party costs such as domain, hosting, paid plugins and ad spend.
          </p>
        </div>
      </section>
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-slate-900 mb-10">Pricing Questions</h2>
          <FaqAccordion items={PRICING_FAQS} />
        </div>
      </section>
      <CtaBanner
        title="Need a quote for your project?"
        desc="Share what you need and we will send a fixed written quote and timeline within 24 hours."
        cta="Get My Custom Quote"
        whatsapp={whatsappLink(settings.whatsappNumber)}
      />
    </>
  );
}
