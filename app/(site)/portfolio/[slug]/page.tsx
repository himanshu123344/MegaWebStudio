import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo-override";
import { projectLinks } from "@/lib/related-links";
import RelatedServices from "@/app/components/RelatedServices";
import Link from "next/link";
import ContactLink from "@/app/components/ContactLink";
import { notFound, permanentRedirect } from "next/navigation";
import { cache } from "react";
import { ArrowRight, ExternalLink, Lightbulb } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { PROJECT_GRADIENTS, toPublicProject } from "@/lib/projects";
import { BUSINESS_ID, getSiteSettings, SITE_URL, whatsappHref } from "@/lib/site";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import JsonLd from "@/app/components/JsonLd";
import CardImage from "@/app/components/CardImage";
import CtaBanner from "@/app/components/CtaBanner";
import RichText from "@/app/components/RichText";
import { btnPrimary, btnSecondary, card, container, DarkBanner } from "@/app/components/ui";

type Props = { params: Promise<{ slug: string }> };

const getProject = cache(async (slug: string) => {
  const row = await prisma.project.findUnique({ where: { slug } });
  return row ? toPublicProject(row) : null;
});

export async function generateStaticParams() {
  // Only real projects have a page; concept projects were removed from the site.
  const rows = await prisma.project.findMany({ where: { concept: false }, select: { slug: true } });
  return rows.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) return {};
  const base = p.seoTitle || `${p.title} — ${p.concept ? "Concept" : "Case Study"}`;
  return seoMetadata({
    // A custom SEO title that already names the brand is used as-is (no " | Meta Web Studio" suffix).
    title: base.includes("|") || `${base} | Meta Web Studio`.length > 60 ? base : `${base} | Meta Web Studio`,
    description: p.seoDesc || p.summary,
    path: `/portfolio/${p.slug}`,
    image: p.imageUrl,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const [project, settings] = await Promise.all([getProject(slug), getSiteSettings()]);
  if (!project) notFound();
  // A concept project added later in the admin panel still has no public page.
  if (project.concept) permanentRedirect("/portfolio");

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          abstract: project.summary,
          genre: project.category,
          url: `${SITE_URL}/portfolio/${project.slug}`,
          ...(project.imageUrl ? { image: project.imageUrl.startsWith("/") ? `${SITE_URL}${project.imageUrl}` : project.imageUrl } : {}),
          keywords: project.technologies.join(", "),
          creator: { "@id": BUSINESS_ID },
        }}
      />
      <DarkBanner>
        <div className={`${container} py-14`}>
          <Breadcrumbs
            dark
            items={[
              { name: "Home", href: "/" },
              { name: "Portfolio", href: "/portfolio" },
              { name: project.title, href: `/portfolio/${project.slug}` },
            ]}
          />
          <div className="mt-8 max-w-4xl">
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-semibold text-violet-200 backdrop-blur">{project.category}</span>
              {project.concept && (
                <span className="inline-flex rounded-full border border-cyan-300/30 bg-cyan-400/15 px-4 py-1.5 text-sm font-semibold text-cyan-200 backdrop-blur">
                  Concept project
                </span>
              )}
            </div>
            <h1 className="mt-5 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">{project.title}</h1>
            <p className="mt-5 text-lg text-slate-300 leading-relaxed">{project.summary}</p>
          </div>
        </div>
      </DarkBanner>

      <section className="py-14">
        <div className={container}>
          <div className="relative aspect-[21/9] rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 shadow-xl shadow-slate-900/5">
            {project.imageUrl ? (
              <CardImage src={project.imageUrl} alt={`${project.title} – ${project.category} project screenshot`} sizes="100vw" priority />
            ) : (
              <div className={`absolute inset-0 bg-gradient-to-br ${PROJECT_GRADIENTS[project.order % PROJECT_GRADIENTS.length]}`} aria-hidden />
            )}
          </div>

          <div className="mt-14 grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8">
              {project.concept && (
                <div className="mb-8 flex gap-3 rounded-2xl border border-cyan-200 bg-cyan-50 p-5 text-sm text-cyan-900 leading-relaxed">
                  <Lightbulb className="w-5 h-5 shrink-0 text-cyan-600" aria-hidden />
                  <p>
                    <strong>Concept project.</strong> Designed by {settings.siteName} to show how a project for this kind of business could
                    be approached. It is not a client project. Want something like it for your business?{" "}
                    <Link href="/contact" className="font-semibold underline underline-offset-2">Get in touch</Link>.
                  </p>
                </div>
              )}
              {project.results.length > 0 && (
                <section className="mb-12" aria-labelledby="results-title">
                  <h2 id="results-title" className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">Results</h2>
                  <dl className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {project.results.map((r) => (
                      <div key={`${r.value}-${r.label}`} className="flex flex-col-reverse rounded-2xl border border-violet-100 bg-aurora-soft p-5">
                        <dt className="mt-1 text-sm leading-snug text-slate-600">{r.label}</dt>
                        <dd className="font-display text-3xl font-extrabold text-gradient">{r.value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}
              {(project.problem || project.solution) && (
                <div className="mb-12 grid gap-5 sm:grid-cols-2">
                  {project.problem && (
                    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                      <h2 className="font-display text-lg font-bold text-slate-900">The Problem</h2>
                      <p className="mt-2 text-slate-600 leading-relaxed whitespace-pre-line">{project.problem}</p>
                    </section>
                  )}
                  {project.solution && (
                    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                      <h2 className="font-display text-lg font-bold text-slate-900">The Solution</h2>
                      <p className="mt-2 text-slate-600 leading-relaxed whitespace-pre-line">{project.solution}</p>
                    </section>
                  )}
                </div>
              )}
              {!project.description.trimStart().startsWith("## ") && (
                <h2 className="mb-5 font-display text-2xl sm:text-3xl font-extrabold text-slate-900">About the project</h2>
              )}
              <RichText text={project.description} className="text-lg text-slate-600 leading-relaxed [&>h2:first-child]:pt-0" />
              <div className="mt-12">
                <RelatedServices links={projectLinks(project.slug, project.category)} topic={`a project like this`} />
              </div>
            </div>
            <aside className="lg:col-span-4 space-y-4">
              <dl className={`${card} p-7 space-y-5`}>
                {project.concept ? (
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Project type</dt>
                    <dd className="mt-1 font-semibold text-slate-900">Concept project by Meta Web Studio</dd>
                  </div>
                ) : (
                  project.clientName && (
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Client</dt>
                      <dd className="mt-1 font-semibold text-slate-900">{project.clientName}</dd>
                    </div>
                  )
                )}
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Category</dt>
                  <dd className="mt-1 font-semibold text-slate-900">{project.category}</dd>
                </div>
                {project.technologies.length > 0 && (
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Technologies</dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                      {project.technologies.map((t) => (
                        <span key={t} className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                          {t}
                        </span>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={`${btnSecondary} w-full`}>
                  Visit Live Site <ExternalLink className="w-4 h-4" aria-hidden />
                </a>
              )}
              <ContactLink service={`Project like ${project.title}`} className={`${btnPrimary} w-full`}>
                Request a Similar Project <ArrowRight className="w-4 h-4" aria-hidden />
              </ContactLink>
            </aside>
          </div>
        </div>
      </section>

      <CtaBanner whatsapp={whatsappHref(settings.whatsappNumber)} />
    </>
  );
}
