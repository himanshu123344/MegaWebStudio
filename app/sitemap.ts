import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { getPublicPosts } from "@/lib/public-posts";
import { INDUSTRY_LINKS } from "@/lib/content/industries";
import { SITE_URL } from "@/lib/site";

/** Last content update for pages whose copy lives in code (static pages and service categories). */
const CONTENT_UPDATED = new Date("2026-12-14");

/** Pages whose copy changed after CONTENT_UPDATED, with the date of that change. */
const PAGE_UPDATED: Record<string, Date> = {
  "/services/website-designing": new Date("2026-12-18"),
  "/services/website-designing/ecommerce-website-designing": new Date("2026-12-18"),
  "/services/website-designing/website-redesigning": new Date("2026-12-18"),
  "/services/website-designing/mobile-responsive-designing": new Date("2026-12-18"),
  "/services/website-development/crm-software-development": new Date("2026-12-19"),
  "/services/website-development/ecommerce-website-development": new Date("2026-12-19"),
  "/services/website-development/php-website-development": new Date("2026-12-19"),
  "/services/website-development/wordpress-website-development": new Date("2026-12-19"),
  "/services/graphics-designing/logo-designing": new Date("2026-12-19"),
  "/services/graphics-designing/pdf-brochure-design": new Date("2026-12-19"),
  "/services/graphics-designing/social-media-post-design": new Date("2026-12-19"),
  "/services/mobile-app-development/android-app-development": new Date("2026-12-19"),
  "/services/mobile-app-development/ios-app-development": new Date("2026-12-19"),
  "/services/digital-marketing/ai-seo-geo-optimization": new Date("2026-12-19"),
  "/design-concepts": new Date("2026-12-26"),
  "/website-development-company-noida": new Date("2026-12-26"),
};
const updated = (path: string, ...dates: Date[]) =>
  [PAGE_UPDATED[path] ?? CONTENT_UPDATED, ...dates].reduce((a, b) => (b > a ? b : a));

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, posts, projects] = await Promise.all([
    prisma.serviceCategory.findMany({ include: { services: { select: { slug: true, updatedAt: true } } } }),
    getPublicPosts(),
    prisma.project.findMany({ where: { concept: false }, select: { slug: true, updatedAt: true } }),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { path: "", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/contact", priority: 0.9 },
    { path: "/pricing", priority: 0.8 },
    { path: "/portfolio", priority: 0.8 },
    { path: "/design-concepts", priority: 0.7 },
    { path: "/website-development-company-noida", priority: 0.8 },
    { path: "/about", priority: 0.7 },
    { path: "/blog", priority: 0.7 },
    { path: "/privacy-policy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
  ].map(({ path, priority }) => ({ url: `${SITE_URL}${path}`, lastModified: updated(path), priority }));

  return [
    ...staticRoutes,
    ...categories.map((cat) => ({ url: `${SITE_URL}/services/${cat.slug}`, lastModified: updated(`/services/${cat.slug}`), priority: 0.8 })),
    ...categories.flatMap((cat) =>
      cat.services.map((srv) => ({
        url: `${SITE_URL}/services/${cat.slug}/${srv.slug}`,
        // Service copy lives in lib/content/services.ts, so use whichever is newer.
        lastModified: updated(`/services/${cat.slug}/${srv.slug}`, srv.updatedAt),
        priority: 0.8,
      }))
    ),
    ...INDUSTRY_LINKS.map(({ href }) => ({ url: `${SITE_URL}${href}`, lastModified: CONTENT_UPDATED, priority: 0.8 })),
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.updatedAt, priority: 0.6 })),
    ...projects.map((p) => ({ url: `${SITE_URL}/portfolio/${p.slug}`, lastModified: p.updatedAt, priority: 0.5 })),
  ];
}
