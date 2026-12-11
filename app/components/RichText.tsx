import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/**
 * Renders the small text format used by blog posts and case studies (editable in the admin panel).
 *
 * Blocks are separated by a blank line:
 *   ## Heading / ### Sub-heading
 *   - bullet list (every line starts with "- ")
 *   1. numbered list (every line starts with "1. ", "2. " …)
 *   | table | rows |   (first row is the header; a |---| row is ignored)
 *   anything else is a paragraph
 * Inline: **bold** and [link text](/path or https://…).
 */

const INLINE = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;

export function inline(text: string): ReactNode {
  return text.split(INLINE).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={i} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const [, label, href] = link;
      const cls = "font-semibold text-violet-600 underline decoration-violet-200 underline-offset-4 hover:decoration-violet-600";
      if (href.startsWith("/")) return <Link key={i} href={href} className={cls}>{label}</Link>;
      if (/^https?:\/\//i.test(href))
        return <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={cls}>{label}</a>;
      return label;
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

const cells = (row: string) =>
  row
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.trim());

export default function RichText({ text, className = "" }: { text: string; className?: string }) {
  const blocks = text
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className={`space-y-5 ${className}`}>
      {blocks.map((block, i) => {
        const lines = block.split("\n").map((l) => l.trim());

        if (lines.length === 1 && block.startsWith("### ")) {
          return <h3 key={i} className="pt-2 font-display text-xl font-bold text-slate-900">{inline(block.slice(4))}</h3>;
        }
        if (lines.length === 1 && block.startsWith("## ")) {
          return <h2 key={i} className="pt-4 font-display text-2xl sm:text-3xl font-bold text-slate-900">{inline(block.slice(3))}</h2>;
        }
        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={i} className="space-y-2.5 pl-1">
              {lines.map((l, j) => (
                <li key={j} className="flex gap-3">
                  <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-600" aria-hidden />
                  <span>{inline(l.slice(2))}</span>
                </li>
              ))}
            </ul>
          );
        }
        if (lines.every((l) => /^\d+\.\s/.test(l))) {
          return (
            <ol key={i} className="space-y-3">
              {lines.map((l, j) => (
                <li key={j} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold text-white">
                    {l.match(/^(\d+)\./)?.[1] ?? j + 1}
                  </span>
                  <span>{inline(l.replace(/^\d+\.\s/, ""))}</span>
                </li>
              ))}
            </ol>
          );
        }
        if (lines.every((l) => l.startsWith("|"))) {
          const rows = lines.filter((l) => !/^\|[\s|:-]+\|$/.test(l)).map(cells);
          const [head, ...body] = rows;
          return (
            <div key={i} className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-lg text-left text-base">
                <thead className="bg-slate-50">
                  <tr>
                    {head.map((c, j) => (
                      <th key={j} scope="col" className="px-4 py-3 font-bold text-slate-900">{inline(c)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {body.map((r, j) => (
                    <tr key={j}>
                      {r.map((c, k) =>
                        k === 0 ? (
                          <th key={k} scope="row" className="px-4 py-3 font-semibold text-slate-900">{inline(c)}</th>
                        ) : (
                          <td key={k} className="px-4 py-3">{inline(c)}</td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return <p key={i} className="whitespace-pre-line">{inline(block)}</p>;
      })}
    </div>
  );
}
