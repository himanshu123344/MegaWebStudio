import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "./JsonLd";
import { SITE_URL } from "@/lib/site";

type Crumb = { name: string; href: string };

/** Visible breadcrumb trail + BreadcrumbList structured data. The last item is the current page. */
export default function Breadcrumbs({ items, dark = false, center = false }: { items: Crumb[]; dark?: boolean; center?: boolean }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: `${SITE_URL}${c.href === "/" ? "" : c.href}`,
          })),
        }}
      />
      <nav aria-label="Breadcrumb">
        <ol className={`flex flex-wrap items-center gap-2 text-sm ${center ? "justify-center" : ""} ${dark ? "text-slate-400" : "text-slate-500"}`}>
          {items.map((c, i) => {
            const last = i === items.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-2">
                {last ? (
                  <span className={`font-semibold line-clamp-1 ${dark ? "text-white" : "text-slate-900"}`} aria-current="page">
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link href={c.href} className={dark ? "hover:text-white" : "hover:text-violet-600"}>
                      {c.name}
                    </Link>
                    <ChevronRight className={`w-3.5 h-3.5 ${dark ? "text-slate-600" : "text-slate-400"}`} aria-hidden />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
