import Link from "next/link";
import { ArrowRight, BadgeCheck, MessageSquareQuote, Star } from "lucide-react";
import { initials, REVIEW_SOURCES, type ReviewSource, type Testimonial } from "@/lib/testimonials";

type CardData = Pick<
  Testimonial,
  "name" | "role" | "company" | "country" | "quote" | "rating" | "source" | "sourceUrl" | "highlight" | "avatarUrl" | "featured"
>;

function GoogleG({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export function SourceIcon({ source }: { source: ReviewSource }) {
  switch (source) {
    case "GOOGLE":
      return <GoogleG />;
    case "CLUTCH":
      return <span className="w-3 h-3 rounded-full bg-[#EF4335] ring-2 ring-[#EF4335]/30" aria-hidden />;
    case "LINKEDIN":
      return (
        <span className="w-3.5 h-3.5 rounded-[3px] bg-[#0A66C2] text-[8px] font-black leading-none text-white grid place-items-center" aria-hidden>
          in
        </span>
      );
    case "UPWORK":
      return (
        <span className="w-3.5 h-3.5 rounded-[3px] bg-[#14A800] text-[7px] font-black leading-none text-white grid place-items-center" aria-hidden>
          Up
        </span>
      );
    case "FIVERR":
      return (
        <span className="w-3.5 h-3.5 rounded-full bg-[#1DBF73] text-[8px] font-black leading-none text-white grid place-items-center" aria-hidden>
          fi
        </span>
      );
    case "JUSTDIAL":
      return (
        <span className="w-3.5 h-3.5 rounded-[3px] bg-[#FF7A00] text-[7px] font-black leading-none text-white grid place-items-center" aria-hidden>
          Jd
        </span>
      );
    default:
      return <MessageSquareQuote className="w-3.5 h-3.5 text-violet-300" aria-hidden />;
  }
}

export function Stars({ value, className = "w-4 h-4" }: { value: number; className?: string }) {
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`Rated ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${className} ${i <= Math.round(value) ? "fill-amber-400 text-amber-400" : "fill-white/10 text-white/15"}`}
          aria-hidden
        />
      ))}
    </div>
  );
}

