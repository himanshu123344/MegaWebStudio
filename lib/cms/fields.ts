import type { Field } from "./types";

/** Short builders for content fields, so each page's editor reads like a list of what is on the page. */
export const text = (key: string, label: string, help?: string): Field => ({ key, label, type: "text", help });
export const area = (key: string, label: string, help?: string, rows = 3): Field => ({ key, label, type: "textarea", help, rows });
export const rich = (key: string, label: string, help?: string, rows = 6): Field => ({ key, label, type: "rich", help, rows });
export const image = (key: string, label: string, help?: string): Field => ({ key, label, type: "image", help });
export const toggle = (key: string, label: string, help?: string): Field => ({ key, label, type: "toggle", help });
export const strings = (key: string, label: string, itemLabel: string, help?: string, fixed?: boolean): Field => ({
  key,
  label,
  type: "strings",
  itemLabel,
  help,
  fixed,
});
export const list = (
  key: string,
  label: string,
  itemLabel: string,
  titleKey: string,
  fields: Field[],
  help?: string,
  fixed?: boolean
): Field => ({ key, label, type: "list", itemLabel, titleKey, fields, help, fixed });
export const group = (key: string, label: string, fields: Field[], help?: string): Field => ({ key, label, type: "group", fields, help });

/** A section heading: small label above, then the heading. */
export const heading = (help = "The small label above the heading, then the heading itself.") => [
  text("kicker", "Small label", help),
  text("title", "Heading"),
];

/** A heading with a coloured part at the end, e.g. "How your website" + "gets built". */
export const splitTitle = () => [
  text("titleStart", "Heading", "The first part of the heading, in dark text."),
  text("titleHighlight", "Heading, coloured part", "The end of the heading, shown in the brand gradient. Leave empty for none."),
];

export const faqList = (key = "faqs", q = "question", a = "answer", help = "Questions and answers. They also appear in Google results as FAQs.") =>
  list(key, "Questions and answers", "Question", q, [text(q, "Question"), rich(a, "Answer", undefined, 4)], help);

export const cta = (help = "The coloured box near the bottom of the page.") =>
  group("cta", "Call to action box", [text("title", "Heading"), area("desc", "Text", undefined, 2), text("button", "Button text")], help);

/** Help text for every "rich" field. */
export const RICH_HELP = "Leave an empty line for a new paragraph. **bold**, [link text](/page) and lines starting with \"- \" for a list.";
