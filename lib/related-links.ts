/**
 * Contextual service links shown at the end of blog posts and case studies
 * (internal-linking plan from the SEO content pack).
 */
export type RelatedLink = { label: string; href: string };

const S = {
  webDesign: { label: "website designing services", href: "/services/website-designing" },
  redesign: { label: "redesign your website", href: "/services/website-designing/website-redesigning" },
  webDev: { label: "website development services", href: "/services/website-development" },
  wordpress: { label: "WordPress website development", href: "/services/website-development/wordpress-website-development" },
  ecomDesign: { label: "eCommerce website designing", href: "/services/website-designing/ecommerce-website-designing" },
  ecomDev: { label: "eCommerce website development", href: "/services/website-development/ecommerce-website-development" },
  crm: { label: "custom web portal and CRM development", href: "/services/website-development/crm-software-development" },
  apps: { label: "mobile app development services", href: "/services/mobile-app-development" },
  logo: { label: "logo and brand identity design", href: "/services/graphics-designing/logo-designing" },
  graphics: { label: "graphic design services", href: "/services/graphics-designing" },
  marketing: { label: "digital marketing services", href: "/services/digital-marketing" },
  seo: { label: "SEO services", href: "/services/digital-marketing/search-engine-optimization" },
  geo: { label: "AI SEO and GEO service", href: "/services/digital-marketing/ai-seo-geo-optimization" },
  metaAds: { label: "Meta Ads lead generation", href: "/services/digital-marketing/meta-ads-lead-generation" },
  pricing: { label: "pricing", href: "/pricing" },
  clinic: { label: "clinic website design", href: "/industries/clinic-website-design" },
  realEstate: { label: "real estate website design", href: "/industries/real-estate-website-design" },
} satisfies Record<string, RelatedLink>;

const BLOG: Record<string, RelatedLink[]> = {
  "ai-seo-geo-optimization-guide": [S.geo, S.seo, S.pricing],
  "high-converting-website-design-checklist": [S.webDesign, S.redesign, S.pricing],
  "wordpress-vs-nextjs-for-business": [S.wordpress, S.webDev, S.pricing],
  "ecommerce-website-development-cost-india": [S.ecomDev, S.ecomDesign, S.pricing],
  "website-development-cost-india": [S.webDev, S.wordpress, S.webDesign, S.pricing],
};

const PROJECT: Record<string, RelatedLink[]> = {
  "luxecart-fashion-store": [S.ecomDesign, S.ecomDev],
  "swiftride-mobility-app": [S.apps],
  "veloce-ev-brand-identity": [S.logo, S.graphics],
  "scalepulse-b2b-growth-engine": [S.marketing, S.metaAds],
  "medcore-diagnostics-portal": [S.webDev, S.crm],
  "fintech-expense-dashboard": [S.webDev, S.crm],
  "brightsmile-dental-clinic-website": [S.clinic, S.webDesign],
  "greenaxis-real-estate-microsite": [S.realEstate, S.metaAds],
};

/** Fallback by portfolio category, for projects added later in the admin panel. */
const CATEGORY: Record<string, RelatedLink[]> = {
  "Website Design": [S.webDesign, S.webDev],
  Ecommerce: [S.ecomDesign, S.ecomDev],
  WordPress: [S.wordpress, S.webDesign],
  "Mobile Apps": [S.apps],
  Branding: [S.logo, S.graphics],
  "Digital Marketing": [S.marketing, S.seo],
};

export function blogLinks(slug: string, category: string): RelatedLink[] {
  return BLOG[slug] ?? (/market|seo/i.test(category) ? [S.marketing, S.seo] : [S.webDesign, S.webDev]);
}

export function projectLinks(slug: string, category: string): RelatedLink[] {
  return PROJECT[slug] ?? CATEGORY[category] ?? [S.webDesign, S.webDev];
}
