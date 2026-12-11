import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { isAdmin } from "@/lib/admin-auth";
import { getSiteSettings, SITE_URL } from "@/lib/site";
import { fmtDate, inr, proposalTotals, toProposal } from "@/lib/proposals";
import ProposalActions from "./ProposalActions";

type Props = { params: Promise<{ token: string }> };

const getProposal = cache(async (token: string) => {
  const row = await prisma.proposal.findUnique({ where: { token } });
  return row ? toProposal(row) : null;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProposal((await params).token);
  return {
    title: { absolute: p ? `Proposal ${p.number}: ${p.title} | Meta Web Studio` : "Proposal | Meta Web Studio" },
    robots: { index: false, follow: false },
  };
}

/** A proposal stays acceptable until the end of its "valid until" day. */
function isExpired(validUntil: string | null) {
  return !!validUntil && new Date(validUntil).getTime() < Date.now() - 864e5;
}

const PAYMENTS = [
  { label: "Advance, on acceptance", share: 50 },
  { label: "On design approval", share: 25 },
  { label: "On launch, before handover", share: 25 },
];

export default async function ProposalPage({ params }: Props) {
  const { token } = await params;
  const [p, settings, admin] = await Promise.all([getProposal(token), getSiteSettings(), isAdmin()]);
  // Drafts are visible only to a logged-in admin (preview before sending).
  if (!p || (p.status === "DRAFT" && !admin)) notFound();

  const { subtotal, gst, total } = proposalTotals(p);
  const expired = isExpired(p.validUntil);
  const [first, last] = /^(.+?)([A-Z][a-z]+)$/.exec(settings.siteName)?.slice(1) ?? [settings.siteName, ""];
  const terms = p.terms.split(/\r?\n/).map((t) => t.trim()).filter(Boolean);

  return (
    <div className="min-h-screen bg-slate-100 py-6 sm:py-12 px-3 sm:px-6 print:bg-white print:p-0">
      {p.status === "DRAFT" && (
        <p className="max-w-4xl mx-auto mb-4 rounded-xl bg-amber-100 border border-amber-300 px-4 py-3 text-sm font-semibold text-amber-900 print:hidden">
          Draft preview: only you can see this page until the proposal is sent from the admin panel.
        </p>
      )}

      <article className="max-w-4xl mx-auto overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-900/10 print:shadow-none print:rounded-none">
        {/* Cover */}
        <header className="relative overflow-hidden bg-slate-950 px-6 py-10 sm:px-12 sm:py-14 text-white print:[-webkit-print-color-adjust:exact] print:[print-color-adjust:exact]">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-600/30 blur-3xl" aria-hidden />
          <div className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-violet-600/25 blur-3xl" aria-hidden />
          <div className="relative">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div>
                <p className="font-display text-2xl font-extrabold tracking-tight">
                  {first}
                  <span className="text-blue-400">{last}</span>
                </p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400">Web Design & Development Studio</p>
              </div>
              <div className="text-right text-sm text-slate-300">
                <p className="font-bold text-white">Proposal {p.number}</p>
                <p className="mt-1">{fmtDate(p.sentAt ?? p.createdAt)}</p>
              </div>
            </div>
            <p className="mt-12 text-xs font-bold uppercase tracking-[0.25em] text-blue-300">Prepared for {p.company || p.clientName}</p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold leading-tight max-w-2xl">{p.title}</h1>
            <dl className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <dt className="text-slate-400">Investment</dt>
                <dd className="mt-1 text-lg font-extrabold">{inr(total)}</dd>
              </div>
              {p.timeline && (
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                  <dt className="text-slate-400">Timeline</dt>
                  <dd className="mt-1 text-lg font-extrabold">{p.timeline}</dd>
                </div>
              )}
              {p.validUntil && (
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                  <dt className="text-slate-400">Valid until</dt>
                  <dd className={`mt-1 text-lg font-extrabold ${expired ? "text-red-300" : ""}`}>{fmtDate(p.validUntil)}</dd>
                </div>
              )}
            </dl>
          </div>
        </header>
        <div className="h-1 bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500" aria-hidden />

        <div className="px-6 py-10 sm:px-12 sm:py-12 space-y-12">
          {/* Intro */}
          <section>
            <p className="text-lg text-slate-700 leading-relaxed">Dear {p.clientName},</p>
            <p className="mt-4 text-slate-700 leading-relaxed whitespace-pre-line">
              {p.intro ||
                `Thank you for considering ${settings.siteName}. This proposal sets out what we will deliver, how long it will take and what it costs, with a fixed price and no hidden charges.`}
            </p>
          </section>

          {/* Scope & pricing */}
          <section>
            <h2 className="font-display text-2xl font-extrabold text-slate-900">Scope and investment</h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Item</th>
                    <th className="px-5 py-3 text-right w-36">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {p.items.map((it, i) => (
                    <tr key={i} className="align-top break-inside-avoid">
                      <td className="px-5 py-4">
                        <p className="font-bold text-slate-900">{it.title}</p>
                        {it.desc && <p className="mt-1 text-slate-600 leading-relaxed whitespace-pre-line">{it.desc}</p>}
                      </td>
                      <td className="px-5 py-4 text-right font-semibold text-slate-900 whitespace-nowrap">{inr(it.price)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t border-slate-200 bg-slate-50">
                  <tr>
                    <td className="px-5 py-2.5 text-right text-slate-600">Subtotal</td>
                    <td className="px-5 py-2.5 text-right font-semibold text-slate-900">{inr(subtotal)}</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-2.5 text-right text-slate-600">GST ({p.gstPercent}%)</td>
                    <td className="px-5 py-2.5 text-right font-semibold text-slate-900">{inr(gst)}</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-5 py-4 text-right font-extrabold text-slate-900">Total</td>
                    <td className="px-5 py-4 text-right text-lg font-extrabold text-blue-700">{inr(total)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </section>

          {/* Payment schedule */}
          <section className="break-inside-avoid">
            <h2 className="font-display text-2xl font-extrabold text-slate-900">Payment schedule</h2>
            <ol className="mt-5 grid sm:grid-cols-3 gap-4">
              {PAYMENTS.map((m, i) => (
                <li key={m.label} className="rounded-2xl border border-slate-200 p-5">
                  <span className="flex w-8 h-8 items-center justify-center rounded-full bg-blue-50 text-sm font-extrabold text-blue-700">{i + 1}</span>
                  <p className="mt-3 text-sm text-slate-600">{m.label}</p>
                  <p className="mt-1 text-lg font-extrabold text-slate-900">
                    {m.share}% · {inr(Math.round((total * m.share) / 100))}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* Terms */}
          {terms.length > 0 && (
            <section className="break-inside-avoid">
              <h2 className="font-display text-2xl font-extrabold text-slate-900">Terms</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700 leading-relaxed">
                {terms.map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-slate-500">
                Full terms of service: <a className="text-blue-700 underline" href={`${SITE_URL}/terms`}>{SITE_URL.replace(/^https?:\/\//, "")}/terms</a>
              </p>
            </section>
          )}

          {/* Accept */}
          <section className="print:hidden">
            {expired && p.status !== "ACCEPTED" ? (
              <p className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm font-semibold text-red-800">
                This proposal has expired. Please contact us for an updated quote.
              </p>
            ) : (
              <ProposalActions token={p.token} accepted={p.status === "ACCEPTED"} canAccept={p.status === "SENT"} />
            )}
          </section>

          {/* Signature block for the printed copy */}
          <section className="hidden print:grid grid-cols-2 gap-10 pt-6 text-sm">
            <div>
              <div className="h-12 border-b border-slate-400" />
              <p className="mt-2 text-slate-600">For {p.company || p.clientName} · Date</p>
            </div>
            <div>
              <div className="h-12 border-b border-slate-400" />
              <p className="mt-2 text-slate-600">For {settings.siteName} · Date</p>
            </div>
          </section>
        </div>

        <footer className="border-t border-slate-200 bg-slate-50 px-6 py-6 sm:px-12 text-sm text-slate-600 flex flex-wrap justify-between gap-3">
          <span>
            {settings.siteName} · {settings.address}
          </span>
          <span>
            {settings.contactPhone} · {settings.contactEmail}
          </span>
        </footer>
      </article>
    </div>
  );
}
