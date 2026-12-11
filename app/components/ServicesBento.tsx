import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CardImage from "./CardImage";
import type { ExplorerCategory } from "./ServicesExplorer";

/**
 * Homepage services overview: one photo tile per category in a bento layout.
 * Desktop (5 categories, in order 1–5):
 *   [ 1 (tall) ][ 2 ][ 3 ]
 *   [ 1 (tall) ][ 5 (tall) ]
 *   [    4     ][ 5 (tall) ]
 */
const LAYOUT = [
  "min-h-[420px] lg:col-start-1 lg:row-start-1 lg:col-span-6 lg:row-span-2",
  "min-h-[260px] lg:col-start-7 lg:row-start-1 lg:col-span-3",
  "min-h-[260px] lg:col-start-10 lg:row-start-1 lg:col-span-3",
  "min-h-[260px] lg:col-start-1 lg:row-start-3 lg:col-span-6",
  "min-h-[420px] lg:col-start-7 lg:row-start-2 lg:col-span-6 lg:row-span-2",
];
const BIG = new Set([0, 4]);

export default function ServicesBento({ categories }: { categories: ExplorerCategory[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[minmax(240px,auto)]">
      {categories.map((c, i) => {
        const cover = c.services.find((s) => s.image)?.image ?? null;
        const big = BIG.has(i);
        const num = String(i + 1).padStart(2, "0");
        return (
          <article
            key={c.id}
            className={`group relative overflow-hidden rounded-3xl bg-slate-900 text-white shadow-lg shadow-slate-900/10 ${
              LAYOUT[i] ?? "lg:col-span-4 min-h-[260px]"
            } ${big ? "sm:col-span-2" : ""}`}
          >
            {cover && (
              <CardImage
                src={cover}
                alt={`${c.title} services by Meta Web Studio`}
                sizes={big ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                className="transition duration-700 group-hover:scale-105"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-slate-950/5" aria-hidden />

            <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-lg bg-white/15 backdrop-blur px-2.5 py-1 text-xs font-bold">{num}</span>
                <Link
                  href={`/services/${c.slug}`}
                  aria-label={`Explore ${c.title}`}
                  className="w-10 h-10 rounded-full bg-white text-slate-900 flex items-center justify-center transition group-hover:bg-violet-600 group-hover:text-white group-hover:rotate-45"
                >
                  <ArrowUpRight className="w-5 h-5" aria-hidden />
                </Link>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">{c.services.length} Services</p>
                <h3 className={`mt-2 font-bold leading-tight ${big ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
                  <Link href={`/services/${c.slug}`} className="hover:text-violet-200 transition">
                    {c.title}
                  </Link>
                </h3>
                {big && <p className="mt-3 max-w-md text-sm sm:text-base text-slate-300 leading-relaxed">{c.shortDesc}</p>}
                <ul className="mt-5 flex flex-wrap gap-2">
                  {c.services.map((s) => (
                    <li key={s.id}>
                      <Link
                        href={`/services/${c.slug}/${s.slug}`}
                        className="inline-block rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur hover:bg-white hover:text-slate-900 transition"
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
