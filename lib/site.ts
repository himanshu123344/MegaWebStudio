import { cache } from "react";
import { prisma } from "./prisma";
import { parseJson } from "./json";
import { EMPTY_OFFER, parseOffer, type Offer } from "./offer";
import { sortServices } from "./service-meta";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
/** "@id" of the business in structured data. The full node lives on the home page (lib/business-schema.ts). */
export const BUSINESS_ID = `${SITE_URL}/#business`;

/** Shown instead of an address: the studio works remotely and has no office open to visitors. */
export const SERVICE_AREA = "Serving businesses across India";

export type Stat = { label: string; value: string };
export const SOCIAL_KEYS = ["linkedin", "upwork", "fiverr", "behance", "instagram", "facebook", "twitter", "youtube"] as const;
export type SocialLinks = Partial<Record<(typeof SOCIAL_KEYS)[number], string>>;

export type SiteSettingsData = {
  siteName: string;
  tagline: string;
  headerCtaText: string;
  footerAbout: string;
  contactEmail: string;
  contactPhone: string;
  whatsappNumber: string;
  socialLinks: SocialLinks;
  homeStats: Stat[];
  offer: Offer;
};

export const DEFAULT_SETTINGS: SiteSettingsData = {
  siteName: "Meta Web Studio",
  tagline: "Website design, development and digital marketing for growing businesses.",
  headerCtaText: "Get a Quote",
  footerAbout:
    "Meta Web Studio is a web design and development studio. We build fast websites, apps and SEO systems that bring in real leads for businesses across India.",
  contactEmail: "info@metawebstudio.in",
  contactPhone: "+91 95402-26920",
  whatsappNumber: "919540226920",
  socialLinks: {},
  homeStats: [
    { label: "Industries Served", value: "8" },
    { label: "Reply Time", value: "24h" },
    { label: "Direct Contact, No Middleman", value: "1:1" },
    { label: "Years of Experience", value: "6+" },
  ],
  offer: EMPTY_OFFER,
};

/** True when text names an amount of money. Prices are shown only on the pricing page. */
export function hasPrice(text: string) {
  return /[₹$€£]|\bRs\.?\s*\d|\bINR\b|\bUSD\b|\{price:/i.test(text);
}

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
    socialLinks: realProfiles(parseJson<SocialLinks>(row.socialLinks, {})),
    // A stat such as "Websites From ₹8,000" is left out: prices appear only on the pricing page.
    homeStats: parseJson<Stat[]>(row.homeStats, DEFAULT_SETTINGS.homeStats).filter((s) => !hasPrice(`${s.label} ${s.value}`)),
    offer: parseOffer(row.offer),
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

/** Link for the site's own WhatsApp buttons (app/whatsapp/route.ts forwards to the chat). Null when no number is set. */
export function whatsappHref(number: string) {
  return /\d/.test(number) ? "/whatsapp" : null;
}

/** Direct wa.me link, for emails. */
export function whatsappLink(number: string, text?: string) {
  const digits = number.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
