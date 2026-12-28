import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireHr } from "@/lib/admin-auth";
import { sendHrLetterEmail } from "@/lib/mailer";
import { canRespond, sendBlockers, toHrLetter } from "@/lib/hr-letters";

type Ctx = { params: Promise<{ id: string }> };

/**
 * HR or admin: send a draft letter, which locks it.
 *   { email: true }  (default) emails the candidate their link, then marks the letter sent.
 *   { email: false } only marks it sent, for a letter handed over as a PDF.
 *   { resend: true } emails the link again for a letter that is already sent. Nothing else changes.
 * Refused while the signatory still has a [placeholder] or the last date has passed.
 */
export async function POST(req: NextRequest, { params }: Ctx) {
  const denied = await requireHr();
  if (denied) return denied;
  const { id } = await params;
  const body = (await req.json().catch(() => null)) as { email?: unknown; resend?: unknown } | null;
  const row = await prisma.hrLetter.findUnique({ where: { id } });
  if (!row) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const letter = toHrLetter(row);

  if (body?.resend === true) {
    if (!canRespond(letter)) return NextResponse.json({ error: "Only a sent letter that is waiting for a reply, before its last date, can be emailed again." }, { status: 409 });
    const error = await sendHrLetterEmail(letter);
    if (error) return NextResponse.json({ error }, { status: 502 });
    return NextResponse.json({ letter });
  }

  const blockers = sendBlockers(letter);
  if (blockers.length) return NextResponse.json({ error: blockers.join(" "), blockers }, { status: row.status === "DRAFT" ? 400 : 409 });

  // Email first: if it fails, the letter stays a draft and nothing is locked.
  const withEmail = body?.email !== false;
  if (withEmail) {
    const error = await sendHrLetterEmail(letter);
    if (error) return NextResponse.json({ error }, { status: 502 });
  }

  // Only if nothing changed since the check: still a draft, with the same signatory and last date.
  const { count } = await prisma.hrLetter.updateMany({
    where: { id, status: "DRAFT", signatoryName: row.signatoryName, signatoryTitle: row.signatoryTitle, validUntil: row.validUntil },
    data: { status: "SENT", sentAt: new Date() },
  });
  if (!count) return NextResponse.json({ error: "The letter changed while you were sending it. Reload and try again." }, { status: 409 });
  const updated = await prisma.hrLetter.findUnique({ where: { id } });
  return NextResponse.json({ letter: updated ? toHrLetter(updated) : null, emailed: withEmail });
}
