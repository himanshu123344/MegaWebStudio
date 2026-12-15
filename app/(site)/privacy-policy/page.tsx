import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo-override";
import { getSiteSettings } from "@/lib/site";
import { chatProvider } from "@/lib/chat-provider";
import LegalPage from "../LegalPage";

export async function generateMetadata(): Promise<Metadata> {
  return seoMetadata({
    title: "Privacy Policy | Meta Web Studio",
    description:
      "Read how Meta Web Studio collects, uses and protects your personal information when you use our website and services.",
    path: "/privacy-policy",
  });
}

export default async function PrivacyPolicyPage() {
  const { siteName, contactEmail } = await getSiteSettings();
  const chat = chatProvider();

  return (
    <LegalPage
      title="Privacy Policy"
      updated="13 December 2026"
      intro={`This policy explains what personal information ${siteName} collects, how we use it and the choices you have.`}
      sections={[
        { heading: "Who we are", body: [`${siteName}, an independent web studio. Contact: ${contactEmail}.`] },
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
          heading: "Cookies and tracking",
          id: "cookies",
          body: [
            "When you first visit, a banner asks for your choice. Nothing that tracks you is loaded until you choose, and choosing \"Reject All\" keeps it that way.",
            "Strictly necessary (always on): a small record of your cookie choice (stored in your browser's local storage and in a first-party cookie called mws_consent for up to 6 months), the Cloudflare Turnstile security check on the contact form, which protects it from spam bots, and a login cookie used only in the private admin area.",
            "Analytics (only with your consent): Google Analytics, loaded through Google Tag Manager, to understand which pages are visited and how the site can be improved. Google may set cookies such as _ga for this.",
            "Marketing (only with your consent): ad measurement tags such as Meta Pixel or Google Ads, used to see whether ads bring visitors to the site. These may set cookies such as _fbp or _gcl_au.",
            "You can change or withdraw your choice at any time using \"Cookie Settings\" in the footer of every page. You can also delete cookies in your browser settings.",
          ],
        },
        {
          heading: "Push notifications",
          id: "push",
          body: [
            "If you allow marketing cookies, a small box may ask whether you want updates from us. Your browser's own permission popup appears only if you click \"Yes\". If you close the box, it stays away for 30 days; we remember this in your browser's local storage.",
            "We send notifications through OneSignal. Nothing from OneSignal loads until you say yes and allow notifications in your browser. After that, OneSignal receives a subscription ID for your browser, its type and language, your time zone, your IP address and how you use the notifications.",
            "To stop them, block notifications for this site in your browser settings, or turn off Marketing under \"Cookie Settings\" in the footer. This ends the subscription in that browser. To have the record deleted from OneSignal as well, email us at " + contactEmail + ".",
          ],
        },
        ...(chat ? [{
          heading: "Chat assistant",
          id: "chat",
          body: [
            `The chat on this site is answered by an AI model, not a person. What you type is sent to ${
              chat === "gemini" ? "Google, which runs the Gemini model," : "Anthropic, which runs the Claude model,"
            } to write the reply.${chat === "gemini" ? " Google may use this text to improve its products." : ""} Please do not share passwords, payment details or other sensitive information in it.`,
            "Chats are not saved on this website. If you send the quote form from the chat window, the chat is included with your enquiry so the request is clear.",
          ],
        }] : []),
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
