import { CheckCircle2 } from "lucide-react";
import type { ContentItem, ContentSection } from "@/lib/content/services";
import RichText, { inline } from "./RichText";

/** A block with a sub-heading (### …), a list or a table goes through RichText; plain paragraphs keep this layout. */
const isBlockMarkup = (block: string) => /^(#{2,3} |- |\d+\.\s|\|)/.test(block.trim());

function Item({ item }: { item: ContentItem }) {
  if (typeof item === "string") return <>{inline(item)}</>;
  // Points edited in Admin → Content without a bold start are plain points.
  if (!item.title.trim()) return <>{inline(item.desc)}</>;
  return (
    <>
      <strong className="font-semibold text-slate-900">{item.title}:</strong> {inline(item.desc)}
    </>
  );
}

/**
 * Headings with paragraphs and/or a list, used on service and category pages. Text supports **bold** and [links](/path);
 * inside the text, "### " starts a sub-heading and lines starting with "|" make a table.
 */
export default function ContentSections({ sections }: { sections: ContentSection[] }) {
  return (
    <div className="space-y-12">
      {sections.map((s, i) => (
        <section key={i}>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">{s.heading}</h2>
          {s.body &&
            s.body.split(/\n{2,}/).map((para, i) =>
              isBlockMarkup(para) ? (
                <RichText key={i} text={para} className="mt-4 text-lg text-slate-600 leading-relaxed" />
              ) : (
                <p key={i} className="mt-4 text-lg text-slate-600 leading-relaxed">
                  {inline(para)}
                </p>
              )
            )}
          {!!s.items?.length && s.ordered && (
            <ol className="mt-5 space-y-3">
              {s.items.map((item, n) => (
                <li key={n} className="flex gap-4 text-slate-700 leading-relaxed">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold text-white">{n + 1}</span>
                  <span className="pt-1">
                    <Item item={item} />
                  </span>
                </li>
              ))}
            </ol>
          )}
          {!!s.items?.length && !s.ordered && (
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {s.items.map((item, n) => (
                <li key={n} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 text-slate-700 leading-relaxed">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-violet-600" aria-hidden />
                  <span>
                    <Item item={item} />
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
