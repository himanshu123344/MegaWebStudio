"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";
import { conceptImage, type DesignConcept } from "@/lib/content/design-concepts";

const SIZES = "(min-width: 1024px) 600px, (min-width: 768px) 50vw, 100vw";

/** Design concept cards in a grid (2 columns on desktop, 1 on mobile). A click opens the image in a lightbox. */
export default function ConceptGallery({ concepts }: { concepts: DesignConcept[] }) {
  const [open, setOpen] = useState<DesignConcept | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  // While open: Escape closes it, the page behind does not scroll, focus moves to the close button
  // and goes back to the card when it closes.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      opener.current?.focus();
    };
  }, [open]);

  return (
    <>
      <ul className="grid gap-8 md:grid-cols-2">
        {concepts.map((c) => (
          <li key={c.slug} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:shadow-lg hover:shadow-slate-200/70">
            <button
              type="button"
              onClick={(e) => {
                opener.current = e.currentTarget;
                setOpen(c);
              }}
              aria-label={`View the ${c.name} design concept larger`}
              className="relative block w-full overflow-hidden bg-slate-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-inset"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP files with their own srcset */}
              <img
                src={conceptImage(c.slug, 800)}
                srcSet={`${conceptImage(c.slug, 800)} 800w, ${conceptImage(c.slug, 1600)} 1600w`}
                sizes={SIZES}
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                alt={c.alt}
                className="aspect-[4/3] h-auto w-full object-cover transition duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-slate-700 opacity-0 shadow-sm ring-1 ring-slate-200 transition group-hover:opacity-100" aria-hidden>
                <Maximize2 className="h-4 w-4" />
              </span>
            </button>
            <div className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">{c.industry}</p>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-600">Design Concept</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-extrabold tracking-tight text-slate-900">{c.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{c.description}</p>
            </div>
          </li>
        ))}
      </ul>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${open.name}, ${open.industry} design concept`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm sm:p-8"
          onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        >
          <button
            ref={closeBtn}
            type="button"
            onClick={() => setOpen(null)}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
          <figure className="w-full max-w-6xl">
            {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP files with their own srcset */}
            <img
              src={conceptImage(open.slug, 1600)}
              srcSet={`${conceptImage(open.slug, 800)} 800w, ${conceptImage(open.slug, 1600)} 1600w`}
              sizes="(min-width: 1200px) 1152px, 100vw"
              width={1600}
              height={1200}
              alt={open.alt}
              className="mx-auto h-auto max-h-[80vh] w-auto rounded-xl object-contain shadow-2xl"
            />
            <figcaption className="mt-4 text-center text-sm text-slate-300">
              <span className="font-semibold text-white">{open.name}</span> · {open.industry} · Design concept for a fictional brand, not client work
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
