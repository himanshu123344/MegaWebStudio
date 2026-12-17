import { CATEGORY_CONTENT, SERVICE_CONTENT } from "@/lib/content/services";
import { INDUSTRY_PAGES } from "@/lib/content/industries";
import { prisma } from "@/lib/prisma";
import { HOME_DEFAULTS, HOME_FIELDS } from "./docs/home";
import {
  ABOUT_DEFAULTS,
  ABOUT_FIELDS,
  BLOG_PAGE_DEFAULTS,
  BLOG_PAGE_FIELDS,
  CONTACT_DEFAULTS,
  CONTACT_FIELDS,
  LEGAL_FIELDS,
  PORTFOLIO_PAGE_DEFAULTS,
  PORTFOLIO_PAGE_FIELDS,
  PRICING_DEFAULTS,
  PRICING_FIELDS,
  PRIVACY_DEFAULTS,
  SERVICES_PAGE_DEFAULTS,
  SERVICES_PAGE_FIELDS,
  TERMS_DEFAULTS,
} from "./docs/pages";
import { CATEGORY_FIELDS, categoryDefaults, INDUSTRY_FIELDS, industryDefaults, SERVICE_FIELDS, serviceDefaults } from "./docs/services";
import { SITE_DEFAULTS, SITE_FIELDS } from "./docs/site";
import type { DocSummary, Field } from "./types";

export type DocDef = DocSummary & { fields: Field[]; defaults: unknown };

/** Every page and part of the website that can be edited in Admin → Content. */
export async function listDocs(): Promise<DocDef[]> {
  // Service paths need the category of each service, which lives in the database.
  const services = await prisma.service
    .findMany({ select: { slug: true, title: true, category: { select: { slug: true } } }, orderBy: { title: "asc" } })
    .catch(() => []);

  const main: DocDef[] = [
    { key: "home", title: "Home page", group: "Main pages", path: "/", help: "Every heading, text, button, picture and question on the home page.", fields: HOME_FIELDS, defaults: HOME_DEFAULTS },
    { key: "about", title: "About", group: "Main pages", path: "/about", help: "Founder, team, values and the call-to-action box.", fields: ABOUT_FIELDS, defaults: ABOUT_DEFAULTS },
    { key: "pricing", title: "Pricing", group: "Main pages", path: "/pricing", help: "Plans, prices, what each includes, and the pricing questions.", fields: PRICING_FIELDS, defaults: PRICING_DEFAULTS },
    { key: "contact", title: "Contact", group: "Main pages", path: "/contact", help: "Heading, working hours and the steps box.", fields: CONTACT_FIELDS, defaults: CONTACT_DEFAULTS },
    { key: "services-page", title: "All services", group: "Main pages", path: "/services", help: "The heading and bottom box of the services page.", fields: SERVICES_PAGE_FIELDS, defaults: SERVICES_PAGE_DEFAULTS },
    { key: "portfolio-page", title: "Portfolio page", group: "Main pages", path: "/portfolio", help: "The heading and bottom box. Projects themselves are in the Portfolio tab.", fields: PORTFOLIO_PAGE_FIELDS, defaults: PORTFOLIO_PAGE_DEFAULTS },
    { key: "blog-page", title: "Blog page", group: "Main pages", path: "/blog", help: "The heading of the blog page. Articles are in the Blog tab.", fields: BLOG_PAGE_FIELDS, defaults: BLOG_PAGE_DEFAULTS },
  ];

  const site: DocDef = {
    key: "site",
    title: "Header, footer, popup and chat",
    group: "Whole website",
    help: "Text that appears on every page: the top bar, menu, footer, the Enquiry Now popup and the chat window.",
    fields: SITE_FIELDS,
    defaults: SITE_DEFAULTS,
  };

  const categories: DocDef[] = Object.keys(CATEGORY_CONTENT).map((slug) => ({
    key: `category:${slug}`,
    title: CATEGORY_CONTENT[slug].title,
    group: "Service categories",
    path: `/services/${slug}`,
    help: "Heading, text sections, questions and the work steps shown on its service pages.",
    fields: CATEGORY_FIELDS,
    defaults: categoryDefaults(slug),
  }));

  const servicePages: DocDef[] = services
    .filter((s) => SERVICE_CONTENT[s.slug])
    .map((s) => ({
      key: `service:${s.slug}`,
      title: SERVICE_CONTENT[s.slug].title || s.title,
      group: "Services" as const,
      path: `/services/${s.category.slug}/${s.slug}`,
      help: "Heading, picture, text sections, benefits and questions.",
      fields: SERVICE_FIELDS,
      defaults: serviceDefaults(s.slug),
    }));

  const industries: DocDef[] = INDUSTRY_PAGES.map((p) => ({
    key: `industry:${p.slug}`,
    title: p.title,
    group: "Industry pages",
    path: `/industries/${p.slug}`,
    help: "Heading, picture, text sections, benefits and questions.",
    fields: INDUSTRY_FIELDS,
    defaults: industryDefaults(p.slug),
  }));

  const legal: DocDef[] = [
    { key: "privacy", title: "Privacy policy", group: "Legal pages", path: "/privacy-policy", help: "The privacy policy text.", fields: LEGAL_FIELDS, defaults: PRIVACY_DEFAULTS },
    { key: "terms", title: "Terms", group: "Legal pages", path: "/terms", help: "The terms of service text.", fields: LEGAL_FIELDS, defaults: TERMS_DEFAULTS },
  ];

  return [...main, site, ...categories, ...servicePages, ...industries, ...legal];
}

export async function findDoc(key: string) {
  return (await listDocs()).find((d) => d.key === key) ?? null;
}
