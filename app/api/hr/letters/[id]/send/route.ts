import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireHr } from "@/lib/admin-auth";
import { sendBlockers, toHrLetter } from "@/lib/hr-letters";

type Ctx = { params: Promise<{ id: string }> };

// HR or admin: mark a draft as sent, which locks it. Refused while the signatory still has a placeholder.
// (Step 3 adds the email to the candidate on top of this same check.)
export async function POST(_req: NextRequest, { params }: Ctx) {
  const denied = await requireHr();
  if (denied) return denied;
  const { id } = await params;
  const row = await prisma.hrLetter.findUnique({ where: { id } });
  if (!row) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const blockers = sendBlockers(toHrLetter(row));
  if (blockers.length) return NextResponse.json({ error: blockers.join(" "), blockers }, { status: row.status === "DRAFT" ? 400 : 409 });

  // Only if nothing changed since the check: still a draft, with the same signatory and last date.
  const { count } = await prisma.hrLetter.updateMany({
    where: { id, status: "DRAFT", signatoryName: row.signatoryName, signatoryTitle: row.signatoryTitle, validUntil: row.validUntil },
    data: { status: "SENT", sentAt: new Date() },
  });
  if (!count) return NextResponse.json({ error: "The letter changed while you were sending it. Reload and try again." }, { status: 409 });
  const updated = await prisma.hrLetter.findUnique({ where: { id } });
  return NextResponse.json({ letter: updated ? toHrLetter(updated) : null });
}
