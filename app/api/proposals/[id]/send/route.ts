import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { sendProposalEmail, type ProposalEmailKind } from "@/lib/mailer";
import { toProposal } from "@/lib/proposals";

type Ctx = { params: Promise<{ id: string }> };

const KINDS: ProposalEmailKind[] = ["proposal", "followup", "welcome"];

// Admin: email the client the proposal, a follow-up, or the project welcome email
export async function POST(req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const body = (await req.json().catch(() => null)) as { kind?: string } | null;
  const kind = body?.kind as ProposalEmailKind;
  if (!KINDS.includes(kind)) return NextResponse.json({ error: "Invalid email type." }, { status: 400 });

  const row = await prisma.proposal.findUnique({ where: { id } });
  if (!row) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const error = await sendProposalEmail(kind, toProposal(row));
  if (error) return NextResponse.json({ error }, { status: 502 });

  const now = new Date();
  const data =
    kind === "proposal"
      ? { sentAt: now, ...(row.status === "DRAFT" ? { status: "SENT" } : {}) }
      : kind === "followup"
        ? { followUpAt: now }
        : { welcomeAt: now, status: "ACCEPTED", acceptedAt: row.acceptedAt ?? now };
  const updated = await prisma.proposal.update({ where: { id }, data });
  return NextResponse.json({ proposal: toProposal(updated) });
}
