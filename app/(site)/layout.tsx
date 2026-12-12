import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import JsonLd from "@/app/components/JsonLd";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import GoogleTagManager from "@/app/components/GoogleTagManager";
import MetaPixel from "@/app/components/MetaPixel";
import OfferBar from "@/app/components/OfferBar";
import TopBar from "@/app/components/TopBar";
import SmoothScroll from "@/app/components/SmoothScroll";
import CookieConsent from "@/app/components/CookieConsent";
import { getNavCategories, getSiteSettings, SITE_URL, whatsappLink } from "@/lib/site";
import { OWNER } from "@/lib/owner";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, categories] = await Promise.all([getSiteSettings(), getNavCategories()]);
  const sameAs = Object.values(settings.socialLinks).filter(Boolean);
  const AREAS = ["Noida", "Greater Noida", "Delhi", "Gurugram", "Ghaziabad", "Faridabad"];
  const wa = whatsappLink(settings.whatsappNumber, "Hi Meta Web Studio, I'd like to discuss a project.");

  return (
    <>
      <GoogleTagManager />
      <MetaPixel />
      <SmoothScroll />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": ["ProfessionalService", "Organization"],
            "@id": `${SITE_URL}/#organization`,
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
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            name: settings.siteName,
            url: SITE_URL,
            inLanguage: "en-IN",
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
        ]}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-slate-900 focus:text-white focus:font-semibold"
      >
        Skip to content
      </a>
      <OfferBar offer={settings.offer} />
      <TopBar phone={settings.contactPhone} email={settings.contactEmail} address={settings.address} whatsapp={wa} />
      <Navbar
        categories={categories}
        siteName={settings.siteName}
        ctaText={settings.headerCtaText}
        phone={settings.contactPhone}
        whatsapp={wa}
      />
      <main id="main" className="min-h-[60vh]">
        {children}
      </main>
      <Footer settings={settings} categories={categories} />
      {wa && <WhatsAppButton href={wa} />}
      <CookieConsent />
    </>
  );
}
