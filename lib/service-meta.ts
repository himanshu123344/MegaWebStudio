import { SERVICE_CONTENT } from "./content/services";

/** Short positioning tag shown above each service title on cards. */
export const SERVICE_TAGS: Record<string, string> = {
  "ecommerce-website-designing": "D2C Storefront UX",
  "website-redesigning": "Modernisation & SEO Safe",
  "mobile-responsive-designing": "Mobile-First & Adaptive UX",
  "php-website-development": "Custom Backend & Portals",
  "ecommerce-website-development": "Full-Stack Commerce",
  "wordpress-website-development": "Custom Themes & CMS",
  "crm-software-development": "Pipeline & Workflow Automation",
  "pdf-brochure-design": "Sales Decks & Brochures",
  "logo-designing": "Brand Identity Systems",
  "social-media-post-design": "Scroll-Stopping Creatives",
  "android-app-development": "Kotlin & Cross-Platform",
  "ios-app-development": "Swift & App Store Ready",
  "search-engine-optimization": "Technical & Content SEO",
  "ai-seo-geo-optimization": "ChatGPT, Gemini & AI Overviews",
  "google-adwords-ppc": "High-Intent Search Ads",
  "social-media-marketing": "Community & Brand Growth",
  "meta-ads-lead-generation": "Facebook & Instagram Funnels",
};

export const serviceTag = (slug: string, fallback: string) => SERVICE_TAGS[slug] ?? fallback;

type CategoryWithServices = {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  icon: string;
  services: { id: string; slug: string; title: string; heroDesc: string; ogImage: string | null }[];
};

/** Puts the category's flagship service (same slug as the category) first, the rest alphabetically. */
export function sortServices<T extends { slug: string; title: string }>(categorySlug: string, services: T[]): T[] {
  return [...services].sort((a, b) =>
    a.slug === categorySlug ? -1 : b.slug === categorySlug ? 1 : a.title.localeCompare(b.title)
  );
}

/** Shapes DB categories into the plain data the service cards / explorer need. */
export function toExplorerCategories(categories: CategoryWithServices[]) {
  return categories.map((c) => ({
    id: c.id,
    slug: c.slug,
    title: c.title,
    shortDesc: c.shortDesc,
    services: sortServices(c.slug, c.services).map((s) => ({
      id: s.id,
      slug: s.slug,
      title: s.title,
      heroDesc: SERVICE_CONTENT[s.slug]?.intro ?? s.heroDesc,
      image: s.ogImage,
      tag: serviceTag(s.slug, c.title),
      categorySlug: c.slug,
      categoryIcon: c.icon,
    })),
  }));
}
