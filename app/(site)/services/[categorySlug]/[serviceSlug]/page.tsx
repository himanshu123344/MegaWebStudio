import type { Metadata } from "next";
import { plainText } from "@/lib/seo";
import { seoMetadata } from "@/lib/seo-override";
import ContactLink from "@/app/components/ContactLink";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { parseJson } from "@/lib/json";
import { BUSINESS_ID, getSiteSettings, SITE_URL, whatsappHref } from "@/lib/site";
import { serviceTag, toExplorerCategories } from "@/lib/service-meta";
import { CATEGORY_PROCESS, hasOwnProcess, SERVICE_CONTENT, type ServiceContent } from "@/lib/content/services";
import { getCategoryContent, getServiceContent } from "@/lib/cms/docs/services";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import JsonLd from "@/app/components/JsonLd";
import { SERVICE_AREAS } from "@/lib/business-schema";
import CardImage from "@/app/components/CardImage";
import ServiceCard from "@/app/components/ServiceCard";
import CtaBanner from "@/app/components/CtaBanner";
import ContentSections from "@/app/components/ContentSections";
import { FaqAccordion } from "@/app/components/HomeInteractive";
import { btnGhostDark, btnLight, card, container, DarkBanner, eyebrow, h2 } from "@/app/components/ui";

type Props = { params: Promise<{ categorySlug: string; serviceSlug: string }> };
type Faq = { question: string; answer: string };

const STEP_COLORS = ["text-violet-600", "text-indigo-600", "text-violet-600", "text-emerald-600"];

async function getService(slug: string) {
  return prisma.service.findUnique({
    where: { slug },
    include: { category: { include: { services: { orderBy: { title: "asc" } } } } },
  });
}

type ServiceRow = NonNullable<Awaited<ReturnType<typeof getService>>>;

/** Page copy comes from lib/content/services.ts; the database row is the fallback. */
function pageContent(service: ServiceRow): ServiceContent {
  const c = SERVICE_CONTENT[service.slug];
  if (c) return c;
  return {
    title: service.title,
    seoTitle: service.seoTitle || `${service.title} | Meta Web Studio`,
    seoDesc: service.seoDesc || service.heroDesc,
    h1: service.heroTitle,
    intro: service.heroDesc,
    sections: service.introContent ? [{ heading: `About ${service.title}`, body: service.introContent }] : [],
    benefits: parseJson<string[]>(service.benefits, []),
    faqs: parseJson<Faq[]>(service.faqs, []),
    cta: "Get a Free Quote",
  };
}

