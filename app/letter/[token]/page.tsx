import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/site";
import { LETTER_WORDS, canRespond, fmtDate, isPastDeadline, toHrLetter } from "@/lib/hr-letters";
import HrLetterDocument from "@/app/components/HrLetterDocument";
import LetterActions from "./LetterActions";

type Props = { params: Promise<{ token: string }> };

const getLetter = cache(async (token: string) => {
  const row = token.length <= 64 ? await prisma.hrLetter.findUnique({ where: { token } }) : null;
  return row && row.status !== "DRAFT" ? toHrLetter(row) : null; // drafts are never shown on the candidate's link
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = await getLetter((await params).token);
  const w = l ? LETTER_WORDS[l.type === "JOINING" ? "JOINING" : "OFFER"] : null;
  return {
    title: { absolute: l && w ? `${w.name} ${l.number} | Meta Web Studio` : "Letter | Meta Web Studio" },
    robots: { index: false, follow: false },
    referrer: "no-referrer",
  };
}

/** The candidate's own page for a sent offer or joining letter: read, save as PDF, accept or decline. */
export default async function LetterPage({ params }: Props) {
  const { token } = await params;
  const [l, settings] = await Promise.all([getLetter(token), getSiteSettings()]);
  if (!l) notFound();
  const offer = l.offerId ? await prisma.hrLetter.findUnique({ where: { id: l.offerId }, select: { number: true } }) : null;
  const joining = l.type === "JOINING";

  return (
    <div className="min-h-screen bg-slate-100 py-6 sm:py-10 px-3 sm:px-6 print:bg-white print:p-0">
      <style>{`@page { size: A4; margin: 12mm 0; } @media print { html, body { background: #fff !important; } }`}</style>
      <div className="max-w-[210mm] mx-auto mb-5 print:hidden">
        <LetterActions
          token={l.token}
          joining={joining}
          status={l.status}
          open={canRespond(l)}
          expired={l.status === "SENT" && isPastDeadline(l.validUntil)}
          deadline={l.validUntil ? fmtDate(l.validUntil) : ""}
          respondedOn={l.respondedAt ? fmtDate(l.respondedAt) : ""}
          contactEmail={settings.contactEmail}
        />
      </div>
      <HrLetterDocument letter={l} offerNumber={offer?.number} head={{ siteName: settings.siteName, email: settings.contactEmail, phone: settings.contactPhone }} />
    </div>
  );
}
