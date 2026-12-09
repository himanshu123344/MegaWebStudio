import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import JsonLd from "@/app/components/JsonLd";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import { prisma } from "@/lib/prisma";
import { getNavCategories, getSiteSettings, SITE_URL, whatsappLink } from "@/lib/site";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, categories, posts] = await Promise.all([
    getSiteSettings(),
    getNavCategories(),
    prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: 3,
      select: { slug: true, title: true },
    }),
  ]);
  const sameAs = Object.values(settings.socialLinks).filter(Boolean);
  const wa = whatsappLink(settings.whatsappNumber, "Hi MetaWebStudio, I'd like to discuss a project.");

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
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
            areaServed: [{ "@type": "Country", name: "India" }, "Worldwide"],
            address: /noida/i.test(settings.address)
              ? { "@type": "PostalAddress", streetAddress: settings.address.split(",")[0].trim(), addressLocality: "Noida", addressRegion: "Uttar Pradesh", addressCountry: "IN" }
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
              availableLanguage: ["English", "Hindi"],
            },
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
      <Footer settings={settings} categories={categories} posts={posts} />
      {wa && <WhatsAppButton href={wa} />}
    </>
  );
}
