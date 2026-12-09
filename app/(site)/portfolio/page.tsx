import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { toProject } from "@/lib/projects";
import { getSiteSettings, whatsappLink } from "@/lib/site";
import CtaBanner from "@/app/components/CtaBanner";
import { container, PageHero } from "@/app/components/ui";
import PortfolioGrid from "./PortfolioGrid";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description:
    "See how MegaWebStudio helps startups and established businesses build fast, scalable, high-converting websites, apps and brands.",
  alternates: { canonical: "/portfolio" },
};

export default async function PortfolioPage() {
  const [rows, settings] = await Promise.all([
    prisma.project.findMany({ orderBy: [{ order: "asc" }, { createdAt: "desc" }] }),
    getSiteSettings(),
  ]);
  const projects = rows.map(toProject);

  return (
    <>
      <PageHero
        kicker="Our Work"
        title="Featured Case Studies & Projects"
        desc="How we help startups and established businesses launch fast, scalable and high-converting digital products."
      />
      <section className="py-16">
        <div className={container}>
          {projects.length === 0 ? (
            <p className="p-10 rounded-2xl border border-slate-200 bg-slate-50 text-center text-slate-500">Case studies are being added. Check back soon.</p>
          ) : (
            <PortfolioGrid projects={projects} />
          )}
        </div>
      </section>
      <CtaBanner title="Want results like these?" whatsapp={whatsappLink(settings.whatsappNumber)} />
    </>
  );
}
