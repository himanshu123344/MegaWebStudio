import type { BlogPost as BlogPostRow } from "@prisma/client";
import { DEFAULT_AUTHOR } from "./owner";
import { isSafeUrl, parseJson, slugify, str } from "./json";
import { htmlReadTime, htmlText } from "./blog-html";

export type BlogSection = { heading: string; body: string };

export type BlogPost = Omit<BlogPostRow, "sections" | "createdAt" | "updatedAt"> & {
  sections: BlogSection[];
  createdAt: string;
  updatedAt: string;
};

export type BlogInput = {
  slug: string;
  title: string;
  category: string;
  author: string;
  authorRole: string;
  readTime: string;
  excerpt: string;
  coverImage: string | null;
  sections?: string; // JSON, older posts only. Left out when saving editor HTML, so the old copy stays as it was.
  contentHtml?: string;
  tags: string;
  coverAlt: string | null;
  createdAt?: Date; // the publish date shown on the post
  published: boolean;
  seoTitle: string | null;
  seoDesc: string | null;
};

export const BLOG_CATEGORIES = ["Digital Marketing", "Website Development", "Website Designing", "Business Automation"];

export function toBlogPost(row: BlogPostRow): BlogPost {
  return {
    ...row,
    sections: parseJson<BlogSection[]>(row.sections, []),
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export function estimateReadTime(sections: BlogSection[], excerpt: string) {
  const words = (excerpt + " " + sections.map((s) => s.heading + " " + s.body).join(" ")).trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

/** Questions and answers from the visible "Frequently asked questions" section, for FAQ structured data. */
export function blogFaqs(sections: BlogSection[]) {
  const body = sections.find((s) => s.heading.trim().toLowerCase() === "frequently asked questions")?.body.replace(/\r\n/g, "\n") ?? "";
  return body
    .split(/^### /m)
    .slice(1)
    .map((block) => {
      const [question, ...answer] = block.split("\n");
      return { question: question.trim(), answer: answer.join("\n").trim() };
    })
    .filter((f) => f.question && f.answer);
}

export function formatDate(d: Date | string) {
  return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

/** Tags typed as "seo, wordpress" become a clean comma separated list. */
export const cleanTags = (v: unknown) =>
  [...new Set(str(v, 500).split(",").map((t) => t.trim().replace(/\s+/g, " ").slice(0, 40)).filter(Boolean))].slice(0, 15).join(", ");

/**
 * Validates a post from the admin panel. A body from the rich text editor (contentHtml) is cleaned with
 * `sanitize`, which only the server passes in; older posts send sections instead.
 */
export function validateBlogInput(
  body: unknown,
  sanitize?: (html: string) => string
): { ok: true; data: BlogInput } | { ok: false; error: string } {
  const b = (body ?? {}) as Record<string, unknown>;
  const title = str(b.title, 300);
  const excerpt = str(b.excerpt, 1000);
  const category = str(b.category, 80);
  if (title.length < 3 || title.length > 200) return { ok: false, error: "Title must be 3–200 characters." };
  if (excerpt.length < 10 || excerpt.length > 500) return { ok: false, error: "Excerpt must be 10–500 characters." };
  if (!category) return { ok: false, error: "Category is required." };

  const slug = slugify(str(b.slug, 200) || title);
  if (!slug) return { ok: false, error: "Slug is invalid." };

  let contentHtml: string | undefined;
  let sections: BlogSection[] = [];
  if (typeof b.contentHtml === "string") {
    if (!sanitize) return { ok: false, error: "Invalid request." };
    contentHtml = sanitize(b.contentHtml.slice(0, 400_000));
    if (htmlText(contentHtml).length < 20 && !/<img\b/.test(contentHtml)) return { ok: false, error: "Write the post content first." };
  } else {
    const rawSections = Array.isArray(b.sections) ? (b.sections as unknown[]) : [];
    sections = rawSections
      .map((s) => {
        const o = (s ?? {}) as Record<string, unknown>;
        return { heading: str(o.heading, 300), body: str(o.body, 50000) };
      })
      .filter((s) => s.heading || s.body);
    if (sections.length === 0) return { ok: false, error: "Add at least one content section." };
    if (sections.some((s) => !s.body)) return { ok: false, error: "Every section needs body text (the heading is optional)." };
  }

  const dateRaw = str(b.createdAt, 40);
  const createdAt = dateRaw && !Number.isNaN(Date.parse(dateRaw)) ? new Date(dateRaw) : undefined;

  const coverImage = str(b.coverImage, 1000);
  if (coverImage && !isSafeUrl(coverImage))
    return { ok: false, error: "Cover image must be an http(s) URL or a /path." };

  return {
    ok: true,
    data: {
      slug,
      title,
      category,
      author: str(b.author, 120) || DEFAULT_AUTHOR.name,
      authorRole: str(b.authorRole, 120) || DEFAULT_AUTHOR.role,
      readTime: str(b.readTime, 40) || (contentHtml !== undefined ? htmlReadTime(contentHtml, excerpt) : estimateReadTime(sections, excerpt)),
      excerpt,
      coverImage: coverImage || null,
      ...(contentHtml !== undefined ? { contentHtml } : { sections: JSON.stringify(sections) }),
      tags: cleanTags(b.tags),
      coverAlt: str(b.coverAlt, 200) || null,
      ...(createdAt ? { createdAt } : {}),
      published: b.published !== false,
      seoTitle: str(b.seoTitle, 200) || null,
      seoDesc: str(b.seoDesc, 400) || null,
    },
  };
}