export function TestimonialCard({ t }: { t: CardData }) {
  const meta = [[t.role, t.company].filter(Boolean).join(", "), t.country].filter(Boolean).join(" · ");
  return (
    <figure
      className={`group relative flex flex-col h-full rounded-3xl border p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 ${
        t.featured
          ? "border-indigo-400/25 bg-gradient-to-br from-indigo-600/25 via-purple-700/10 to-transparent hover:border-indigo-300/40"
          : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <Stars value={t.rating} />
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-300">
          <SourceIcon source={t.source} /> {REVIEW_SOURCES[t.source]}
        </span>
      </div>

      <blockquote className={`mt-5 flex-1 text-slate-100 ${t.featured ? "text-lg sm:text-xl leading-relaxed" : "text-[15px] leading-relaxed"}`}>
        <p>&ldquo;{t.quote}&rdquo;</p>
      </blockquote>

      <figcaption className="mt-6 pt-5 border-t border-white/10 flex items-center gap-4">
        {t.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- admin-provided photo URL from any host
          <img
            src={t.avatarUrl}
            alt=""
            width={52}
            height={52}
            loading="lazy"
            className="w-13 h-13 shrink-0 rounded-full object-cover ring-2 ring-cyan-400/40 ring-offset-2 ring-offset-[#0b0d22]"
          />
        ) : (
          <span
            className="w-13 h-13 shrink-0 rounded-full bg-gradient-to-br from-[#3B6EF5] to-[#8B5CF6] grid place-items-center text-base font-extrabold text-white ring-2 ring-cyan-400/40 ring-offset-2 ring-offset-[#0b0d22]"
            aria-hidden
          >
            {initials(t.name)}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <div className="font-bold text-white truncate">{t.name}</div>
          {meta && <div className="text-sm text-slate-400 truncate">{meta}</div>}
          {t.highlight && (
            <div className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px] shadow-cyan-400" aria-hidden />
              {t.highlight}
            </div>
          )}
        </div>
        {t.sourceUrl && (
          <a
            href={t.sourceUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            title={`View this review on ${REVIEW_SOURCES[t.source]}`}
            className="shrink-0 w-9 h-9 rounded-full bg-emerald-500/15 text-emerald-400 grid place-items-center hover:bg-emerald-500/25 transition-colors"
          >
            <BadgeCheck className="w-5 h-5" aria-hidden />
            <span className="sr-only">View original review</span>
          </a>
        )}
      </figcaption>
    </figure>
  );
}

/**
 * A "get a quote" tile that fills the empty cells left in the last grid row
 * (2 columns on tablets, 3 on desktop; wide cards take two cells). Null when rows are full.
 */
function fillerClass(reviews: Pick<Testimonial, "featured">[]) {
  const cells = reviews.reduce((n, r) => n + (r.featured ? 2 : 1), 0);
  const md = (2 - (cells % 2)) % 2; // 0 or 1 empty cell
  const lg = (3 - (cells % 3)) % 3; // 0, 1 or 2 empty cells
  if (!md && !lg) return null;
  return ["hidden", md ? "md:block" : "", lg ? `lg:block ${lg === 2 ? "lg:col-span-2" : "lg:col-span-1"}` : "lg:hidden"]
    .filter(Boolean)
    .join(" ");
}

const VERIFIED_LABEL: Record<string, string> = { upwork: "Upwork", fiverr: "Fiverr", linkedin: "LinkedIn" };

/**
 * Homepage reviews. Renders nothing until at least one real review is published in Admin → Reviews.
 * `profiles` are the owner's public profile links (Upwork, Fiverr, LinkedIn) from Admin → Settings.
 */
export default function TestimonialsSection({ reviews, profiles = [] }: { reviews: Testimonial[]; profiles?: [string, string][] }) {
  const verified = profiles.filter(([k]) => k in VERIFIED_LABEL);
  if (reviews.length === 0) return null;
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  const sources = [...new Set(reviews.map((r) => r.source))];
  const cta = fillerClass(reviews);

  return (
    <section aria-labelledby="reviews-title" className="relative overflow-hidden bg-[#070818] py-24 text-white">
      {/* Starfield + glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(1px 1px at 20px 30px, rgba(255,255,255,.5) 50%, transparent 51%), radial-gradient(1px 1px at 120px 90px, rgba(165,180,252,.45) 50%, transparent 51%), radial-gradient(1.5px 1.5px at 200px 160px, rgba(255,255,255,.35) 50%, transparent 51%)",
          backgroundSize: "260px 220px",
        }}
        aria-hidden
      />
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-indigo-600/20 blur-[120px]" aria-hidden />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[500px] h-[400px] rounded-full bg-purple-700/15 blur-[120px]" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
            Client reviews
          </span>
          <h2 id="reviews-title" className="mt-6 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
            What Clients Say{" "}
            <span className="text-gradient">About Working With Me</span>
          </h2>
          <p className="mt-5 text-lg text-slate-300">
            Honest feedback from business owners we have built websites, apps and marketing for.
          </p>
        </div>

        <div className="mt-8 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-3 rounded-3xl lg:rounded-full border border-white/10 bg-white/[0.04] px-6 py-3.5 backdrop-blur">
            <div className="flex items-center gap-3">
              <span className="text-3xl font-extrabold text-gradient">
                {avg.toFixed(1)}
              </span>
              <div className="text-left">
                <Stars value={avg} className="w-3.5 h-3.5" />
                <div className="text-xs text-slate-400 mt-0.5">
                  from {reviews.length} client review{reviews.length === 1 ? "" : "s"}
                </div>
              </div>
            </div>
            <span className="hidden sm:block w-px h-8 bg-white/15" aria-hidden />
            <ul className="flex flex-wrap items-center gap-4 text-sm font-semibold text-slate-200">
              {sources.map((s) => (
                <li key={s} className="flex items-center gap-1.5">
                  <SourceIcon source={s} /> {REVIEW_SOURCES[s]}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {verified.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-300">
            <span className="font-semibold">Verified on:</span>
            {verified.map(([key, url]) => (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 font-semibold text-white hover:bg-white/10 transition"
              >
                <BadgeCheck className="w-4 h-4 text-emerald-400" aria-hidden /> {VERIFIED_LABEL[key]}
              </a>
            ))}
          </div>
        )}

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3 grid-flow-dense">
          {reviews.map((t) => (
            <div key={t.id} className={t.featured ? "md:col-span-2" : ""}>
              <TestimonialCard t={t} />
            </div>
          ))}
          {cta && (
            <div className={cta}>
              <div className="relative h-full overflow-hidden rounded-3xl border border-fuchsia-400/20 bg-gradient-to-br from-violet-500/10 via-fuchsia-600/10 to-orange-500/10 p-7 flex flex-col justify-center">
                <div className="pointer-events-none absolute -right-16 -top-16 w-48 h-48 rounded-full bg-fuchsia-400/15 blur-3xl" aria-hidden />
                <h3 className="relative text-2xl font-extrabold leading-snug">Your business could be our next project</h3>
                <p className="relative mt-3 text-slate-300">
                  Tell us what you need. You get a clear plan and a fixed quote within 24 hours.
                </p>
                <Link
                  href="/contact"
                  className="relative mt-6 inline-flex self-start items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 hover:bg-violet-50 transition-colors"
                >
                  Get a free quote <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
