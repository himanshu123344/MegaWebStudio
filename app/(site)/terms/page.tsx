import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo-override";
import { getSiteSettings } from "@/lib/site";
import LegalPage from "../LegalPage";

export async function generateMetadata(): Promise<Metadata> {
  return seoMetadata({
    title: "Terms of Service | Meta Web Studio",
    description:
      "The terms that apply when you use the Meta Web Studio website or hire us for web design, development or marketing services.",
    path: "/terms",
  });
}

export default async function TermsPage() {
  const { siteName, contactEmail } = await getSiteSettings();

  return (
    <LegalPage
      title="Terms of Service"
      updated="December 2026"
      intro={`These terms apply when you use the ${siteName} website or hire us for our services.`}
      sections={[
        {
          heading: "Services",
          body: [
            "We provide web design, development, graphic design, app development and digital marketing services as described in each written quote or agreement.",
          ],
        },
        {
          heading: "Quotes and payment",
          body: [
            "Work begins after you approve a written quote and pay the agreed advance. Remaining payments follow the milestones in the quote. Prices exclude third-party costs unless stated.",
          ],
        },
        {
          heading: "Client responsibilities",
          body: ["You agree to provide content, images and feedback on time and to own or have permission to use the material you supply."],
        },
        {
          heading: "Timelines",
          body: ["Delivery dates depend on timely feedback and content. Delays from the client side may extend the schedule."],
        },
        {
          heading: "Ownership",
          body: [
            "After full payment, you own the final website design and content created for you. We keep ownership of our tools, frameworks and general know-how, and may show the finished work in our portfolio unless you ask us not to.",
          ],
        },
        {
          heading: "Third-party services",
          body: ["Hosting, plugins, domains and ad platforms are provided by third parties and are subject to their own terms."],
        },
        {
          heading: "No guarantee of rankings or sales",
          body: ["We follow best practice but cannot guarantee specific search rankings, traffic or revenue."],
        },
        {
          heading: "Limitation of liability",
          body: ["To the extent permitted by law, our liability is limited to the amount you paid for the service in question."],
        },
        {
          heading: "Governing law",
          body: ["These terms are governed by the laws of India, and Indian courts have jurisdiction."],
        },
        { heading: "Contact", body: [contactEmail] },
      ]}
    />
  );
}
