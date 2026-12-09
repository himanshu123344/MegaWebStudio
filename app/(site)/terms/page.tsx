import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/site";
import LegalPage from "../LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms that apply when you use the MegaWebStudio website or engage us for digital services.",
  alternates: { canonical: "/terms" },
};

export default async function TermsPage() {
  const { siteName, contactEmail } = await getSiteSettings();

  return (
    <LegalPage
      title="Terms & Conditions"
      updated="December 2026"
      intro={`These terms apply to your use of the ${siteName} website and to any services you engage us for. By using this website or accepting a proposal from us, you agree to these terms.`}
      sections={[
        {
          heading: "Use of this website",
          body: [
            "The content on this website is provided for general information. We work to keep it accurate and up to date, but it does not form a binding offer.",
            "You agree not to misuse the website, attempt to gain unauthorised access to it, or submit false or harmful information through its forms.",
          ],
        },
        {
          heading: "Proposals, pricing and payment",
          body: [
            "Prices shown on the website are starting prices. Each project is confirmed through a written proposal or quotation that sets out the scope, timeline and fees.",
            "Unless agreed otherwise in writing, projects are billed in milestones, with an advance payment before work begins. Applicable taxes (including GST) are charged in addition to quoted fees.",
            "Monthly marketing services are billed in advance and can be cancelled with 30 days' written notice.",
          ],
        },
        {
          heading: "Client responsibilities",
          body: [
            "You agree to provide content, feedback, access credentials and approvals in a timely way. Delays in receiving these may move delivery dates.",
            "You confirm that any material you supply (text, images, logos) is yours to use or properly licensed.",
          ],
        },
        {
          heading: "Revisions and changes in scope",
          body: [
            "Each proposal includes a stated number of revision rounds. Work outside the agreed scope is quoted separately before it starts.",
          ],
        },
        {
          heading: "Intellectual property",
          body: [
            "Once all fees are paid in full, ownership of the final deliverables created specifically for you transfers to you.",
            "Third-party software, plugins, fonts and stock assets remain subject to their own licences. We may show completed work in our portfolio unless you ask us not to in writing.",
          ],
        },
        {
          heading: "Hosting, maintenance and third-party services",
          body: [
            "Hosting, domains, payment gateways and other third-party services are provided by their respective vendors and are subject to their terms. We are not responsible for outages or changes made by those providers.",
          ],
        },
        {
          heading: "Marketing results",
          body: [
            "SEO, AI search and advertising results depend on factors outside our control, such as search engine algorithms and competition. We commit to best practices and transparent reporting, but we do not guarantee specific rankings or revenue.",
          ],
        },
        {
          heading: "Limitation of liability",
          body: [
            `To the extent permitted by law, ${siteName}'s total liability for any claim relating to a project is limited to the fees paid for that project. We are not liable for indirect or consequential losses.`,
          ],
        },
        {
          heading: "Governing law",
          body: ["These terms are governed by the laws of India. Courts in Uttar Pradesh, India have jurisdiction over any disputes."],
        },
        {
          heading: "Contact",
          body: [`Questions about these terms? Email us at ${contactEmail}.`],
        },
      ]}
    />
  );
}
