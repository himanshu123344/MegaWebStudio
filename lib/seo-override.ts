import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { pageMetadata } from "@/lib/seo";

type Args = Parameters<typeof pageMetadata>[0];

/** Custom title and description saved in the admin SEO tab for one page, keyed by its path ("/" for home). */
export async function getSeoOverride(path: string) {
  try {
    return await prisma.pageSeo.findUnique({ where: { pageKey: path }, select: { seoTitle: true, seoDesc: true } });
  } catch {
    // A database hiccup must never break a page: fall back to the default text.
    return null;
  }
}

/**
 * Page metadata with the admin's custom SEO text applied. `key` is the page's own path when the canonical
 * URL (`path`) points somewhere else.
 */
export async function seoMetadata(args: Args & { key?: string }): Promise<Metadata> {
  const { key, ...rest } = args;
  const o = await getSeoOverride(key ?? (rest.path || "/"));
  return pageMetadata({ ...rest, title: o?.seoTitle || rest.title, description: o?.seoDesc || rest.description });
}
