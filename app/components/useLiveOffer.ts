"use client";

import { useSyncExternalStore } from "react";
import { isOfferLive, todayInIndia, type Offer } from "@/lib/offer";

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 60_000);
  return () => clearInterval(id);
}

/**
 * The offer if it is running today, otherwise null. Pages are static, so the date is checked in the
 * browser: the offer starts and stops on its dates without a new deploy.
 */
export function useLiveOffer(offer: Offer): { offer: Offer; today: string } | null {
  const today = useSyncExternalStore(subscribe, () => todayInIndia(), () => "");
  return isOfferLive(offer, today) ? { offer, today } : null;
}
