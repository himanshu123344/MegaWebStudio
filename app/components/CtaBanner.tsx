import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";

export default function CtaBanner({
  title = "Ready to Grow Your Business Online?",
  desc = "Tell us what you need and we will reply within 24 hours with a clear plan and quote.",
  cta = "Start Your Project",
  href = "/contact",
  whatsapp,
}: {
  title?: string;
  desc?: string;
  cta?: string;
  href?: string;
  whatsapp?: string | null;
}) {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-8 py-12 sm:px-14 sm:py-14 shadow-2xl shadow-slate-900/20">
          <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-blue-600/25 blur-3xl" aria-hidden />
          <div className="absolute -left-20 -bottom-28 w-72 h-72 rounded-full bg-violet-600/20 blur-3xl" aria-hidden />
          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-400">Ready to grow?</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">{title}</h2>
              <p className="mt-4 text-slate-300 leading-relaxed">{desc}</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href={href} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white hover:bg-blue-500 transition">
                {cta} <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
              {whatsapp && (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/10 transition"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px]" /> Chat on WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
