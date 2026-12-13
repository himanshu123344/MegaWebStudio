import type { Metadata } from "next";

/** Share image for pages without their own. Set on each page, because a page's own openGraph replaces the one in app/layout.tsx. */
const DEFAULT_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Meta Web Studio",
};

type PageSeo = {
  /** Full title tag, used as-is (no " | Meta Web Studio" suffix is added). */
  title: string;
  description: string;
  /** Path for the canonical URL and og:url, e.g. "/pricing". */
  path: string;
  /** Optional share image. Pages without one use DEFAULT_IMAGE. */
  image?: string | null;
  type?: "website" | "article";
  article?: { publishedTime?: string; modifiedTime?: string; authors?: string[] };
};

/** Title, description, canonical and page-specific Open Graph / Twitter tags for one page. */
export function pageMetadata({ title, description, path, image, type = "website", article }: PageSeo): Metadata {
  const images = [image || DEFAULT_IMAGE];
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
      images,
      ...(type === "article" && article ? article : {}),
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/** Plain text for structured data: drops **bold** markers and turns [label](/url) links into their label. */
export function plainText(md: string) {
  return md.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");
}
