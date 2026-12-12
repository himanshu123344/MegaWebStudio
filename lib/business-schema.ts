import { OWNER } from "./owner";
import { BUSINESS_ID, SITE_URL, type NavCategory, type SiteSettingsData } from "./site";
import type { Testimonial } from "./testimonials";

const AREAS = ["Noida", "Greater Noida", "Delhi", "Gurugram", "Ghaziabad", "Faridabad"];

/**
 * The one full business node (JSON-LD). Render it on the home page only. Every other page points to it
 * with { "@id": BUSINESS_ID }. Never repeat the ProfessionalService type there: without an address it is reported
 * as an invalid LocalBusiness.
 */
export function businessSchema(settings: SiteSettingsData, categories: NavCategory[], reviews: Testimonial[]) {
  const sameAs = Object.values(settings.socialLinks).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "Organization"],
    "@id": BUSINESS_ID,
    name: settings.siteName,
    description: settings.footerAbout,
    slogan: settings.tagline,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    image: `${SITE_URL}/opengraph-image.jpg`,
    email: settings.contactEmail,
    telephone: settings.contactPhone,
    priceRange: "₹₹",
    areaServed: [...AREAS.map((name) => ({ "@type": "City", name })), { "@type": "Country", name: "India" }],
    address: /noida/i.test(settings.address)
      ? {
          "@type": "PostalAddress",
          // Only a real street part goes in; "Noida, Uttar Pradesh, India" is just the city.
          ...(/^noida\b/i.test(settings.address.trim()) ? {} : { streetAddress: settings.address.split(",")[0].trim() }),
          addressLocality: "Noida",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        }
      : { "@type": "PostalAddress", streetAddress: settings.address, addressCountry: "IN" },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: settings.contactPhone,
      email: settings.contactEmail,
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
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
    founder: { "@type": "Person", name: OWNER.name, jobTitle: OWNER.role, ...(sameAs.length ? { sameAs } : {}) },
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
