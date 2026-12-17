import type { Metadata } from "next";
import { seoMetadata } from "@/lib/seo-override";
import { getSiteSettings } from "@/lib/site";
import { getTermsContent } from "@/lib/cms/docs/pages";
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
  const [content, { siteName, contactEmail }] = await Promise.all([getTermsContent(), getSiteSettings()]);
  return <LegalPage content={content} values={{ siteName, email: contactEmail }} />;
}
