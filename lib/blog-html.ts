/**
 * Blog post bodies in HTML (from the rich text editor), and the bridge from the older "sections" format.
 * Plain string functions with no dependencies, so they run on the server and in the browser.
 */
import type { BlogSection } from "./blog";

export const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", apos: "'", nbsp: " " };
export const decodeEntities = (s: string) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+\d*);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const n = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });

/** Visible text of an HTML fragment, with block ends turned into spaces. */
export const htmlText = (html: string) =>
  decodeEntities(
    html
      .replace(/<(br|\/p|\/h[1-6]|\/li|\/td|\/th|\/blockquote|\/tr)\b[^>]*>/gi, " ")
      .replace(/<[^>]+>/g, "")
  )
    .replace(/\s+/g, " ")
    .trim();

// ----------------------------------------------------------------- older format -> HTML

const INLINE = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;

/** **bold** and [text](link) of the older format, as HTML. Unsafe links stay as plain text, as on the live page. */
function inlineHtml(text: string) {
  return text
    .split(INLINE)
    .map((part) => {
      if (part.startsWith("**") && part.endsWith("**") && part.length > 4) return `<strong>${escapeHtml(part.slice(2, -2))}</strong>`;
      const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (link) {
        const [, label, href] = link;
        if (href.startsWith("/")) return `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`;
        if (/^https?:\/\//i.test(href)) return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
        return escapeHtml(label);
      }
      return escapeHtml(part);
    })
    .join("");
}

const cells = (row: string) =>
  row
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.trim());

/** One body in the older text format (the RichText rules) as HTML. */
export function richTextToHtml(text: string) {
  return text
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((block) => {
      const lines = block.split("\n").map((l) => l.trim());
      if (lines.length === 1 && block.startsWith("### ")) return `<h3>${inlineHtml(block.slice(4))}</h3>`;
      if (lines.length === 1 && block.startsWith("## ")) return `<h2>${inlineHtml(block.slice(3))}</h2>`;
      if (lines.every((l) => l.startsWith("- "))) return `<ul>${lines.map((l) => `<li><p>${inlineHtml(l.slice(2))}</p></li>`).join("")}</ul>`;
      if (lines.every((l) => /^\d+\.\s/.test(l))) {
        const start = Number(lines[0].match(/^(\d+)\./)?.[1] ?? 1);
        return `<ol${start !== 1 ? ` start="${start}"` : ""}>${lines.map((l) => `<li><p>${inlineHtml(l.replace(/^\d+\.\s/, ""))}</p></li>`).join("")}</ol>`;
      }
      if (lines.every((l) => l.startsWith("|"))) {
        const rows = lines.filter((l) => !/^\|[\s|:-]+\|$/.test(l)).map(cells);
        const [head, ...body] = rows;
        const th = (c: string) => `<th><p>${inlineHtml(c)}</p></th>`;
        const td = (c: string) => `<td><p>${inlineHtml(c)}</p></td>`;
        return `<table><tbody><tr>${head.map(th).join("")}</tr>${body.map((r) => `<tr>${r.map((c, k) => (k === 0 ? th(c) : td(c))).join("")}</tr>`).join("")}</tbody></table>`;
      }
      return `<p>${lines.map(inlineHtml).join("<br>")}</p>`;
    })
    .join("");
}

/** A post in the older sections format as one HTML document: each heading becomes an H2. */
export function sectionsToHtml(sections: BlogSection[]) {
  return sections.map((s) => (s.heading.trim() ? `<h2>${escapeHtml(s.heading.trim())}</h2>` : "") + richTextToHtml(s.body)).join("");
}

// ----------------------------------------------------------------- HTML -> parts of the page

/** An HTML post split at each H2, so the page can place its call-to-action boxes between parts, as before. */
export type HtmlSection = { heading: string; html: string };

export function htmlSections(html: string): HtmlSection[] {
  const parts = html.split(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i);
  const out: HtmlSection[] = [];
  if (parts[0].trim()) out.push({ heading: "", html: parts[0] });
  for (let i = 1; i < parts.length; i += 2) out.push({ heading: htmlText(parts[i]), html: parts[i + 1] ?? "" });
  return out;
}

/** Questions (H3) and answers under the "Frequently asked questions" heading, for FAQ structured data. */
export function htmlFaqs(html: string) {
  const faq = htmlSections(html).find((s) => s.heading.trim().toLowerCase() === "frequently asked questions");
  if (!faq) return [];
  const parts = faq.html.split(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i);
  const out: { question: string; answer: string }[] = [];
  for (let i = 1; i < parts.length; i += 2) out.push({ question: htmlText(parts[i]), answer: htmlText(parts[i + 1] ?? "") });
  return out.filter((f) => f.question && f.answer);
}

export const htmlReadTime = (html: string, excerpt: string) =>
  `${Math.max(1, Math.round(`${excerpt} ${htmlText(html)}`.trim().split(/\s+/).length / 200))} min read`;

/** Browser storage key for the editor preview (admin only, never sent to the server). */
export const BLOG_PREVIEW_KEY = "mws:blog-preview";
