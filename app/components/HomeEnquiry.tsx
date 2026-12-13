"use client";

import Link from "next/link";
import { ArrowRight, CalendarClock, CheckCircle2, Gift, Phone } from "lucide-react";
import ContactForm from "@/app/(site)/contact/ContactForm";
import { offerDatesText, type Offer } from "@/lib/offer";
import { container } from "./ui";
import { useLiveOffer } from "./useLiveOffer";
import WhatsAppIcon from "./WhatsAppIcon";

/** Home page enquiry form. While an offer is running, the copy beside the form becomes the offer. */
export default function HomeEnquiry({
  offer,
  services,
  phone,
  whatsapp,
}: {
  offer: Offer;
  services: string[];
  phone: string;
  whatsapp: string | null;
}) {
  const live = useLiveOffer(offer);

  return (
    <section id="enquiry" className="scroll-mt-20 bg-slate-950 text-white py-20 lg:py-24" aria-labelledby="enquiry-title">
      <div className={`${container} grid lg:grid-cols-2 gap-12 lg:gap-16 items-center`}>
        <div>
          {live ? (
            <>
              <p className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-1.5 text-sm font-bold">
                <Gift className="w-4 h-4" aria-hidden /> {live.offer.name}
              </p>
              <h2 id="enquiry-title" className="mt-6 font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-balance">
                {live.offer.title}
              </h2>
              {live.offer.details && <p className="mt-5 text-lg text-slate-300 leading-relaxed max-w-xl whitespace-pre-line">{live.offer.details}</p>}
              <p className="mt-6 flex items-center gap-2 font-bold text-amber-300">
                <CalendarClock className="w-5 h-5" aria-hidden /> {offerDatesText(live.offer, live.today)}
              </p>
            </>
          ) : (
            <>
              <h2 id="enquiry-title" className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-balance">
                Website pricing
              </h2>
              <p className="mt-5 text-lg text-slate-300 leading-relaxed max-w-xl">
                A 5-page Starter website starts from ₹8,000, business websites from about ₹18,000 and online stores from about ₹30,000. The final
                price depends on pages, features and content.
              </p>
              <Link href="/pricing" className="mt-4 inline-flex items-center gap-1.5 font-bold text-violet-300 hover:text-white transition">
                View Pricing <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
              <ul className="mt-7 space-y-3 text-slate-200">
                {["You talk directly to the person who builds it", "Price and timeline agreed before work starts", "No obligation to go ahead"].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-400" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
            </>
          )}
          <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 font-semibold">
            <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="inline-flex items-center gap-2 hover:text-violet-300 transition">
              <Phone className="w-4 h-4 text-violet-400" aria-hidden /> {phone}
            </a>
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-emerald-300 transition">
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" /> Message on WhatsApp
              </a>
            )}
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 sm:p-8 text-slate-900">
          <ContactForm
            services={services}
            compact
            source={live ? `Offer: ${live.offer.name}` : "Home Page"}
            title={live ? "Claim this offer" : undefined}
            submitLabel={live ? "Claim My Offer" : undefined}
          />
        </div>
      </div>
    </section>
  );
}
