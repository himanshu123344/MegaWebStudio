import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { str } from "@/lib/json";
import { INQUIRY_STATUSES } from "@/lib/inquiries";

type Ctx = { params: Promise<{ id: string }> };

// Admin: update status / internal notes
export async function PATCH(req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));

  const data: { status?: string; notes?: string | null } = {};
  if (body?.status !== undefined) {
    if (!(INQUIRY_STATUSES as readonly string[]).includes(body.status))
      return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    data.status = body.status;
  }
  if (body?.notes !== undefined) data.notes = str(body.notes, 5000) || null;

  const exists = await prisma.inquiry.findUnique({ where: { id }, select: { id: true } });
  if (!exists) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const inquiry = await prisma.inquiry.update({ where: { id }, data });
  return NextResponse.json({ inquiry });
}

export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const { count } = await prisma.inquiry.deleteMany({ where: { id } });
  return count ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Not found" }, { status: 404 });
}
