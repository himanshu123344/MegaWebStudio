import { randomBytes } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { toProposal, validateProposalInput } from "@/lib/proposals";

/** Unguessable id for the client's proposal link (144 random bits). */
const newToken = () => randomBytes(18).toString("base64url");

// Admin: list proposals
export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const rows = await prisma.proposal.findMany({ orderBy: { createdAt: "desc" }, take: 500 });
  return NextResponse.json({ proposals: rows.map(toProposal) }, { headers: { "Cache-Control": "no-store" } });
}

/** Next number in the MWS-<year>-<NNN> series. */
async function nextNumber() {
  const year = new Date().getFullYear();
  const prefix = `MWS-${year}-`;
  const last = await prisma.proposal.findFirst({ where: { number: { startsWith: prefix } }, orderBy: { number: "desc" }, select: { number: true } });
  const n = last ? Number(last.number.slice(prefix.length)) + 1 : 1;
  return `${prefix}${String(n).padStart(3, "0")}`;
}

// Admin: create a proposal
export async function POST(req: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const v = validateProposalInput(await req.json().catch(() => null));
  if (!v.ok) return NextResponse.json({ error: v.error }, { status: 400 });
  const row = await prisma.proposal.create({ data: { ...v.data, token: newToken(), number: await nextNumber() } });
  return NextResponse.json({ proposal: toProposal(row) }, { status: 201 });
}
