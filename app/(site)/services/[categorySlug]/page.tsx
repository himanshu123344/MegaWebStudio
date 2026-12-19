import type { Metadata } from "next";
import { plainText } from "@/lib/seo";
import { seoMetadata } from "@/lib/seo-override";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { BUSINESS_ID, getSiteSettings, SITE_URL, whatsappHref } from "@/lib/site";
import { toExplorerCategories } from "@/lib/service-meta";
import { CATEGORY_CONTENT } from "@/lib/content/services";
import { getCategoryContent } from "@/lib/cms/docs/services";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import ServiceCard from "@/app/components/ServiceCard";
import CtaBanner from "@/app/components/CtaBanner";
import ContentSections from "@/app/components/ContentSections";
import JsonLd from "@/app/components/JsonLd";
import { SERVICE_AREAS } from "@/lib/business-schema";
import { FaqAccordion } from "@/app/components/HomeInteractive";
import { CategoryIcon } from "@/app/components/icons";
import { container, DarkBanner, eyebrow, eyebrowDark, h2, leadDark } from "@/app/components/ui";

type Props = { params: Promise<{ categorySlug: string }> };

async function getCategory(slug: string) {
  return prisma.serviceCategory.findUnique({
    where: { slug },
    include: { services: { orderBy: { title: "asc" } } },
  });
}

export async function generateStaticParams() {
  const cats = await prisma.serviceCategory.findMany({ select: { slug: true } });
  return cats.map((c) => ({ categorySlug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categorySlug } = await params;
  const cat = await getCategory(categorySlug);
  if (!cat) return {};
  const content = CATEGORY_CONTENT[cat.slug];
  return seoMetadata({
    title: content?.seoTitle || cat.seoTitle || `${cat.title} Services | Meta Web Studio`,
    description: content?.seoDesc || cat.seoDesc || cat.shortDesc,
    path: `/services/${cat.slug}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { categorySlug } = await params;
  const [category, settings] = await Promise.all([getCategory(categorySlug), getSiteSettings()]);
  if (!category) notFound();
  const [data] = toExplorerCategories([category]);
  const content = await getCategoryContent(category.slug);
  const seoDesc = CATEGORY_CONTENT[category.slug]?.seoDesc;
  const contactHref = `/contact?service=${encodeURIComponent(category.title)}`;

  const faqs = content?.faqs ?? [];
  const url = `${SITE_URL}/services/${category.slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: content?.title ?? category.title,
              serviceType: category.title,
              description: seoDesc || category.shortDesc,
              url,
              provider: { "@id": BUSINESS_ID },
              areaServed: SERVICE_AREAS,
            },
            ...(faqs.length
              ? [
                  {
                    "@type": "FAQPage",
                    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: plainText(f.answer) } })),
                  },
                ]
              : []),
          ],
        }}
      />
      <DarkBanner>
        <div className={`${container} py-14 sm:py-16`}>
          <Breadcrumbs
            dark
            items={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/services" },
              { name: category.title, href: `/services/${category.slug}` },
            ]}
          />
          <div className="mt-8 flex items-start gap-5">
            <span className="hidden sm:flex w-14 h-14 rounded-2xl bg-white/10 border border-white/15 backdrop-blur items-center justify-center shrink-0">
              <CategoryIcon name={category.icon} className="w-6 h-6" />
            </span>
            <div className="max-w-3xl">
              <p className={eyebrowDark}>{data.services.length} Specialised Services</p>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                {content?.h1 ?? `${category.title} Services`}
              </h1>
              {(content?.intro ?? category.shortDesc).split(/\n{2,}/).map((para, i) => (
                <p key={i} className={`${leadDark} mt-4`}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </DarkBanner>

      <section className="py-16">
        <div className={container}>
          <h2 className={`${h2} mb-8`}>{category.title} Services</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.services.map((s) => (
              <ServiceCard key={s.id} s={s} />
            ))}
          </div>
        </div>
      </section>

      {content && content.sections.length > 0 && (
        <section className="pb-8">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <ContentSections sections={content.sections} />
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className={eyebrow}>FAQs</p>
            <h2 className={`${h2} mt-3 mb-8`}>Frequently Asked Questions</h2>
            <FaqAccordion items={faqs.map((f) => ({ q: f.question, a: f.answer }))} />
          </div>
        </section>
      )}

      <CtaBanner
        title={content?.ctaTitle || `Need ${category.title}? Let's talk.`}
        desc={(content?.ctaDesc || "Tell us your goal and we will reply within 24 hours with a clear plan and a fixed quote. Call or WhatsApp {phone}.").replaceAll("{phone}", settings.contactPhone)}
        cta={content?.cta}
        href={contactHref}
        whatsapp={whatsappHref(settings.whatsappNumber)}
      />
    </>
  );
}
