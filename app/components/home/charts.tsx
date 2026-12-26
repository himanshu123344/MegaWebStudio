/**
 * Small inline-SVG chart helpers for the home page sample dashboards. No chart library: a few path strings.
 * Every number drawn with these is example data and sits next to a <SampleTag />.
 */

type Pt = [number, number];

/** Points for values spread evenly across a box, highest value near the top. */
function toPoints(values: number[], w: number, h: number, pad = 6, max = Math.max(...values)): Pt[] {
  const step = (w - pad * 2) / (values.length - 1);
  return values.map((v, i) => [pad + i * step, h - pad - (v / max) * (h - pad * 2)]);
}

/** A smooth line through the points (Catmull-Rom turned into cubic Béziers). */
function smooth(pts: Pt[]) {
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

export function linePath(values: number[], w: number, h: number, max?: number) {
  return smooth(toPoints(values, w, h, 6, max));
}

export function areaPath(values: number[], w: number, h: number, max?: number) {
  const pts = toPoints(values, w, h, 6, max);
  return `${smooth(pts)} L${pts[pts.length - 1][0].toFixed(1)},${h} L${pts[0][0].toFixed(1)},${h} Z`;
}

/** The marker on every card that shows example numbers. */
export function SampleTag({ text = "Sample data" }: { text?: string }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700">
      {text}
    </span>
  );
}

/** A circular progress ring with the value in the middle. `ratio` is 0–1. */
export function Ring({ ratio, label, value, color = "#059669", size = 92 }: { ratio: number; label: string; value: string; color?: string; size?: number }) {
  const r = 40;
  const c = 2 * Math.PI * r;
  return (
    <figure className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
          <circle cx="50" cy="50" r={r} fill="none" stroke="#E2E8F0" strokeWidth="9" />
          <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" strokeDasharray={`${(c * ratio).toFixed(1)} ${c.toFixed(1)}`} />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-display text-lg font-extrabold text-slate-900">{value}</span>
      </div>
      <figcaption className="text-xs font-semibold text-slate-600">{label}</figcaption>
    </figure>
  );
}
