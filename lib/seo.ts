import type { Metadata } from "next";

type PageSeo = {
  /** Full title tag, used as-is (no " | Meta Web Studio" suffix is added). */
  title: string;
  description: string;
  /** Path for the canonical URL and og:url, e.g. "/pricing". */
  path: string;
  /** Optional share image. Pages without one fall back to app/opengraph-image.jpg. */
  image?: string | null;
  type?: "website" | "article";
  article?: { publishedTime?: string; modifiedTime?: string; authors?: string[] };
};

/** Title, description, canonical and page-specific Open Graph / Twitter tags for one page. */
export function pageMetadata({ title, description, path, image, type = "website", article }: PageSeo): Metadata {
  const images = image ? [image] : undefined;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: "Meta Web Studio",
      locale: "en_IN",
      url: path,
      title,
      description,
      ...(images ? { images } : {}),
      ...(type === "article" && article ? article : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(images ? { images } : {}) },
  };
}

/** Plain text for structured data: drops **bold** markers and turns [label](/url) links into their label. */
export function plainText(md: string) {
  return md.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");
}
