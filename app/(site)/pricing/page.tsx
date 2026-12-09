import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { parseJson } from "@/lib/json";
import { getSiteSettings, SITE_URL, whatsappLink } from "@/lib/site";
import JsonLd from "@/app/components/JsonLd";
import CtaBanner from "@/app/components/CtaBanner";
import { container, PageHero } from "@/app/components/ui";
import PricingTable, { type PricingGroup } from "./PricingTable";

export const metadata: Metadata = {
  title: "Pricing — Website, App & Marketing Packages",
  description:
    "Transparent INR and USD pricing for website design, web development, ecommerce, mobile apps and digital marketing packages.",
  alternates: { canonical: "/pricing" },
};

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
          "@type": "OfferCatalog",
          name: `${settings.siteName} Service Packages`,
          url: `${SITE_URL}/pricing`,
          itemListElement: groups.map((g) => ({
            "@type": "OfferCatalog",
            name: g.category,
            itemListElement: g.plans.map((p) => ({
              "@type": "Offer",
              name: `${g.category} — ${p.tier}`,
              description: p.desc,
              priceCurrency: "INR",
              price: p.inr.replace(/[^\d]/g, ""),
              seller: { "@id": `${SITE_URL}/#organization` },
            })),
          })),
        }}
      />
      <PageHero
        kicker="Transparent Packages"
        title="Simple, Honest Project Pricing"
        desc="Switch between INR (₹) and USD ($), compare packages, or ask for a custom quote for larger projects."
      />
      <section className="py-16">
        <div className={container}>
          {groups.length ? (
            <PricingTable groups={groups} />
          ) : (
            <p className="text-center text-slate-500">Pricing is available on request — please contact us.</p>
          )}
          <p className="text-center text-sm text-slate-500 mt-12">
            Prices exclude applicable taxes (GST). Final quotes depend on scope and are confirmed in writing before work begins.
          </p>
        </div>
      </section>
      <CtaBanner title="Need a custom quote?" whatsapp={whatsappLink(settings.whatsappNumber)} />
    </>
  );
}
