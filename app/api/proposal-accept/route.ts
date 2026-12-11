import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { sendProposalAcceptedNotification } from "@/lib/mailer";
import { toProposal } from "@/lib/proposals";
import { str } from "@/lib/json";

// Public: the client accepts a proposal from its link. The unguessable token is the credential.
export async function POST(req: NextRequest) {
  if (!(await rateLimit(`accept:${clientIp(req)}`, 10, 10 * 60_000))) {
    return NextResponse.json({ error: "Too many attempts. Please try again later." }, { status: 429 });
  }
  const body = await req.json().catch(() => null);
  const token = str((body as { token?: unknown } | null)?.token, 64);
  if (!token) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const row = await prisma.proposal.findUnique({ where: { token } });
  if (!row || row.status === "DRAFT") return NextResponse.json({ error: "Proposal not found." }, { status: 404 });
  if (row.status === "ACCEPTED") return NextResponse.json({ ok: true, already: true });
  if (row.validUntil && row.validUntil.getTime() < Date.now() - 864e5) {
    return NextResponse.json({ error: "This proposal has expired. Please contact us for an updated quote." }, { status: 410 });
  }

  const updated = await prisma.proposal.update({ where: { id: row.id }, data: { status: "ACCEPTED", acceptedAt: new Date() } });
  await sendProposalAcceptedNotification(toProposal(updated));
  return NextResponse.json({ ok: true });
}
