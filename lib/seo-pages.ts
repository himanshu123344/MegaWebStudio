import { prisma } from "@/lib/prisma";
import { getPublicPosts } from "@/lib/public-posts";
import { INDUSTRY_LINKS } from "@/lib/content/industries";

export type SeoPageGroup = "Main pages" | "Service categories" | "Services" | "Industry pages" | "Blog posts" | "Portfolio";

export type SeoPage = { path: string; label: string; group: SeoPageGroup };

const MAIN: SeoPage[] = [
  { path: "/", label: "Home", group: "Main pages" },
  { path: "/services", label: "All services", group: "Main pages" },
  { path: "/pricing", label: "Pricing", group: "Main pages" },
  { path: "/portfolio", label: "Portfolio", group: "Main pages" },
  { path: "/about", label: "About", group: "Main pages" },
  { path: "/blog", label: "Blog", group: "Main pages" },
  { path: "/contact", label: "Contact", group: "Main pages" },
  { path: "/privacy-policy", label: "Privacy policy", group: "Main pages" },
  { path: "/terms", label: "Terms", group: "Main pages" },
];

/** Every public page that can be found on Google, in the same order as the sitemap. */
export async function getSeoPages(): Promise<SeoPage[]> {
  const [categories, posts, projects] = await Promise.all([
    prisma.serviceCategory.findMany({
      orderBy: { order: "asc" },
      select: { slug: true, title: true, services: { select: { slug: true, title: true }, orderBy: { title: "asc" } } },
    }),
    getPublicPosts(),
    prisma.project.findMany({ where: { concept: false }, orderBy: { order: "asc" }, select: { slug: true, title: true } }),
  ]);

  return [
    ...MAIN,
    ...categories.map((c) => ({ path: `/services/${c.slug}`, label: c.title, group: "Service categories" as const })),
    ...categories.flatMap((c) =>
      c.services.map((s) => ({ path: `/services/${c.slug}/${s.slug}`, label: s.title, group: "Services" as const }))
    ),
    ...INDUSTRY_LINKS.map((i) => ({ path: i.href, label: i.label, group: "Industry pages" as const })),
    ...posts.map((p) => ({ path: `/blog/${p.slug}`, label: p.title, group: "Blog posts" as const })),
    ...projects.map((p) => ({ path: `/portfolio/${p.slug}`, label: p.title, group: "Portfolio" as const })),
  ];
}
