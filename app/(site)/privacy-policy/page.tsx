import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/site";
import LegalPage from "../LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How MegaWebStudio collects, uses and protects the personal information you share with us.",
  alternates: { canonical: "/privacy-policy" },
};

export default async function PrivacyPolicyPage() {
  const { siteName, contactEmail, address } = await getSiteSettings();

  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      intro={`${siteName} ("we", "us", "our") respects your privacy. This policy explains what personal information we collect through this website, why we collect it, and how we keep it safe.`}
      sections={[
        {
          heading: "Information we collect",
          body: [
            "When you submit our contact or quote form we collect your name, email address, phone number, the service you are interested in, your budget range and the project details you choose to share.",
            "Like most websites, our servers may record basic technical data such as your IP address, browser type and the pages you visit. We use this only to keep the site secure and working well.",
          ],
        },
        {
          heading: "How we use your information",
          body: [
            "We use the details you send us to reply to your inquiry, prepare proposals and quotes, and deliver the services you request.",
            "We do not use your details for unrelated marketing without your consent, and we never sell or rent your personal data to anyone.",
          ],
        },
        {
          heading: "Storage and security",
          body: [
            "Inquiries are stored in a secured database that only authorised team members can access through a password-protected admin panel.",
            "We keep inquiry data only for as long as needed to respond to you and to meet legal or accounting obligations.",
          ],
        },
        {
          heading: "Cookies",
          body: [
            "This website does not use advertising or tracking cookies. A strictly necessary cookie is used only to keep administrators signed in to the admin panel.",
          ],
        },
        {
          heading: "Third-party links",
          body: [
            "Our website may link to other sites such as WhatsApp or social networks. Their privacy practices are governed by their own policies.",
          ],
        },
        {
          heading: "Your rights",
          body: [
            `You can ask us to access, correct or delete the personal information we hold about you at any time by emailing ${contactEmail}.`,
          ],
        },
        {
          heading: "Contact",
          body: [`${siteName}, ${address}. Email: ${contactEmail}.`],
        },
      ]}
    />
  );
}
