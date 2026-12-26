import { CATEGORY_CONTENT, CATEGORY_PROCESS, SERVICE_CONTENT, type ContentSection, type Faq } from "@/lib/content/services";
import { INDUSTRY_PAGES } from "@/lib/content/industries";
import { area, image, list, rich, strings, text, toggle } from "../fields";
import { getContent } from "../store";
import type { Field } from "../types";

/** Sections in the editor's shape: every field present, list items always with a title (empty = plain point). */
export type EditableSection = { heading: string; body: string; items: { title: string; desc: string }[]; ordered: boolean };

const toEditable = (sections: ContentSection[]): EditableSection[] =>
  sections.map((s) => ({
    heading: s.heading,
    body: s.body ?? "",
    items: (s.items ?? []).map((i) => (typeof i === "string" ? { title: "", desc: i } : i)),
    ordered: Boolean(s.ordered),
  }));

const faqsOf = (faqs: Faq[] | undefined) => (faqs ?? []).map((f) => ({ question: f.question, answer: f.answer }));

const SECTIONS_FIELD = list(
  "sections",
  "Text sections",
  "Section",
  "heading",
  [
    text("heading", "Heading"),
    rich("body", "Text", undefined, 5),
    list("items", "Points (optional)", "Point", "desc", [
      text("title", "Bold start (optional)", "Shown in bold before the text, e.g. \"Fast pages\". Leave empty for a plain point."),
      area("desc", "Text", undefined, 2),
    ]),
    toggle("ordered", "Number the points", "On: a numbered list of steps. Off: ticked boxes in two columns."),
  ],
  "The main text of the page, in order. Each section has a heading, text and optional points."
);

const FAQ_FIELD = list("faqs", "Questions and answers", "Question", "question", [text("question", "Question"), rich("answer", "Answer", undefined, 4)]);

const CTA_DESC = "Tell us your goal and we will reply within 24 hours with a clear plan and a fixed quote. Call or WhatsApp {phone}.";

const HERO_FIELDS = [
  text("h1", "Main heading", "The large heading at the top of the page."),
  area("intro", "Intro text", "The text under the main heading. Leave an empty line for a new paragraph."),
  text("cta", "Button text", "The main button, which opens the contact form."),
];

// ---------------------------------------------------------------------------------------------------------------
// Service categories (e.g. /services/website-designing)
// ---------------------------------------------------------------------------------------------------------------

export function categoryDefaults(slug: string) {
  const c = CATEGORY_CONTENT[slug];
  if (!c) return null;
  return {
    title: c.title,
    h1: c.h1,
    intro: c.intro,
    cta: c.cta,
    sections: toEditable(c.sections),
    faqs: faqsOf(c.faqs),
    ctaTitle: c.ctaTitle ?? `Need ${c.title}? Let's talk.`,
    ctaDesc: c.ctaDesc ?? CTA_DESC,
    process: (CATEGORY_PROCESS[slug] ?? []).map(({ title, desc }) => ({ title, desc })),
  };
}

export const CATEGORY_FIELDS: Field[] = [
  text("title", "Name on this page", "Used in the page heading area and in Google's description of the service."),
  ...HERO_FIELDS,
  SECTIONS_FIELD,
  FAQ_FIELD,
  text("ctaTitle", "Bottom box heading"),
  area("ctaDesc", "Bottom box text", "{phone} is replaced with your phone number from Settings.", 2),
  list("process", "Work steps", "Step", "title", [text("title", "Step"), area("desc", "Text", undefined, 2)], "Shown on this category's service pages that do not describe their own process.", true),
];

export async function getCategoryContent(slug: string) {
  const d = categoryDefaults(slug);
  return d ? getContent(`category:${slug}`, d) : null;
}

// ---------------------------------------------------------------------------------------------------------------
// Services (e.g. /services/website-development/wordpress-website-development)
// ---------------------------------------------------------------------------------------------------------------

export function serviceDefaults(slug: string) {
  const s = SERVICE_CONTENT[slug];
  if (!s) return null;
  return {
    title: s.title,
    h1: s.h1,
    intro: s.intro,
    cta: s.cta,
    image: "",
    sections: toEditable(s.sections),
    benefits: [...s.benefits],
    faqs: faqsOf(s.faqs),
    ctaTitle: s.ctaTitle ?? `Ready to Start Your ${s.title} Project?`,
    ctaDesc: s.ctaDesc ?? CTA_DESC,
  };
}

export const SERVICE_FIELDS: Field[] = [
  text("title", "Name on this page", "Used in the breadcrumbs and in Google's description of the service."),
  ...HERO_FIELDS,
  image("image", "Picture (optional)", "The picture next to the heading. Leave empty to keep the standard picture for this service."),
  SECTIONS_FIELD,
  strings("benefits", "Benefits", "Benefit", "The ticked list in the side box."),
  FAQ_FIELD,
  text("ctaTitle", "Bottom box heading"),
  area("ctaDesc", "Bottom box text", "{phone} is replaced with your phone number from Settings.", 2),
];

export async function getServiceContent(slug: string) {
  const d = serviceDefaults(slug);
  return d ? getContent(`service:${slug}`, d) : null;
}

// ---------------------------------------------------------------------------------------------------------------
// Industry pages (e.g. /industries/clinic-website-design)
// ---------------------------------------------------------------------------------------------------------------

export function industryDefaults(slug: string) {
  const p = INDUSTRY_PAGES.find((x) => x.slug === slug);
  if (!p) return null;
  return {
    title: p.title,
    tag: p.tag,
    h1: p.h1,
    intro: p.intro,
    cta: p.cta,
    image: p.image,
    imageAlt: p.imageAlt,
    sections: toEditable(p.sections),
    benefits: [...p.benefits],
    faqs: faqsOf(p.faqs),
    ctaTitle: p.ctaTitle ?? `Need ${p.title}? Let's talk.`,
    ctaDesc: p.ctaDesc ?? CTA_DESC,
  };
}

export const INDUSTRY_FIELDS: Field[] = [
  text("title", "Page name", "Used in the breadcrumbs, the bottom box and the contact form."),
  text("tag", "Small label", "Shown above the main heading."),
  ...HERO_FIELDS,
  image("image", "Picture"),
  text("imageAlt", "Picture description", "Describes the picture for Google and screen readers."),
  SECTIONS_FIELD,
  strings("benefits", "Benefits", "Benefit", "The ticked list in the side box."),
  FAQ_FIELD,
  text("ctaTitle", "Bottom box heading"),
  area("ctaDesc", "Bottom box text", "{phone} is replaced with your phone number from Settings. Prices are shown only on the pricing page, so link to it instead of typing an amount.", 2),
];

export async function getIndustryContent(slug: string) {
  const d = industryDefaults(slug);
  return d ? getContent(`industry:${slug}`, d) : null;
}

