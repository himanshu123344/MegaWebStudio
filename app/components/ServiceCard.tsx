import Link from "next/link";
import ContactLink from "@/app/components/ContactLink";
import { ArrowRight } from "lucide-react";
import CardImage from "./CardImage";
import { CategoryIcon } from "./icons";

export type ServiceCardData = {
  id: string;
  slug: string;
  title: string;
  heroDesc: string;
  image: string | null;
  tag: string;
  categorySlug: string;
  categoryIcon: string;
};

export default function ServiceCard({ s }: { s: ServiceCardData }) {
  const href = `/services/${s.categorySlug}/${s.slug}`;
  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm transition hover:shadow-xl hover:shadow-slate-200/80 hover:-translate-y-0.5">
      <div className="relative aspect-[2/1] bg-slate-100 overflow-hidden">
        {s.image ? (
          <CardImage src={s.image} alt={`${s.title} services`} className="transition duration-500 group-hover:scale-105" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-violet-50 to-indigo-100">
            <CategoryIcon name={s.categoryIcon} className="w-10 h-10" />
          </div>
        )}
      </div>
      <div className="flex-1 p-6">
        <p className="text-[11px] font-bold uppercase tracking-wider text-violet-600">{s.tag}</p>
        <h3 className="mt-2.5 text-lg font-bold text-slate-900 leading-snug">
          <Link href={href} className="hover:text-violet-600 transition">
            {s.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-4">{s.heroDesc}</p>
      </div>
      <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/60 px-6 py-4 text-sm">
        <Link href={href} className="inline-flex items-center gap-1 font-semibold text-violet-600 hover:text-violet-700" aria-label={`View ${s.title}`}>
          View Service <ArrowRight className="w-3.5 h-3.5" aria-hidden />
        </Link>
        <ContactLink service={s.title} className="font-medium text-slate-500 hover:text-slate-900">
          Get Quote
        </ContactLink>
      </div>
    </article>
  );
}
