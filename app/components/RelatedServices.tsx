import Link from "next/link";
import { ArrowRight, MessageSquare } from "lucide-react";
import type { RelatedLink } from "@/lib/related-links";

/** "Need help with this?" block with contextual service links, shown after articles and case studies. */
export default function RelatedServices({ links, topic }: { links: RelatedLink[]; topic: string }) {
  if (links.length === 0) return null;
  return (
    <aside className="rounded-3xl border border-violet-100 bg-gradient-to-br from-violet-50 to-indigo-50 p-7 sm:p-8">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">Need help with this?</p>
      <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900">Let our team handle {topic} for you</h2>
      <ul className="mt-5 flex flex-wrap gap-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-white px-4 py-2 text-sm font-semibold text-violet-700 hover:border-violet-400 hover:bg-violet-50 transition"
            >
              {/^[a-z][A-Z]/.test(l.label) ? l.label : l.label.charAt(0).toUpperCase() + l.label.slice(1)} <ArrowRight className="w-3.5 h-3.5" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800 transition">
        <MessageSquare className="w-4 h-4" aria-hidden /> Talk to us
      </Link>
    </aside>
  );
}
