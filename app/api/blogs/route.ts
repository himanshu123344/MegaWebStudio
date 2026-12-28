import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { isAdmin, requireAdmin } from "@/lib/admin-auth";
import { toBlogPost, validateBlogInput } from "@/lib/blog";
import { sanitizeBlogHtml } from "@/lib/blog-sanitize";
import { revalidateSite } from "@/lib/revalidate";
import { BLOG_SEO } from "@/lib/content/blog-posts";

// Public: published posts only. Admin (with ?all=1): includes drafts.
export async function GET(req: NextRequest) {
  const includeDrafts = req.nextUrl.searchParams.get("all") === "1" && (await isAdmin());
  const rows = await prisma.blogPost.findMany({
    where: includeDrafts ? {} : { published: true },
    orderBy: { createdAt: "desc" },
  });
  // textInCode: the live text of this post comes from lib/content/blog-posts.ts, so editor changes do not show on the site.
  const posts = rows.map((r) => ({ ...toBlogPost(r), ...(includeDrafts && BLOG_SEO[r.slug]?.sections ? { textInCode: true } : {}) }));
  return NextResponse.json({ posts }, { headers: { "Cache-Control": "no-store" } });
}

// Admin only: create
export async function POST(req: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const v = validateBlogInput(await req.json().catch(() => null), sanitizeBlogHtml);
  if (!v.ok) return NextResponse.json({ error: v.error }, { status: 400 });
  try {
    const row = await prisma.blogPost.create({ data: { sections: "[]", ...v.data } });
    revalidateSite();
    return NextResponse.json({ post: toBlogPost(row) }, { status: 201 });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002")
      return NextResponse.json({ error: "A post with this slug already exists." }, { status: 409 });
    throw e;
  }
}
