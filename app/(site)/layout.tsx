import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import JsonLd from "@/app/components/JsonLd";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import GoogleTagManager from "@/app/components/GoogleTagManager";
import MetaPixel from "@/app/components/MetaPixel";
import ContactClickTracking from "@/app/components/ContactClickTracking";
import ChatWidget from "@/app/components/ChatWidget";
import OfferBar from "@/app/components/OfferBar";
import EnquiryDrawer from "@/app/components/EnquiryDrawer";
import TopBar from "@/app/components/TopBar";
import SmoothScroll from "@/app/components/SmoothScroll";
import CookieConsent from "@/app/components/CookieConsent";
import PushPrompt from "@/app/components/PushPrompt";
import { BUSINESS_ID, getNavCategories, getSiteSettings, SITE_URL, whatsappHref } from "@/lib/site";
import { chatProvider } from "@/lib/chat-provider";
import { prisma } from "@/lib/prisma";
import { hasPlaceholder } from "@/lib/testimonials";
import { getSiteContent } from "@/lib/cms/docs/site";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [site, settings, categories, reviewRows] = await Promise.all([
    getSiteContent(),
    getSiteSettings(),
    getNavCategories(),
    // Published client reviews for the enquiry popup slider. None published: the popup shows how we work instead.
    prisma.testimonial.findMany({ where: { published: true }, orderBy: [{ order: "asc" }, { createdAt: "desc" }], take: 6 }).catch(() => []),
  ]);
  const reviews = reviewRows
    .filter((r) => !hasPlaceholder(r))
    .map(({ name, role, company, quote, rating }) => ({ name, role, company, quote, rating }));
  const wa = whatsappHref(settings.whatsappNumber);

  return (
    <>
      <GoogleTagManager />
      <MetaPixel />
      <ContactClickTracking />
      <SmoothScroll />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: settings.siteName,
          url: SITE_URL,
          inLanguage: "en-IN",
          publisher: { "@id": BUSINESS_ID },
        }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-slate-900 focus:text-white focus:font-semibold"
      >
        Skip to content
      </a>
      <OfferBar offer={settings.offer} />
      <TopBar phone={settings.contactPhone} email={settings.contactEmail} whatsapp={wa} text={site.topBar} />
      <Navbar
        categories={categories}
        siteName={settings.siteName}
        ctaText={settings.headerCtaText}
        phone={settings.contactPhone}
        whatsapp={wa}
        links={site.menu.links}
      />
      <main id="main" className="min-h-[60vh]">
        {children}
      </main>
      <Footer settings={settings} categories={categories} text={site.footer} />
      {/* Appears once GEMINI_API_KEY or ANTHROPIC_API_KEY is set */}
      {chatProvider() && <ChatWidget services={categories.flatMap((c) => c.services.map((s) => s.title))} phone={settings.contactPhone} text={site.chat} />}
      {wa && <WhatsAppButton href={wa} raised={chatProvider() !== null} />}
      <EnquiryDrawer
        offer={settings.offer}
        services={categories.flatMap((c) => c.services.map((s) => s.title))}
        phone={settings.contactPhone}
        whatsapp={wa}
        reviews={reviews}
        text={site.popup}
      />
      <PushPrompt />
      <CookieConsent />
    </>
  );
}
