import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getCategories, getSiteSettings, whatsappHref } from "@/lib/site";
import { toExplorerCategories } from "@/lib/service-meta";
import ServicesExplorer from "@/app/components/ServicesExplorer";
import CtaBanner from "@/app/components/CtaBanner";
import { container, PageHero } from "@/app/components/ui";

export const metadata: Metadata = pageMetadata({
  title: "Services: Web, Apps, Design & Marketing | Meta Web Studio",
  description:
    "Explore Meta Web Studio services: website design and development, mobile apps, graphic design and digital marketing. One developer, clear pricing.",
  path: "/services",
});

export default async function AllServicesPage() {
  const [categories, settings] = await Promise.all([getCategories(), getSiteSettings()]);
  const explorer = toExplorerCategories(categories);

  return (
    <>
      <PageHero
        kicker="What We Offer"
        title="Web Design, Development and Digital Marketing Services"
        desc="A new website, a mobile app or a steady flow of leads from Google: I handle every stage. Choose a single service or bundle a few into one plan, all run by me."
      />
      <section className="py-16">
        <div className={container}>
          <ServicesExplorer categories={explorer} />
        </div>
      </section>
      <CtaBanner
        title="Can't decide where to begin?"
        desc="Describe your goal in a couple of lines and we will suggest the simplest way to get there."
        cta="Ask Us"
        whatsapp={whatsappHref(settings.whatsappNumber)}
      />
    </>
  );
}
