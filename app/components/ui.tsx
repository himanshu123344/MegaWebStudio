/** Shared design tokens (Tailwind class strings) and small layout primitives for the public site. */

export const container = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8";

export const eyebrow = "text-xs font-bold uppercase tracking-[0.25em] text-violet-600";
export const h1 = "font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.05]";
export const h2 = "font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight";
export const lead = "text-base sm:text-lg text-slate-600 leading-relaxed";
export const gradientText = "text-gradient";
export const brandGradient = "bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500";

export const card = "rounded-2xl border border-slate-200 bg-white shadow-sm";
export const cardHover = `${card} transition hover:shadow-lg hover:shadow-slate-200/70 hover:-translate-y-0.5`;
export const pill = "inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-1.5 text-sm font-semibold text-violet-700";

const btnBase = "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition";
export const btnPrimary = `${btnBase} bg-slate-900 text-white shadow-lg shadow-slate-900/15 hover:bg-slate-800`;
export const btnSecondary = `${btnBase} border border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50`;
export const btnBlue = `${btnBase} bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 text-white shadow-lg shadow-violet-600/25 hover:brightness-110`;

// Variants for text and buttons placed on the dark page banners.
export const eyebrowDark = "text-xs font-bold uppercase tracking-[0.25em] text-violet-300";
export const leadDark = "text-base sm:text-lg text-slate-300 leading-relaxed";
export const pillDark = "inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-semibold text-violet-200 backdrop-blur";
export const btnLight = `${btnBase} bg-white text-slate-900 shadow-lg shadow-black/20 hover:bg-violet-50 hover:-translate-y-0.5`;
export const btnGhostDark = `${btnBase} border border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10`;

export function SectionHeading({
  kicker,
  title,
  desc,
  center = false,
  action,
}: {
  kicker: string;
  title: React.ReactNode;
  desc?: React.ReactNode;
  center?: boolean;
  action?: React.ReactNode;
}) {
  if (center) {
    return (
      <div className="text-center max-w-3xl mx-auto mb-12">
        <p className={`${eyebrow} inline-flex items-center gap-2`}>
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500" aria-hidden />
          {kicker}
        </p>
        <h2 className={`${h2} mt-3`}>{title}</h2>
        {desc && <p className="mt-4 text-slate-600">{desc}</p>}
      </div>
    );
  }
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
      <div className="max-w-3xl">
        <p className={`${eyebrow} inline-flex items-center gap-2`}>
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500" aria-hidden />
          {kicker}
        </p>
        <h2 className={`${h2} mt-3`}>{title}</h2>
        {desc && <p className="mt-4 text-slate-600 leading-relaxed">{desc}</p>}
      </div>
      {action}
    </div>
  );
}

/** Dark banner background shared by the top section of every inner page. */
export function DarkBanner({ as: Tag = "section", children }: { as?: "section" | "header"; children: React.ReactNode }) {
  return (
    <Tag className="relative overflow-hidden bg-night text-white">
      <div className="absolute inset-0 bg-hero-grid opacity-20 invert" aria-hidden />
      <div className="absolute -top-40 -right-24 h-[460px] w-[460px] rounded-full bg-violet-600/30 blur-3xl will-change-transform animate-blob [animation-iteration-count:2] motion-loop" aria-hidden />
      <div className="absolute -bottom-48 -left-32 h-[420px] w-[420px] rounded-full bg-fuchsia-600/20 blur-3xl will-change-transform animate-blob [animation-iteration-count:2] motion-loop [animation-delay:-8s]" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-fuchsia-500/60 to-transparent" aria-hidden />
      <div className="relative">{children}</div>
    </Tag>
  );
}

/** Page header used at the top of inner pages. */
export function PageHero({ breadcrumb, kicker, title, desc, children }: { breadcrumb?: React.ReactNode; kicker: string; title: React.ReactNode; desc?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <DarkBanner>
      <div className={`${container} py-16 sm:py-24`}>
        {breadcrumb && <div className="mb-8">{breadcrumb}</div>}
        <div className="max-w-3xl">
          <p className={`${eyebrowDark} animate-fade-up`}>{kicker}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight mt-4">{title}</h1>
          {desc && <p className={`${leadDark} mt-5 animate-fade-up [animation-delay:120ms]`}>{desc}</p>}
        </div>
        {children}
      </div>
    </DarkBanner>
  );
}
