import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/site";
import { toHrLetter } from "@/lib/hr-letters";
import HrLetterDocument from "@/app/components/HrLetterDocument";
import PrintButton from "./PrintButton";

export const metadata: Metadata = { title: "Letter preview", robots: { index: false, follow: false } };

type Props = { params: Promise<{ id: string }> };

/** HR preview of a letter, as the candidate will see it. Checked on the server: ADMIN or HR only. */
export default async function LetterPreviewPage({ params }: Props) {
  const me = await getAdmin();
  if (!me || (me.role !== "ADMIN" && me.role !== "HR")) redirect("/admin");

  const { id } = await params;
  const [row, settings] = await Promise.all([prisma.hrLetter.findUnique({ where: { id } }), getSiteSettings()]);
  if (!row) notFound();
  const letter = toHrLetter(row);
  const offer = row.offerId ? await prisma.hrLetter.findUnique({ where: { id: row.offerId }, select: { number: true } }) : null;

  return (
    <div className="min-h-screen bg-slate-100 py-6 sm:py-10 px-3 sm:px-6 print:bg-white print:p-0">
      <style>{`@page { size: A4; margin: 12mm 0; } @media print { html, body { background: #fff !important; } }`}</style>
      <div className="max-w-[210mm] mx-auto mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href="/admin?tab=hr" className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-slate-950">
          <ArrowLeft className="w-4 h-4" aria-hidden /> Back to HR
        </Link>
        <PrintButton />
      </div>
      {letter.status === "DRAFT" && (
        <p className="max-w-[210mm] mx-auto mb-4 rounded-xl bg-amber-100 border border-amber-300 px-4 py-3 text-sm font-semibold text-amber-900 print:hidden">
          Draft preview: the candidate cannot see this letter until it is sent.
        </p>
      )}
      <HrLetterDocument letter={letter} offerNumber={offer?.number} head={{ siteName: settings.siteName, email: settings.contactEmail, phone: settings.contactPhone }} />
    </div>
  );
}
