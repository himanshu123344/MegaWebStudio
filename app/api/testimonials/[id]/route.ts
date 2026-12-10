import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { hasPlaceholder, toTestimonial, validateTestimonialInput } from "@/lib/testimonials";
import { revalidateSite } from "@/lib/revalidate";

type Ctx = { params: Promise<{ id: string }> };

function notFound(e: unknown) {
  return e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025";
}

// Admin: full update
export async function PUT(req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const v = validateTestimonialInput(await req.json().catch(() => null));
  if (!v.ok) return NextResponse.json({ error: v.error }, { status: 400 });
  try {
    const row = await prisma.testimonial.update({ where: { id }, data: v.data });
    revalidateSite();
    return NextResponse.json({ testimonial: toTestimonial(row) });
  } catch (e) {
    if (notFound(e)) return NextResponse.json({ error: "Not found" }, { status: 404 });
    throw e;
  }
}

// Admin: publish / hide
export async function PATCH(req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const body = (await req.json().catch(() => null)) as { published?: unknown } | null;
  if (typeof body?.published !== "boolean") return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const current = await prisma.testimonial.findUnique({ where: { id } });
  if (!current) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (body.published && hasPlaceholder(current)) {
    return NextResponse.json(
      { error: "Replace the [placeholder] text with the real client's details before publishing." },
      { status: 400 }
    );
  }
  const row = await prisma.testimonial.update({ where: { id }, data: { published: body.published } });
  revalidateSite();
  return NextResponse.json({ testimonial: toTestimonial(row) });
}

export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const { count } = await prisma.testimonial.deleteMany({ where: { id } });
  if (!count) return NextResponse.json({ error: "Not found" }, { status: 404 });
  revalidateSite();
  return NextResponse.json({ ok: true });
}
