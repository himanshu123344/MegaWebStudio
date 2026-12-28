import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { toBlogPost, validateBlogInput } from "@/lib/blog";
import { sanitizeBlogHtml } from "@/lib/blog-sanitize";
import { revalidateSite } from "@/lib/revalidate";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const row = await prisma.blogPost.findUnique({ where: { id } });
  return row ? NextResponse.json({ post: toBlogPost(row) }) : NextResponse.json({ error: "Not found" }, { status: 404 });
}

export async function PUT(req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const v = validateBlogInput(await req.json().catch(() => null), sanitizeBlogHtml);
  if (!v.ok) return NextResponse.json({ error: v.error }, { status: 400 });
  try {
    const row = await prisma.blogPost.update({ where: { id }, data: v.data });
    revalidateSite();
    return NextResponse.json({ post: toBlogPost(row) });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError) {
      if (e.code === "P2002") return NextResponse.json({ error: "A post with this slug already exists." }, { status: 409 });
      if (e.code === "P2025") return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    throw e;
  }
}

export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const { count } = await prisma.blogPost.deleteMany({ where: { id } });
  if (!count) return NextResponse.json({ error: "Not found" }, { status: 404 });
  revalidateSite();
  return NextResponse.json({ ok: true });
}
