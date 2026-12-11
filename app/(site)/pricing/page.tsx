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
  title: "Website Design & SEO Pricing in India | Meta Web Studio",
  description:
    "Clear starting prices for website design, eCommerce, mobile apps, SEO and ads in INR and USD. Fixed quotes, no hidden charges. Get your custom quote.",
  path: "/pricing",
});

const PRICING_FAQS = [
  { q: "Do you take advance payment?", a: "Yes, usually 40 to 50 percent upfront, with the balance split across agreed milestones." },
  { q: "Can I pay in USD?", a: "Yes. Clients outside India can pay in USD by bank transfer or PayPal." },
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
        title="Clear, Upfront Pricing for Websites, Apps and Marketing"
        desc="Every project has its own scope, so the final figure depends on what you need. These starting prices give you a fair idea, and you always get a fixed written quote before work begins."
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
          <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-slate-900 mb-10">Questions About Pricing</h2>
          <FaqAccordion items={PRICING_FAQS} />
        </div>
      </section>
      <CtaBanner
        title="Want an exact price?"
        desc="Tell us what you need and get a written quote and timeline within 24 hours."
        cta="Get My Custom Quote"
        whatsapp={whatsappLink(settings.whatsappNumber)}
      />
    </>
  );
}
