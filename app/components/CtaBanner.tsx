import { ArrowRight } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import ContactLink from "./ContactLink";

export default function CtaBanner({
  title = "Have a Project in Mind?",
  desc = "Send us a short note about your goals. Within 24 hours you get a practical plan and a fixed price.",
  cta = "Plan My Project",
  href = "/contact",
  service,
  whatsapp,
}: {
  title?: string;
  desc?: string;
  cta?: string;
  href?: string;
  service?: string; // pre-selected on the contact form
  whatsapp?: string | null;
}) {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-night px-8 py-12 sm:px-14 sm:py-14 shadow-2xl shadow-violet-900/20">
          <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-fuchsia-500/20 blur-3xl" aria-hidden />
          <div className="absolute -left-20 -bottom-28 w-72 h-72 rounded-full bg-violet-600/20 blur-3xl" aria-hidden />
          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-300">Let&apos;s talk</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">{title}</h2>
              <p className="mt-4 text-slate-300 leading-relaxed">{desc}</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <ContactLink href={href} service={service} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-fuchsia-900/30 hover:brightness-110 transition">
                {cta} <ArrowRight className="w-4 h-4" aria-hidden />
              </ContactLink>
              {whatsapp && (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/10 transition"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px]" /> Message on WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
