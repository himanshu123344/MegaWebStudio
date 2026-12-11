import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site";
import LegalPage from "../LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy | Meta Web Studio",
  description:
    "Read how Meta Web Studio collects, uses and protects your personal information when you use our website and services.",
  path: "/privacy-policy",
});

export default async function PrivacyPolicyPage() {
  const { siteName, contactEmail, address } = await getSiteSettings();

  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      intro={`This policy explains what personal information ${siteName} collects, how we use it and the choices you have.`}
      sections={[
        { heading: "Who we are", body: [`${siteName}, ${address}. Contact: ${contactEmail}.`] },
        {
          heading: "Information we collect",
          body: [
            "Details you give us through forms, email, phone or WhatsApp, such as name, email, phone number, company and project details.",
            "We also collect basic usage data such as pages visited, device type and approximate location through analytics tools and cookies.",
          ],
        },
        {
          heading: "How we use it",
          body: ["To reply to your enquiries, provide quotes and services, improve our website, send updates you have asked for and meet legal obligations."],
        },
        {
          heading: "Sharing",
          body: [
            "We do not sell your personal data. We may share it with trusted service providers such as hosting, email and analytics tools, only as needed to run our business, or when required by law.",
          ],
        },
        {
          heading: "Cookies",
          body: ["We use cookies for analytics and to improve your experience. You can disable cookies in your browser settings."],
        },
        {
          heading: "Data security",
          body: ["We use reasonable technical and organisational measures to protect your information, but no online system is completely secure."],
        },
        {
          heading: "Your rights",
          body: [`You can ask us to access, correct or delete your personal data by emailing ${contactEmail}.`],
        },
        { heading: "Changes", body: ["We may update this policy and will change the date above when we do."] },
      ]}
    />
  );
}
