import type { Testimonial as TestimonialRow } from "@prisma/client";
import { isSafeUrl, str } from "./json";

export const REVIEW_SOURCES = {
  GOOGLE: "Google review",
  UPWORK: "Upwork",
  FIVERR: "Fiverr",
  CLUTCH: "Clutch",
  LINKEDIN: "LinkedIn",
  JUSTDIAL: "Justdial",
  DIRECT: "Client feedback",
} as const;

export type ReviewSource = keyof typeof REVIEW_SOURCES;

export type Testimonial = Omit<TestimonialRow, "source" | "createdAt" | "updatedAt"> & {
  source: ReviewSource;
  createdAt: string;
  updatedAt: string;
};

const isSource = (v: unknown): v is ReviewSource => typeof v === "string" && v in REVIEW_SOURCES;

export function toTestimonial(row: TestimonialRow): Testimonial {
  return {
    ...row,
    source: isSource(row.source) ? row.source : "DIRECT",
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

/** True while a draft still has the "[Client name]" style placeholders from the starter content. */
export function hasPlaceholder(t: { name: string; company: string; quote: string }) {
  return /\[[^\]]+\]/.test(`${t.name} ${t.company} ${t.quote}`);
}

export function initials(name: string) {
  const parts = name.replace(/[^\p{L}\s]/gu, " ").trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase() || "★";
}

export type TestimonialInput = {
  name: string;
  role: string;
  company: string;
  country: string;
  quote: string;
  rating: number;
  source: ReviewSource;
  sourceUrl: string | null;
  highlight: string;
  avatarUrl: string | null;
  featured: boolean;
  published: boolean;
  order: number;
};

export function validateTestimonialInput(
  body: unknown
): { ok: true; data: TestimonialInput } | { ok: false; error: string } {
  const b = (body ?? {}) as Record<string, unknown>;
  const name = str(b.name, 80);
  const quote = str(b.quote, 900);
  if (!name) return { ok: false, error: "Client name is required." };
  if (quote.length < 20) return { ok: false, error: "Please add the review text (at least 20 characters)." };

  const sourceUrl = str(b.sourceUrl, 500) || null;
  const avatarUrl = str(b.avatarUrl, 500) || null;
  if (sourceUrl && !/^https:\/\//i.test(sourceUrl)) return { ok: false, error: "Review link must start with https://" };
  if (avatarUrl && !isSafeUrl(avatarUrl)) return { ok: false, error: "Photo URL must start with https:// or /" };

  const published = b.published === true;
  if (published && hasPlaceholder({ name, company: str(b.company, 80), quote })) {
    return { ok: false, error: "Replace the [placeholder] text with the real client's details before publishing." };
  }

  const rating = Math.round(Number(b.rating));
  return {
    ok: true,
    data: {
      name,
      role: str(b.role, 80),
      company: str(b.company, 80),
      country: str(b.country, 60),
      quote,
      rating: Number.isFinite(rating) ? Math.min(5, Math.max(1, rating)) : 5,
      source: isSource(b.source) ? b.source : "DIRECT",
      sourceUrl,
      highlight: str(b.highlight, 60),
      avatarUrl,
      featured: b.featured === true,
      published,
      order: Number.isFinite(Number(b.order)) ? Math.trunc(Number(b.order)) : 0,
    },
  };
}
