import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, CheckCircle2, Phone } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { parseJson } from "@/lib/json";
import { getSiteSettings, SITE_URL, whatsappLink } from "@/lib/site";
import { serviceTag, toExplorerCategories } from "@/lib/service-meta";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import JsonLd from "@/app/components/JsonLd";
import CardImage from "@/app/components/CardImage";
import ServiceCard from "@/app/components/ServiceCard";
import CtaBanner from "@/app/components/CtaBanner";
import { FaqAccordion } from "@/app/components/HomeInteractive";
import { btnPrimary, btnSecondary, card, container, eyebrow, h2 } from "@/app/components/ui";

type Props = { params: Promise<{ categorySlug: string; serviceSlug: string }> };
type Feature = { title: string; desc: string };
type Step = { step: string; title: string; desc: string };
type Faq = { question: string; answer: string };

const STEP_COLORS = ["text-blue-600", "text-indigo-600", "text-violet-600", "text-emerald-600"];

async function getService(slug: string) {
  return prisma.service.findUnique({
    where: { slug },
    include: { category: { include: { services: { orderBy: { title: "asc" } } } } },
  });
}

export async function generateStaticParams() {
  const services = await prisma.service.findMany({ select: { slug: true, category: { select: { slug: true } } } });
  return services.map((s) => ({ categorySlug: s.category.slug, serviceSlug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categorySlug, serviceSlug } = await params;
  const service = await getService(serviceSlug);
  if (!service || service.category.slug !== categorySlug) return {};
  const url = `/services/${service.category.slug}/${service.slug}`;
  const title = service.seoTitle || `${service.title} Services | MegaWebStudio`;
  const description = service.seoDesc || service.heroDesc;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: service.canonicalUrl || url },
    openGraph: { title, description, url, ...(service.ogImage ? { images: [service.ogImage] } : {}) },
  };
}

export default async function ServicePage({ params }: Props) {
  const { categorySlug, serviceSlug } = await params;
  const [service, settings] = await Promise.all([getService(serviceSlug), getSiteSettings()]);
  if (!service || service.category.slug !== categorySlug) notFound();

  const features = parseJson<Feature[]>(service.features, []);
  const benefits = parseJson<string[]>(service.benefits, []);
  const processSteps = parseJson<Step[]>(service.processSteps, []);
  const technologies = parseJson<string[]>(service.technologies, []);
  const faqs = parseJson<Faq[]>(service.faqs, []);
  const [cat] = toExplorerCategories([service.category]);
  const related = cat.services.filter((s) => s.id !== service.id);
  const contactHref = `/contact?service=${encodeURIComponent(service.title)}`;

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.title,
            description: service.heroDesc,
            serviceType: service.category.title,
            url: `${SITE_URL}/services/${service.category.slug}/${service.slug}`,
            provider: { "@type": "ProfessionalService", "@id": `${SITE_URL}/#organization`, name: settings.siteName, url: SITE_URL },
            areaServed: [{ "@type": "Country", name: "India" }, "Worldwide"],
            ...(service.ogImage ? { image: `${SITE_URL}${service.ogImage}` } : {}),
          },
          ...(faqs.length
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
                },
              ]
            : []),
        ]}
      />

      {/* Hero */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className={`${container} py-14 sm:py-16`}>
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/services" },
              { name: service.category.title, href: `/services/${service.category.slug}` },
              { name: service.title, href: `/services/${service.category.slug}/${service.slug}` },
            ]}
          />
          <div className="mt-10 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-700">
                {serviceTag(service.slug, service.category.title)}
              </span>
              <h1 className="mt-6 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">{service.heroTitle}</h1>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed">{service.heroDesc}</p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link href={contactHref} className={btnPrimary}>
                  Get a Free Quote <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
                <a href={`tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`} className={btnSecondary}>
                  <Phone className="w-4 h-4 text-blue-600" aria-hidden /> Talk to an Expert
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 shadow-2xl shadow-slate-900/10">
                {service.ogImage && <CardImage src={service.ogImage} alt={service.title} sizes="(min-width: 1024px) 40vw, 100vw" priority />}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro + benefits */}
      <section className="py-20">
        <div className={`${container} grid lg:grid-cols-12 gap-10 items-start`}>
          <div className="lg:col-span-7">
            <p className={eyebrow}>Why It Matters</p>
            <h2 className={`${h2} mt-3`}>Why {service.title} Matters for Your Business</h2>
            <p className="mt-5 text-lg text-slate-600 leading-relaxed">{service.introContent}</p>
            {technologies.length > 0 && (
              <div className="mt-8">
                <p className="text-sm font-bold text-slate-900">Technologies &amp; tools we use</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {technologies.map((t) => (
                    <li key={t} className="px-3.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm font-medium text-slate-700">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {benefits.length > 0 && (
            <div className={`lg:col-span-5 ${card} p-8`}>
              <h3 className="text-xl font-bold text-slate-900">Key Business Benefits</h3>
              <ul className="mt-5 space-y-4">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Features + process */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className={container}>
          {features.length > 0 && (
            <>
              <p className={eyebrow}>What&apos;s Included</p>
              <h2 className={`${h2} mt-3 mb-10`}>Everything You Get With Our {service.title}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {features.map((f) => (
                  <div key={f.title} className={`${card} p-7`}>
                    <span className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                      <Check className="w-5 h-5 text-blue-600" aria-hidden />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-slate-900">{f.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{f.desc}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {processSteps.length > 0 && (
            <div className="mt-20">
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
          )}
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <p className={eyebrow}>FAQs</p>
              <h2 className={`${h2} mt-3`}>Questions About {service.title}</h2>
            </div>
            <FaqAccordion items={faqs.map((f) => ({ q: f.question, a: f.answer }))} />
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

      <CtaBanner title={`Ready to Get Started With ${service.title}?`} whatsapp={whatsappLink(settings.whatsappNumber)} />
    </>
  );
}
