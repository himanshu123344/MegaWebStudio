import { FileCheck2, LifeBuoy, MessagesSquare, ShieldCheck, Star } from "lucide-react";
import { hasPlaceholder, initials, REVIEW_SOURCES, type Testimonial } from "@/lib/testimonials";

/**
 * Home page "Why business owners stay with Meta Web Studio": client reviews plus the business guarantees.
 * Reviews come only from Admin → Reviews (published, no "[placeholder]" text), so nothing here is invented.
 * With no published review the section still shows the heading and the guarantees.
 */

// Business promises chosen by the owner (2026-12-26).
const GUARANTEES = [
  { Icon: FileCheck2, label: "Transparent fixed pricing", desc: "A written quote before work starts. No surprise add-ons or hidden billing." },
  { Icon: ShieldCheck, label: "100% code & domain ownership", desc: "Full admin access, source code and hosting details are handed over to you." },
  { Icon: MessagesSquare, label: "Dedicated account manager", desc: "One point of contact on WhatsApp and phone, with the team building your site." },
  { Icon: LifeBuoy, label: "30-day post-launch free support", desc: "Bug fixes, minor text updates and launch monitoring included at no extra cost." },
];

function Stars({ rating }: { rating: number }) {
  const n = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < n ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}`} aria-hidden />
      ))}
    </span>
  );
}

export default function HomeReviews({ reviews, kicker }: { reviews: Testimonial[]; kicker: string }) {
  const shown = reviews.filter((r) => r.published && !hasPlaceholder(r)).slice(0, 6);

  return (
    <section className="py-20 sm:py-24" aria-labelledby="reviews-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-blue-700">{kicker}</p>
          <h2 id="reviews-title" className="mt-4 font-display text-3xl font-extrabold tracking-[-0.02em] leading-[1.12] text-slate-900 sm:text-[2.6rem]">
            Why business owners stay with Meta Web Studio.
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            {shown.length > 0
              ? "Feedback from founders and decision-makers who trust us with their websites, leads and Google rankings."
              : "What every client gets from us, agreed in writing before work begins."}
          </p>
        </div>

        {shown.length > 0 && (
          <ul className="mb-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((r) => {
              const who = [r.role, r.company].filter(Boolean).join(", ");
              return (
                <li key={r.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <Stars rating={r.rating} />
                    {r.highlight && (
                      <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">{r.highlight}</span>
                    )}
                  </div>
                  <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-slate-700">&ldquo;{r.quote}&rdquo;</blockquote>
                  <div className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700" aria-hidden>
                      {initials(r.name)}
                    </span>
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900">{r.name}</p>
                      {who && <p className="truncate text-sm text-slate-500">{who}</p>}
                    </div>
                    {r.sourceUrl ? (
                      <a href={r.sourceUrl} target="_blank" rel="noopener nofollow" className="ml-auto shrink-0 text-xs font-semibold text-blue-700 hover:text-blue-900">
                        {REVIEW_SOURCES[r.source]}
                      </a>
                    ) : (
                      <span className="ml-auto shrink-0 text-xs text-slate-400">{REVIEW_SOURCES[r.source]}</span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GUARANTEES.map(({ Icon, label, desc }) => (
            <li key={label} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
                <Icon className="h-5 w-5 text-emerald-600" aria-hidden />
              </span>
              <p className="mt-4 font-bold text-slate-900">{label}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
