import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { toTestimonial, validateTestimonialInput } from "@/lib/testimonials";
import { revalidateSite } from "@/lib/revalidate";

// Admin: all reviews, drafts included
export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const rows = await prisma.testimonial.findMany({ orderBy: [{ order: "asc" }, { createdAt: "desc" }] });
  return NextResponse.json({ testimonials: rows.map(toTestimonial) }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const v = validateTestimonialInput(await req.json().catch(() => null));
  if (!v.ok) return NextResponse.json({ error: v.error }, { status: 400 });
  const row = await prisma.testimonial.create({ data: v.data });
  revalidateSite();
  return NextResponse.json({ testimonial: toTestimonial(row) }, { status: 201 });
}
