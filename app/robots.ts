import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // /whatsapp only forwards to a chat; ?service= is the contact page again with one option preselected.
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/whatsapp", "/*?service="] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
