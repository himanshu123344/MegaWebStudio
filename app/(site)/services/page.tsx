import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo-override";
import { getServicesPageContent } from "@/lib/cms/docs/pages";
import { getCategories, getSiteSettings, whatsappHref } from "@/lib/site";
import { toExplorerCategories } from "@/lib/service-meta";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import ServicesExplorer from "@/app/components/ServicesExplorer";
import CtaBanner from "@/app/components/CtaBanner";
import { container, PageHero } from "@/app/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  return seoMetadata({
    title: "Services: Web, Apps, Design & Marketing | Meta Web Studio",
    description:
      "Explore Meta Web Studio services: website design and development, mobile apps, graphic design and digital marketing. One team, clear pricing.",
    path: "/services",
  });
}

export default async function AllServicesPage() {
  const [c, categories, settings] = await Promise.all([getServicesPageContent(), getCategories(), getSiteSettings()]);
  const explorer = toExplorerCategories(categories);

  return (
    <>
      <PageHero
        breadcrumb={<Breadcrumbs dark items={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }]} />}
        kicker={c.hero.kicker}
        title={c.hero.title}
        desc={c.hero.intro}
      />
      <section className="py-16">
        <div className={container}>
          <ServicesExplorer categories={explorer} />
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
