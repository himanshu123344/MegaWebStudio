import {
  breakupMonthly,
  fmtDate,
  inr,
  rupeesInWords,
  type HrLetter,
} from "@/lib/hr-letters";

type Letterhead = { siteName: string; email: string; phone: string };

/** The address printed on letters. Only the city and state: no street address, no registration numbers. */
const LETTER_ADDRESS = "Ghaziabad, Uttar Pradesh";

function Row({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <tr className="border-b border-slate-200 last:border-0">
      <th
        scope="row"
        className="py-2.5 pr-4 text-left align-top font-semibold text-slate-500 w-[38%]"
      >
        {label}
      </th>
      <td className="py-2.5 text-slate-900">{value}</td>
    </tr>
  );
}

/** A printable A4 offer or joining letter on the studio letterhead. offerNumber is the offer a joining letter follows. */
export default function HrLetterDocument({
  letter: l,
  head,
  offerNumber,
}: {
  letter: HrLetter;
  head: Letterhead;
  offerNumber?: string | null;
}) {
  const joining = l.type === "JOINING";
  const [first, last] = /^(.+?)([A-Z][a-z]+)$/
    .exec(head.siteName)
    ?.slice(1) ?? [head.siteName, ""];
  const terms = l.terms
    .split(/\r?\n/)
    .map((t) => t.trim())
    .filter(Boolean);
  const monthly = breakupMonthly(l.salaryBreakup);
  const dated = fmtDate(l.sentAt ?? l.createdAt);

  return (
    <article className="hr-letter mx-auto max-w-[210mm] bg-white text-slate-800 shadow-xl shadow-slate-900/10 print:shadow-none text-[14.5px] leading-relaxed">
      {/* Letterhead */}
      <header className="px-6 pt-8 pb-6 sm:px-14 sm:pt-10 flex flex-wrap items-start justify-between gap-6 print:[-webkit-print-color-adjust:exact] print:[print-color-adjust:exact]">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500">
            <svg
              viewBox="0 0 32 32"
              className="w-6 h-6 text-white"
              fill="none"
              aria-hidden
            >
              <path
                d="M5 23V9L11.5 17L16 11.5L20.5 17L27 9V23"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="16" cy="24" r="2" fill="currentColor" />
            </svg>
          </span>
          <span className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
            {first}
            <span className="text-violet-600">{last}</span>
          </span>
        </div>
        <address className="not-italic text-left sm:text-right text-[12.5px] leading-6 text-slate-500">
          {head.email}
          <br />
          {head.phone}
          <br />
          {LETTER_ADDRESS}
        </address>
      </header>
      <div
        className="mx-6 sm:mx-14 h-[3px] rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 print:[-webkit-print-color-adjust:exact] print:[print-color-adjust:exact]"
        aria-hidden
      />

      <div className="px-6 py-8 sm:px-14 space-y-6">
        <div className="flex flex-wrap justify-between gap-2 text-[13px] text-slate-500">
          <p>
            Ref:{" "}
            <span className="font-semibold text-slate-800">{l.number}</span>
          </p>
          <p>Date: {dated}</p>
        </div>

        <div className="text-[13.5px]">
          <p className="font-bold text-slate-900">{l.candidateName}</p>
          {l.candidateAddress && (
            <p className="whitespace-pre-line text-slate-600">
              {l.candidateAddress}
            </p>
          )}
          <p className="text-slate-600">
            {[l.candidateEmail, l.candidatePhone].filter(Boolean).join(" · ")}
          </p>
        </div>

        <h1 className="text-lg font-extrabold text-slate-900">
          {joining
            ? `Subject: Letter of appointment for the role of ${l.designation}`
            : `Subject: Offer of employment for the role of ${l.designation}`}
        </h1>

        <p>Dear {l.candidateName},</p>
        <p className="whitespace-pre-line">
          {l.intro ||
            (joining
              ? `Thank you for accepting our offer${offerNumber ? ` (${offerNumber})` : ""}. We are pleased to confirm your appointment as ${l.designation}${l.department ? ` in our ${l.department} team` : ""} at ${head.siteName}${l.joiningDate ? `, with effect from ${fmtDate(l.joiningDate)}` : ""}. The terms of your appointment are set out below.`
              : `We are pleased to offer you the role of ${l.designation}${l.department ? ` in our ${l.department} team` : ""} at ${head.siteName}. The details of this offer are set out below.`)}
        </p>

        <section>
          <h2 className="text-[15px] font-extrabold text-slate-900 mb-1">
            Role details
          </h2>
          <table className="w-full text-[13.5px]">
            <tbody>
              <Row label="Designation" value={l.designation} />
              <Row label="Department" value={l.department} />
              <Row label="Employment type" value={l.employmentType} />
              <Row label="Date of joining" value={fmtDate(l.joiningDate)} />
              <Row label="Work location" value={l.workLocation} />
              <Row label="Reporting to" value={l.reportingTo} />
              <Row label="Working hours" value={l.workHours} />
              <Row label="Probation" value={l.probation} />
              <Row label="Notice period" value={l.noticePeriod} />
            </tbody>
          </table>
        </section>

        {l.ctcAnnual > 0 && (
          <section className="break-inside-avoid">
            <h2 className="text-[15px] font-extrabold text-slate-900 mb-1">
              Compensation
            </h2>
            <p>
              Your annual cost to company (CTC) will be{" "}
              <strong className="text-slate-900">{inr(l.ctcAnnual)}</strong>{" "}
              (Rupees {rupeesInWords(l.ctcAnnual)} only).
            </p>
            {l.salaryBreakup.length > 0 && (
              <table className="mt-3 w-full text-[13.5px] border border-slate-200">
                <thead className="bg-slate-50 print:[-webkit-print-color-adjust:exact] print:[print-color-adjust:exact]">
                  <tr>
                    <th
                      scope="col"
                      className="px-3 py-2 text-left font-semibold text-slate-600"
                    >
                      Component
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-2 text-right font-semibold text-slate-600"
                    >
                      Monthly
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-2 text-right font-semibold text-slate-600"
                    >
                      Annual
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {l.salaryBreakup.map((s, i) => (
                    <tr key={i} className="border-t border-slate-200">
                      <td className="px-3 py-2">{s.label}</td>
                      <td className="px-3 py-2 text-right tabular-nums">
                        {inr(s.monthly)}
                      </td>
                      <td className="px-3 py-2 text-right tabular-nums">
                        {inr(s.monthly * 12)}
                      </td>
                    </tr>
                  ))}
                  <tr className="border-t border-slate-300 font-bold text-slate-900">
                    <td className="px-3 py-2">Total</td>
                    <td className="px-3 py-2 text-right tabular-nums">
                      {inr(monthly)}
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums">
                      {inr(monthly * 12)}
                    </td>
                  </tr>
                </tbody>
              </table>
            )}
          </section>
        )}

        {terms.length > 0 && (
          <section>
            <h2 className="text-[15px] font-extrabold text-slate-900 mb-1">
              Terms
            </h2>
            <ol className="list-decimal pl-5 space-y-1.5">
              {terms.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ol>
          </section>
        )}

        <p>
          {joining
            ? `Please confirm your joining${l.validUntil ? ` by ${fmtDate(l.validUntil)}` : ""}. We look forward to welcoming you to the team.`
            : `${
                l.validUntil
                  ? `Please confirm your acceptance by ${fmtDate(l.validUntil)}. If we do not hear from you by then, this offer will lapse.`
                  : "Please confirm your acceptance of this offer at the earliest."
              } We look forward to working with you.`}
        </p>

        <div className="pt-4 flex flex-wrap justify-between gap-10 break-inside-avoid">
          <div>
            <p>For {head.siteName}</p>
            <div className="h-16" aria-hidden />
            <p className="font-bold text-slate-900">{l.signatoryName}</p>
            <p className="text-slate-600">{l.signatoryTitle}</p>
          </div>
          <div className="min-w-[220px]">
            <p>
              {joining
                ? "Confirmed by the candidate"
                : "Accepted by the candidate"}
            </p>
            {l.status === "ACCEPTED" && l.respondedAt ? (
              <>
                <p className="mt-6 h-10 font-bold text-emerald-700">
                  {joining ? "Confirmed online" : "Accepted online"}
                </p>
                <p className="mt-2 text-slate-600">{l.candidateName}</p>
                <p className="text-slate-600">Date: {fmtDate(l.respondedAt)}</p>
              </>
            ) : (
              <>
                <div className="h-16 border-b border-slate-300" aria-hidden />
                <p className="mt-2 text-slate-600">{l.candidateName}</p>
                <p className="text-slate-600">Date: ____________</p>
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
