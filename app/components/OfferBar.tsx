"use client";

import { ArrowRight, Gift } from "lucide-react";
import { offerDatesText, type Offer } from "@/lib/offer";
import { useLiveOffer } from "./useLiveOffer";
import { openEnquiry } from "./EnquiryDrawer";

/** Strip above the header on every public page while an offer is running. Opens the side enquiry form. */
export default function OfferBar({ offer }: { offer: Offer }) {
  const live = useLiveOffer(offer);
  if (!live) return null;
  return (
    <button
      type="button"
      onClick={openEnquiry}
      className="group block w-full bg-gradient-to-r from-indigo-700 via-violet-700 to-fuchsia-700 text-white text-sm"
    >
      <span className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-center gap-x-3 text-center">
        <Gift className="hidden sm:block w-4 h-4 shrink-0" aria-hidden />
        <span>
          <strong className="font-bold">{live.offer.name}:</strong> {live.offer.title}
          <span className="hidden md:inline text-white/85"> · {offerDatesText(live.offer, live.today)}</span>
        </span>
        <span className="inline-flex items-center gap-1 font-bold underline underline-offset-4 whitespace-nowrap">
          Claim offer <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </span>
    </button>
  );
}
