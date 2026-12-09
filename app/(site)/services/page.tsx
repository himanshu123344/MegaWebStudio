import type { Metadata } from "next";
import { getCategories, getSiteSettings, whatsappLink } from "@/lib/site";
import { toExplorerCategories } from "@/lib/service-meta";
import ServicesExplorer from "@/app/components/ServicesExplorer";
import CtaBanner from "@/app/components/CtaBanner";
import { container, PageHero } from "@/app/components/ui";

export const metadata: Metadata = {
  title: "Digital Agency Services",
  description:
    "Explore our web design, web development, mobile app, graphics & branding, and digital marketing services — all under one roof.",
  alternates: { canonical: "/services" },
};

export default async function AllServicesPage() {
  const [categories, settings] = await Promise.all([getCategories(), getSiteSettings()]);
  const explorer = toExplorerCategories(categories);
  const serviceCount = explorer.reduce((n, c) => n + c.services.length, 0);

  return (
    <>
      <PageHero
        kicker="Our Capabilities"
        title="Complete Digital Solutions Under One Roof"
        desc={`Choose from ${explorer.length} expert divisions and ${serviceCount} specialised services designed to grow your business online.`}
      />
      <section className="py-16">
        <div className={container}>
          <ServicesExplorer categories={explorer} />
        </div>
      </section>
      <CtaBanner whatsapp={whatsappLink(settings.whatsappNumber)} />
    </>
  );
}
