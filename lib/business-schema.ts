import { BUSINESS_ID, SITE_URL, type NavCategory, type SiteSettingsData } from "./site";
import type { Testimonial } from "./testimonials";

/** Markets the services are offered in, for the Service schema on service and industry pages (and the business node). */
export const SERVICE_AREAS = [
  { "@type": "Country", name: "India" },
  { "@type": "Country", name: "United States" },
  { "@type": "Country", name: "United Kingdom" },
  { "@type": "Continent", name: "Europe" },
];

/**
 * The one full business node (JSON-LD). Render it on the home page only. Every other page points to it
 * with { "@id": BUSINESS_ID }.
 * The type is plain Organization on purpose: the site shows no address, and LocalBusiness types (ProfessionalService
 * included) are reported as invalid without one.
 */
export function businessSchema(settings: SiteSettingsData, categories: NavCategory[], reviews: Testimonial[]) {
  const sameAs = Object.values(settings.socialLinks).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": BUSINESS_ID,
    name: settings.siteName,
    description: settings.footerAbout,
    slogan: settings.tagline,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    image: `${SITE_URL}/opengraph-image.jpg`,
    email: settings.contactEmail,
    telephone: settings.contactPhone,
    areaServed: [
      { "@type": "City", name: "Noida" },
      { "@type": "AdministrativeArea", name: "Delhi NCR" },
      ...SERVICE_AREAS,
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: settings.contactPhone,
      email: settings.contactEmail,
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00",
      },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: categories.map((c) => ({
        "@type": "OfferCatalog",
        name: c.title,
        url: `${SITE_URL}/services/${c.slug}`,
        itemListElement: c.services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, url: `${SITE_URL}/services/${c.slug}/${s.slug}` },
        })),
      })),
    },
    ...(sameAs.length ? { sameAs } : {}),
    // Review markup only exists when real, published reviews exist.
    ...(reviews.length
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: (reviews.reduce((n, r) => n + r.rating, 0) / reviews.length).toFixed(1),
            reviewCount: reviews.length,
            bestRating: 5,
            worstRating: 1,
          },
          review: reviews.map((r) => ({
            "@type": "Review",
            author: { "@type": "Person", name: r.name },
            reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 1 },
            reviewBody: r.quote,
            datePublished: r.createdAt.slice(0, 10),
          })),
        }
      : {}),
  };
}
