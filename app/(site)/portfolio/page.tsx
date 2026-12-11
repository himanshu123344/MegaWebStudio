import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { prisma } from "@/lib/prisma";
import { toProject } from "@/lib/projects";
import { getSiteSettings, whatsappLink } from "@/lib/site";
import CtaBanner from "@/app/components/CtaBanner";
import { container, PageHero } from "@/app/components/ui";
import PortfolioGrid from "./PortfolioGrid";

export const metadata: Metadata = pageMetadata({
  title: "Our Work: Websites, Apps & Brand Projects | Meta Web Studio",
  description:
    "See how Meta Web Studio designs and builds websites, apps and brands for fintech, retail, healthcare, mobility and B2B businesses.",
  path: "/portfolio",
});

export default async function PortfolioPage() {
  const [rows, settings] = await Promise.all([
    prisma.project.findMany({ orderBy: [{ order: "asc" }, { createdAt: "desc" }] }),
    getSiteSettings(),
  ]);
  const projects = rows.map(toProject);

  return (
    <>
      <PageHero
        kicker="Recent Projects"
        title="Our Work"
        desc="A look at projects where design, code and marketing came together. Each one walks through the challenge, what we built and how it turned out."
      />
      <section className="py-16">
        <div className={container}>
          {projects.length === 0 ? (
            <p className="p-10 rounded-2xl border border-slate-200 bg-slate-50 text-center text-slate-500">More projects are being added. Please check back soon.</p>
          ) : (
            <PortfolioGrid projects={projects} />
          )}
        </div>
      </section>
      <CtaBanner title="Have something similar in mind?" cta="Plan My Project" whatsapp={whatsappLink(settings.whatsappNumber)} />
    </>
  );
}
