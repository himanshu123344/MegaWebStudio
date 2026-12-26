import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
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
          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center">
            <p className="flex items-start gap-3 text-slate-700">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-violet-600" aria-hidden />
              <span>Based in or near Noida? Our team works from Noida and builds websites for local businesses.</span>
            </p>
            <Link href="/website-development-company-noida" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-violet-700 hover:text-violet-900">
              Website development company in Noida <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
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
