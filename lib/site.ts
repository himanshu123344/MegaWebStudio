import { cache } from "react";
import { prisma } from "./prisma";
import { parseJson } from "./json";
import { sortServices } from "./service-meta";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

export type Stat = { label: string; value: string };
export type SocialLinks = Partial<Record<"linkedin" | "instagram" | "facebook" | "twitter" | "youtube", string>>;

export type SiteSettingsData = {
  siteName: string;
  tagline: string;
  headerCtaText: string;
  footerAbout: string;
  contactEmail: string;
  contactPhone: string;
  whatsappNumber: string;
  address: string;
  socialLinks: SocialLinks;
  homeStats: Stat[];
};

export const DEFAULT_SETTINGS: SiteSettingsData = {
  siteName: "Meta Web Studio",
  tagline: "Website design, development and digital marketing in Noida.",
  headerCtaText: "Get a Quote",
  footerAbout:
    "Meta Web Studio is a web design and digital marketing agency in Sector 63, Noida. We build fast websites, apps and SEO systems that bring in real leads for businesses across India, the USA, the UK and Europe.",
  contactEmail: "info@metawebstudio.in",
  contactPhone: "+91 95402-26920",
  whatsappNumber: "919540226920",
  address: "Sector 63, Noida, Uttar Pradesh, India",
  socialLinks: {},
  homeStats: [
    { label: "Projects Completed", value: "150+" },
    { label: "Services Offered", value: "18+" },
    { label: "Industries Served", value: "12+" },
    { label: "Years of Experience", value: "6+" },
  ],
};

/** Drop placeholder links such as "https://facebook.com" that point at no actual profile. */
function realProfiles(links: SocialLinks): SocialLinks {
  const out: SocialLinks = {};
  for (const [key, url] of Object.entries(links) as [keyof SocialLinks, string | undefined][]) {
    try {
      if (url && new URL(url).pathname.replace(/\/+$/, "")) out[key] = url;
    } catch {
      // Ignore malformed URLs.
    }
  }
  return out;
}

/** Site-wide settings (deduplicated per request with React cache). */
export const getSiteSettings = cache(async (): Promise<SiteSettingsData> => {
  const row = await prisma.siteSettings.findUnique({ where: { id: "default" } });
  if (!row) return DEFAULT_SETTINGS;
  return {
    siteName: row.siteName,
    tagline: row.tagline,
    headerCtaText: row.headerCtaText,
    footerAbout: row.footerAbout,
    contactEmail: row.contactEmail,
    contactPhone: row.contactPhone,
    whatsappNumber: row.whatsappNumber,
    address: row.address,
    socialLinks: realProfiles(parseJson<SocialLinks>(row.socialLinks, {})),
    homeStats: parseJson<Stat[]>(row.homeStats, DEFAULT_SETTINGS.homeStats),
  };
});

/** Service categories with their services, in display order. */
export const getCategories = cache(async () =>
  prisma.serviceCategory.findMany({
    orderBy: { order: "asc" },
    include: { services: { orderBy: { title: "asc" } } },
  })
);

export type NavCategory = {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  icon: string;
  services: { id: string; slug: string; title: string }[];
};

export async function getNavCategories(): Promise<NavCategory[]> {
  const cats = await getCategories();
  return cats.map((c) => ({
    id: c.id,
    slug: c.slug,
    title: c.title,
    shortDesc: c.shortDesc,
    icon: c.icon,
    services: sortServices(c.slug, c.services).map((s) => ({ id: s.id, slug: s.slug, title: s.title })),
  }));
}

export function whatsappLink(number: string, text?: string) {
  const digits = number.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
