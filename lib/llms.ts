import { includedFeatures } from "./pricing";
import { htmlSections, htmlText } from "./blog-html";
import { getHomeContent } from "./cms/docs/home";
import { getPricingContent } from "./cms/docs/pages";
import { CATEGORY_CONTENT, SERVICE_CONTENT, type ContentSection } from "./content/services";
import { INDUSTRY_PAGES } from "./content/industries";
import { toPublicProject } from "./projects";
import { getPublicPosts } from "./public-posts";
import { prisma } from "./prisma";
import { getCategories, getSiteSettings, SERVICE_AREA, SITE_URL } from "./site";
import { sortServices } from "./service-meta";

/** Site content as Markdown for AI assistants (the llms.txt format, https://llmstxt.org). */

const absolute = (md: string) => md.replace(/\]\(\/(?!\/)/g, `](${SITE_URL}/`);
const link = (title: string, path: string, note?: string) => `- [${title}](${SITE_URL}${path})${note ? `: ${note.replace(/\s+/g, " ").trim()}` : ""}`;

async function load() {
  const [settings, categories, posts, projects, home, pricing] = await Promise.all([
    getSiteSettings(),
    getCategories(),
    getPublicPosts(),
    // Concept projects have no public page any more.
    prisma.project.findMany({ where: { concept: false }, orderBy: [{ order: "asc" }, { createdAt: "desc" }] }),
    getHomeContent(),
    getPricingContent(),
  ]);
  const plans = pricing.groups.flatMap((g) => g.plans.map((p) => ({ category: g.category, ...p })));
  return { settings, categories, plans, posts, projects: projects.map(toPublicProject), faqs: [...home.faq.items, ...pricing.faqs] };
}
type Data = Awaited<ReturnType<typeof load>>;

function intro({ settings }: Data) {
  return `# ${settings.siteName}

> ${settings.siteName} is an independent web studio with a small team. It offers website design and development, eCommerce stores, mobile apps, graphic design, SEO and paid ads for small and growing businesses.

- You speak directly with the people doing the work, with no middleman.
- ${SERVICE_AREA}. Enquiries from the UK are welcome. Calls, reviews and updates happen online.
- Contact: ${settings.contactPhone}, ${settings.contactEmail}. Enquiries get a reply within 24 hours.
- Hours: Monday to Saturday, 10 AM to 7 PM IST.
- Languages: English and Hindi.
- Design concepts (/design-concepts) are self-initiated samples for fictional brands, not client projects.`;
}

// Plan names only: amounts are shown on the pricing page and nowhere else, this file included.
const PRICES_NOTE = `Prices are listed only on the [pricing page](${SITE_URL}/pricing). Every project gets a fixed written quote before work begins.`;
const planLines = ({ plans }: Data) => plans.map((p) => `- ${p.category}, ${p.tier}: ${p.desc}`).join("\n");

/** Short index: what the site is and where to find each topic. */
export async function llmsIndex() {
  const d = await load();
  const services = d.categories
    .map((c) => {
      const cat = CATEGORY_CONTENT[c.slug];
      const items = sortServices(c.slug, c.services).map((s) => link(SERVICE_CONTENT[s.slug]?.title ?? s.title, `/services/${c.slug}/${s.slug}`, SERVICE_CONTENT[s.slug]?.seoDesc ?? s.heroDesc));
      return `## ${cat?.title ?? c.title}\n\n${[link(`${cat?.title ?? c.title} overview`, `/services/${c.slug}`, cat?.shortDesc ?? c.shortDesc), ...items].join("\n")}`;
    })
    .join("\n\n");

  return `${intro(d)}

## Main pages

${[
  link("Services", "/services", "Every service in one place"),
  link("Pricing", "/pricing", "Plans, starting prices and what each plan includes"),
  link("Portfolio", "/portfolio", "Project and concept designs"),
  link("About", "/about", "Who does the work and how"),
  link("Contact", "/contact", "Quote form, phone, WhatsApp and email"),
  link("Full site content in one file", "/llms-full.txt", "Service details, plans, questions and articles as Markdown"),
].join("\n")}

## Plans

${PRICES_NOTE}

${planLines(d)}

${services}

## By industry

${INDUSTRY_PAGES.map((p) => link(p.title, `/industries/${p.slug}`, p.seoDesc)).join("\n")}

## Guides

${d.posts.map((p) => link(p.title, `/blog/${p.slug}`, p.excerpt)).join("\n")}

## Optional

${[
  ...d.projects.map((p) => link(p.title, `/portfolio/${p.slug}`, `${p.concept ? "Concept project. " : ""}${p.summary}`)),
  link("Privacy policy", "/privacy-policy"),
  link("Terms", "/terms"),
].join("\n")}
`;
}

function sectionText(s: ContentSection) {
  const items = (s.items ?? []).map((it, i) => `${s.ordered ? `${i + 1}.` : "-"} ${typeof it === "string" ? it : `**${it.title}:** ${it.desc}`}`);
  return [`#### ${s.heading}`, s.body, items.join("\n")].filter(Boolean).join("\n\n");
}
const faqText = (faqs: { question: string; answer: string }[]) => faqs.map((f) => `**${f.question}**\n\n${f.answer}`).join("\n\n");

/** Long version: the actual page copy. */
export async function llmsFull() {
  const d = await load();
  const services = d.categories
    .map((c) => {
      const cat = CATEGORY_CONTENT[c.slug];
      const pages = sortServices(c.slug, c.services).map((s) => {
        const content = SERVICE_CONTENT[s.slug];
        return [
          `### ${content?.title ?? s.title}`,
          `${SITE_URL}/services/${c.slug}/${s.slug}`,
          content?.intro ?? s.heroDesc,
          ...(content?.sections ?? []).map(sectionText),
          content?.benefits.length ? `#### Benefits\n\n${content.benefits.map((b) => `- ${b}`).join("\n")}` : "",
          content?.faqs.length ? `#### Questions\n\n${faqText(content.faqs)}` : "",
        ]
          .filter(Boolean)
          .join("\n\n");
      });
      return [`## ${cat?.title ?? c.title}`, cat?.intro ?? c.shortDesc, ...pages].join("\n\n");
    })
    .join("\n\n");

  const plans = d.plans
    .map((p) => `### ${p.category}: ${p.tier}\n\n${p.desc}\n\n${includedFeatures(p.features).map((f) => `- ${f}`).join("\n")}`)
    .join("\n\n");

  // Article headings become level 4 so they sit under the article title.
  const articles = d.posts
    .map((p) => {
      return [`### ${p.title}`, `${SITE_URL}/blog/${p.slug} (by ${p.author})`, p.excerpt, ...(p.contentHtml ? htmlSections(p.contentHtml).map((s) => [s.heading && `#### ${s.heading}`, htmlText(s.html)].filter(Boolean).join("\n\n")) : p.sections.map((s) => [s.heading && `#### ${s.heading}`, s.body.replace(/^#{2,3} /gm, "##### ")].filter(Boolean).join("\n\n")))].join("\n\n");
    })
    .join("\n\n");

  return absolute(`${intro(d)}

## Plans

${PRICES_NOTE}

${plans}

## Common questions

${faqText(d.faqs.map((f) => ({ question: f.q, answer: f.a })))}

${services}

## Guides

${articles}
`);
}
