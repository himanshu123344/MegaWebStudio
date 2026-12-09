/** Shared design tokens (Tailwind class strings) and small layout primitives for the public site. */

export const container = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8";

export const eyebrow = "text-xs font-bold uppercase tracking-[0.25em] text-blue-600";
export const h1 = "font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.05]";
export const h2 = "font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight";
export const lead = "text-base sm:text-lg text-slate-600 leading-relaxed";
export const gradientText = "bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent";

export const card = "rounded-2xl border border-slate-200 bg-white shadow-sm";
export const cardHover = `${card} transition hover:shadow-lg hover:shadow-slate-200/70 hover:-translate-y-0.5`;
export const pill = "inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-700";

const btnBase = "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition";
export const btnPrimary = `${btnBase} bg-slate-900 text-white shadow-lg shadow-slate-900/15 hover:bg-slate-800`;
export const btnSecondary = `${btnBase} border border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50`;
export const btnBlue = `${btnBase} bg-blue-600 text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700`;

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
        <p className={eyebrow}>{kicker}</p>
        <h2 className={`${h2} mt-3`}>{title}</h2>
        {desc && <p className="mt-4 text-slate-600">{desc}</p>}
      </div>
    );
  }
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
      <div className="max-w-3xl">
        <p className={eyebrow}>{kicker}</p>
        <h2 className={`${h2} mt-3`}>{title}</h2>
        {desc && <p className="mt-4 text-slate-600 leading-relaxed">{desc}</p>}
      </div>
      {action}
    </div>
  );
}

/** Page header used at the top of inner pages. */
export function PageHero({ kicker, title, desc, children }: { kicker: string; title: React.ReactNode; desc?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="bg-slate-50 border-b border-slate-200">
      <div className={`${container} py-16 sm:py-20`}>
        <div className="max-w-3xl">
          <p className={eyebrow}>{kicker}</p>
          <h1 className={`font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight mt-3`}>{title}</h1>
          {desc && <p className={`${lead} mt-5`}>{desc}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
