import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getCategories, getSiteSettings, whatsappLink } from "@/lib/site";
import { toExplorerCategories } from "@/lib/service-meta";
import ServicesExplorer from "@/app/components/ServicesExplorer";
import CtaBanner from "@/app/components/CtaBanner";
import { container, PageHero } from "@/app/components/ui";

export const metadata: Metadata = pageMetadata({
  title: "Our Services: Web, Apps, Design & Marketing | MetaWebStudio",
  description:
    "Explore MetaWebStudio services: website design and development, mobile apps, graphic design and digital marketing. One team, clear pricing.",
  path: "/services",
});

export default async function AllServicesPage() {
  const [categories, settings] = await Promise.all([getCategories(), getSiteSettings()]);
  const explorer = toExplorerCategories(categories);

  return (
    <>
      <PageHero
        kicker="Our Services"
        title="Web Design, Development and Digital Marketing Services"
        desc="Whether you need a new website, a mobile app or more leads from Google, we cover the full journey. Pick one service or combine several into a single plan managed by one team."
      />
      <section className="py-16">
        <div className={container}>
          <ServicesExplorer categories={explorer} />
        </div>
      </section>
      <CtaBanner
        title="Not sure which service fits?"
        desc="Tell us your goal in a short message and we will recommend the simplest path to reach it."
        cta="Ask Us"
        whatsapp={whatsappLink(settings.whatsappNumber)}
      />
    </>
  );
}