export async function generateStaticParams() {
  const services = await prisma.service.findMany({ select: { slug: true, category: { select: { slug: true } } } });
  return services.map((s) => ({ categorySlug: s.category.slug, serviceSlug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categorySlug, serviceSlug } = await params;
  const service = await getService(serviceSlug);
  if (!service || service.category.slug !== categorySlug) return {};
  const content = pageContent(service);
  const url = `/services/${service.category.slug}/${service.slug}`;
  return seoMetadata({
    key: url,
    title: content.seoTitle,
    description: content.seoDesc,
    path: service.canonicalUrl || url,
    image: service.ogImage,
  });
}

export default async function ServicePage({ params }: Props) {
  const { categorySlug, serviceSlug } = await params;
  const [service, settings] = await Promise.all([getService(serviceSlug), getSiteSettings()]);
  if (!service || service.category.slug !== categorySlug) notFound();

  // Text edited in Admin → Content wins over the default copy; SEO title and description stay with the SEO tab.
  const [edited, categoryEdited] = await Promise.all([getServiceContent(service.slug), getCategoryContent(service.category.slug)]);
  const base = pageContent(service);
  const content: ServiceContent = edited ? { ...base, ...edited } : base;
  const image = edited?.image || service.ogImage;
  const title = content.title;
  const technologies = parseJson<string[]>(service.technologies, []);
  const processSteps = hasOwnProcess(content)
    ? []
    : (categoryEdited?.process ?? CATEGORY_PROCESS[service.category.slug] ?? []).map((p, i) => ({ ...p, step: String(i + 1).padStart(2, "0") }));
  const [cat] = toExplorerCategories([service.category]);
  const related = cat.services.filter((s) => s.id !== service.id);
  const contactService = title;

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: title,
            description: content.seoDesc,
            url: new URL(service.canonicalUrl || `/services/${service.category.slug}/${service.slug}`, SITE_URL).href,
            areaServed: SERVICE_AREAS,
            // Reference only, no "@type": the full business node is on the home page.
            provider: { "@id": BUSINESS_ID },
          },
          ...(content.faqs.length
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: content.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: plainText(f.answer) } })),
                },
              ]
            : []),
        ]}
      />

      {/* Hero */}
      <DarkBanner>
        <div className={`${container} py-14 sm:py-16`}>
          <Breadcrumbs
            dark
            items={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/services" },
              { name: service.category.title, href: `/services/${service.category.slug}` },
              { name: title, href: `/services/${service.category.slug}/${service.slug}` },
            ]}
          />
          <div className="mt-10 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-semibold text-violet-200 backdrop-blur">
                {serviceTag(service.slug, service.category.title)}
              </span>
              <h1 className="mt-6 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">{content.h1}</h1>
              {content.intro.split(/\n{2,}/).map((para, i) => (
                <p key={i} className={`${i ? "mt-4" : "mt-6"} text-lg text-slate-300 leading-relaxed`}>
                  {para}
                </p>
              ))}
              <div className="mt-8 flex flex-wrap gap-3.5">
                <ContactLink service={contactService} className={btnLight}>
                  {content.cta} <ArrowRight className="w-4 h-4" aria-hidden />
                </ContactLink>
                <a href={`tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`} className={btnGhostDark}>
                  <Phone className="w-4 h-4 text-violet-300" aria-hidden /> {settings.contactPhone}
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 bg-slate-800 shadow-2xl shadow-black/40">
                {image && <CardImage src={image} alt={title} sizes="(min-width: 1024px) 40vw, 100vw" priority />}
              </div>
            </div>
          </div>
        </div>
      </DarkBanner>

      {/* Main content + benefits */}
      <section className="py-20">
        <div className={`${container} grid lg:grid-cols-12 gap-12 items-start`}>
          <div className="lg:col-span-8 min-w-0">
            <ContentSections sections={content.sections} />
          </div>
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            {content.benefits.length > 0 && (
              <div className={`${card} p-8`}>
                <h2 className="text-xl font-bold text-slate-900">Key Business Benefits</h2>
                <ul className="mt-5 space-y-4">
                  {content.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {technologies.length > 0 && (
              <div className={`${card} p-8`}>
                <h2 className="text-base font-bold text-slate-900">Technologies &amp; tools</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {technologies.map((t) => (
                    <li key={t} className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm font-medium text-slate-700">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* Process (only when the service does not describe its own) */}
      {processSteps.length > 0 && (
        <section className="py-20 bg-slate-50 border-y border-slate-200">
          <div className={container}>
            <p className={eyebrow}>Our Process</p>
            <h2 className={`${h2} mt-3 mb-10`}>How We Deliver</h2>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {processSteps.map((p, i) => (
                <li key={p.step} className={`${card} p-7`}>
                  <p className={`text-sm font-bold tracking-wider ${STEP_COLORS[i % STEP_COLORS.length]}`}>STEP {p.step}</p>
                  <h3 className="mt-3 text-lg font-bold text-slate-900">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* FAQ */}
      {content.faqs.length > 0 && (
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <p className={eyebrow}>FAQs</p>
              <h2 className={`${h2} mt-3`}>Questions About {title}</h2>
            </div>
            <FaqAccordion items={content.faqs.map((f) => ({ q: f.question, a: f.answer }))} />
          </div>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section className="py-20 bg-slate-50 border-t border-slate-200">
          <div className={container}>
            <p className={eyebrow}>Explore More</p>
            <h2 className={`${h2} mt-3 mb-10`}>Related {service.category.title} Services</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((s) => (
                <ServiceCard key={s.id} s={s} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner
        title={content.ctaTitle || `Ready to Start Your ${title} Project?`}
        desc={(content.ctaDesc || "Tell us your goal and we will reply within 24 hours with a clear plan and a fixed quote. Call or WhatsApp {phone}.").replaceAll("{phone}", settings.contactPhone)}
        cta={content.cta}
        service={contactService}
        whatsapp={whatsappHref(settings.whatsappNumber)}
      />
    </>
  );
}
