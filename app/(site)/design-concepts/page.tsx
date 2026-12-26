import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { seoMetadata } from "@/lib/seo-override";
import { DESIGN_CONCEPTS } from "@/lib/content/design-concepts";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import ConceptGallery from "@/app/components/ConceptGallery";
import { btnBlue, btnSecondary, container, h2, lead, PageHero } from "@/app/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  return seoMetadata({
    title: "Website Design Concepts for 10 Industries | Meta Web Studio",
    description:
      "Self-initiated website design concepts for fictional brands: clinics, real estate, restaurants, fashion, fintech, gyms and more. See how we approach each industry.",
    path: "/design-concepts",
  });
}

export default function DesignConceptsPage() {
  return (
    <>
      <PageHero
        breadcrumb={<Breadcrumbs dark items={[{ name: "Home", href: "/" }, { name: "Design Concepts", href: "/design-concepts" }]} />}
        kicker="Design Concepts"
        title="Website design concepts"
        desc="Self-initiated website design concepts for fictional brands, showing how we approach different industries."
      />

      <section className="py-16 sm:py-20" aria-labelledby="concepts-title">
        <div className={container}>
          <div className="mb-10 max-w-3xl">
            <h2 id="concepts-title" className={h2}>
              Ten industries, ten design directions
            </h2>
            <p className={`mt-4 ${lead}`}>
              Each concept has its own layout, type and colours, built around what that kind of business needs on its website. Click any design to see it larger.
            </p>
            <p className="mt-4 inline-flex rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-sm font-semibold text-slate-700">
              Our own design samples, not client work.
            </p>
          </div>
          <ConceptGallery concepts={DESIGN_CONCEPTS} />
        </div>
      </section>

      <section className="pb-20" aria-labelledby="concepts-cta-title">
        <div className={container}>
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 px-6 py-12 text-center sm:px-12">
            <h2 id="concepts-cta-title" className={h2}>
              Want a website like one of these?
            </h2>
            <p className={`mx-auto mt-4 max-w-2xl ${lead}`}>
              Tell us about your business and we will design a site around your services, your customers and the action you want them to take.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className={btnBlue}>
                Get a website like this <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/portfolio" className={btnSecondary}>
                See our live projects
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
