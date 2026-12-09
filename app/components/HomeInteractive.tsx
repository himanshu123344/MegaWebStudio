"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

/** Accordion of questions/answers (first item open by default). */
export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {items.map((item, i) => {
        const isOpen = openIdx === i;
        return (
          <div
            key={item.q}
            className={`rounded-2xl border transition ${isOpen ? "border-blue-200 bg-blue-50/40 shadow-sm" : "border-slate-200 bg-white"}`}
          >
            <h3>
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                className="w-full px-6 py-5 flex items-center justify-between text-left gap-4"
              >
                <span className="font-display font-bold text-base sm:text-lg text-slate-900">{item.q}</span>
                <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${isOpen ? "rotate-180 text-blue-600" : "text-slate-400"}`} aria-hidden />
              </button>
            </h3>
            <div id={`faq-${i}`} hidden={!isOpen} className="px-6 pb-6 text-sm sm:text-base text-slate-600 leading-relaxed">
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
