import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo-override";
import Link from "next/link";
import { getPortfolioPageContent } from "@/lib/cms/docs/pages";
import { prisma } from "@/lib/prisma";
import { toPublicProject } from "@/lib/projects";
import { getSiteSettings, whatsappHref } from "@/lib/site";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import CtaBanner from "@/app/components/CtaBanner";
import ProjectCard from "@/app/components/ProjectCard";
import { container, h2, lead, PageHero } from "@/app/components/ui";
import { LIVE_PROJECTS } from "@/lib/content/live-projects";
import LiveProjectCard from "./LiveProjectCard";
import PortfolioGrid from "./PortfolioGrid";

export async function generateMetadata(): Promise<Metadata> {
  return seoMetadata({
    title: "Our Work: Websites, Apps & Brand Projects | Meta Web Studio",
    description:
      "See live websites Meta Web Studio has worked on, plus concept projects for clinics, real estate, retail, fintech and other businesses.",
    path: "/portfolio",
  });
}

export default async function PortfolioPage() {
  const [c, rows, settings] = await Promise.all([
    getPortfolioPageContent(),
    prisma.project.findMany({ orderBy: [{ order: "asc" }, { createdAt: "desc" }] }),
    getSiteSettings(),
  ]);
  const all = rows.map(toPublicProject);
  // Real projects added in the admin panel belong with the live websites, not under "Concept projects".
  const clientProjects = all.filter((p) => !p.concept);
  const projects = all.filter((p) => p.concept);

  return (
    <>
      <PageHero
        breadcrumb={<Breadcrumbs dark items={[{ name: "Home", href: "/" }, { name: "Portfolio", href: "/portfolio" }]} />}
        kicker={c.hero.kicker}
        title={c.hero.title}
        desc={c.hero.intro}
      />
      {LIVE_PROJECTS.length + clientProjects.length > 0 && (
        <section className="pt-16" aria-labelledby="live-projects-title">
          <div className={container}>
            <h2 id="live-projects-title" className={h2}>Live website projects</h2>
            <p className={`mt-3 mb-10 max-w-3xl ${lead}`}>Real websites we have worked on. Each card says what our part was.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {LIVE_PROJECTS.map((p, i) => (
                <LiveProjectCard key={p.url} project={p} priority={i < 3} />
              ))}
              {clientProjects.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="py-16" aria-labelledby="concept-designs-title">
        <div className={container}>
          <h2 id="concept-designs-title" className={h2}>Concept projects</h2>
          <p className={`mt-3 mb-10 max-w-3xl ${lead}`}>
            Sample designs we made to show how a project for each kind of business could look. Planning a clinic or property website? See our{" "}
            <Link href="/industries/clinic-website-design" className="font-semibold text-violet-600 underline decoration-violet-200 underline-offset-4 hover:decoration-violet-600">
              aesthetic clinic website design
            </Link>{" "}
            and{" "}
            <Link href="/industries/real-estate-website-design" className="font-semibold text-violet-600 underline decoration-violet-200 underline-offset-4 hover:decoration-violet-600">
              real estate website design
            </Link>{" "}
            pages.
          </p>
          {projects.length === 0 ? (
            <p className="p-10 rounded-2xl border border-slate-200 bg-slate-50 text-center text-slate-500">More projects are being added. Please check back soon.</p>
          ) : (
            <PortfolioGrid projects={projects} />
          )}
        </div>
      </section>
      <CtaBanner title={c.cta.title} desc={c.cta.desc || undefined} cta={c.cta.button} whatsapp={whatsappHref(settings.whatsappNumber)} />
    </>
  );
}
