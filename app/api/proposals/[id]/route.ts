import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { PROPOSAL_STATUSES, toProposal, validateProposalInput } from "@/lib/proposals";

type Ctx = { params: Promise<{ id: string }> };

const notFound = () => NextResponse.json({ error: "Not found" }, { status: 404 });

// Admin: full update of the proposal content
export async function PUT(req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const v = validateProposalInput(await req.json().catch(() => null));
  if (!v.ok) return NextResponse.json({ error: v.error }, { status: 400 });
  try {
    const row = await prisma.proposal.update({ where: { id }, data: v.data });
    return NextResponse.json({ proposal: toProposal(row) });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025") return notFound();
    throw e;
  }
}

// Admin: change status only
export async function PATCH(req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const body = (await req.json().catch(() => null)) as { status?: string } | null;
  const status = body?.status;
  if (!status || !(PROPOSAL_STATUSES as readonly string[]).includes(status)) return NextResponse.json({ error: "Invalid status." }, { status: 400 });
  try {
    const row = await prisma.proposal.update({
      where: { id },
      data: { status, ...(status === "ACCEPTED" ? { acceptedAt: new Date() } : {}) },
    });
    return NextResponse.json({ proposal: toProposal(row) });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025") return notFound();
    throw e;
  }
}

export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const { count } = await prisma.proposal.deleteMany({ where: { id } });
  if (!count) return notFound();
  return NextResponse.json({ ok: true });
}
