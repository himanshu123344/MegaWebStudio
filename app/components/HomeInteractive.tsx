import { ChevronDown } from "lucide-react";
import { inline } from "./RichText";

/**
 * Accordion of questions/answers (first item open by default).
 * Built on <details>, so every answer is part of the HTML that search engines read,
 * and it works without JavaScript. Answers support **bold** and [links](/path).
 */
const ACCENTS = {
  violet: { open: "open:border-violet-200 open:bg-violet-50/40", icon: "group-open:text-violet-600" },
  blue: { open: "open:border-blue-200 open:bg-blue-50/40", icon: "group-open:text-blue-600" },
};

export function FaqAccordion({ items, accent = "violet" }: { items: { q: string; a: string }[]; accent?: keyof typeof ACCENTS }) {
  const a = ACCENTS[accent];
  return (
    <div className="space-y-4">
      {items.map((item, i) => (
        <details
          key={item.q}
          name="faq"
          open={i === 0}
          className={`group rounded-2xl border border-slate-200 bg-white transition ${a.open} open:shadow-sm`}
        >
          <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer px-6 py-5 flex items-center justify-between text-left gap-4">
            <h3 className="font-display font-bold text-base sm:text-lg text-slate-900">{item.q}</h3>
            <ChevronDown className={`w-5 h-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180 ${a.icon}`} aria-hidden />
          </summary>
          <div className="px-6 pb-6 text-sm sm:text-base text-slate-600 leading-relaxed">{inline(item.a)}</div>
        </details>
      ))}
    </div>
  );
}
