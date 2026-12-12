import { getSiteSettings, whatsappLink } from "@/lib/site";

// Every WhatsApp button links here. Linking to wa.me directly put one external link on each page, and WhatsApp answers
// site crawlers with 429, which SEO tools report as broken links. robots.ts keeps crawlers out of this path.
// Built with the site and refreshed whenever settings are saved, so a tap never waits for the database.
export const dynamic = "force-static";

export async function GET() {
  const { whatsappNumber, siteName } = await getSiteSettings();
  const url = whatsappLink(whatsappNumber, `Hi ${siteName}, I'd like to discuss a project.`) ?? "/contact";
  return new Response(null, { status: 302, headers: { Location: url } });
}
