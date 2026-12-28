import { cache } from "react";
import { estimateReadTime, toBlogPost, type BlogPost } from "./blog";
import { BLOG_POSTS, BLOG_SEO } from "./content/blog-posts";
import { DEFAULT_AUTHOR } from "./owner";
import { prisma } from "./prisma";

/** A blog post as visitors see it. */
export type PublicPost = BlogPost;

const CODE_POSTS: PublicPost[] = BLOG_POSTS.map((p) => ({
  ...p,
  id: p.slug,
  author: DEFAULT_AUTHOR.name,
  authorRole: DEFAULT_AUTHOR.role,
  readTime: estimateReadTime(p.sections, p.excerpt),
  published: true,
  contentHtml: null,
  tags: "",
}));

/** Published posts, newest first: database posts with any code copy on top, plus the posts kept in code. */
export const getPublicPosts = cache(async (): Promise<PublicPost[]> => {
  const rows = await prisma.blogPost.findMany({ where: { published: true } });
  const inCode = new Set(CODE_POSTS.map((p) => p.slug));
  const stored = rows
    .filter((r) => !inCode.has(r.slug))
    .map((r): PublicPost => {
      const post = { ...toBlogPost(r), ...BLOG_SEO[r.slug] };
      // Text kept in code (BLOG_SEO) wins over the database copy, editor HTML included.
      return BLOG_SEO[r.slug]?.sections ? { ...post, contentHtml: null, readTime: estimateReadTime(post.sections, post.excerpt) } : post;
    });
  return [...CODE_POSTS, ...stored].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
});

export async function getPublicPost(slug: string) {
  return (await getPublicPosts()).find((p) => p.slug === slug) ?? null;
}
