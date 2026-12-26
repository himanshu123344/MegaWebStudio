"use client";

import { useState } from "react";
import ContactLink from "@/app/components/ContactLink";
import { Check, X, ArrowRight } from "lucide-react";
import { useLiveOffer } from "@/app/components/useLiveOffer";
import { offerDatesText, type Offer } from "@/lib/offer";
import { discounted, hasAmount, isMonthly, planFeatures } from "@/lib/pricing";

export type PricingGroup = {
  category: string;
  plans: { id: string; tier: string; inr: string; usd: string; desc: string; features: string[]; popular: boolean }[];
};

export default function PricingTable({ groups, offer }: { groups: PricingGroup[]; offer: Offer }) {
  const live = useLiveOffer(offer);
  const percent = live?.offer.discountPercent ?? 0;
  // The banner can start before the offer itself: until then, show the normal price and announce the lower one.
  const started = !!live && (live.offer.validFrom || live.offer.startDate) <= live.today;
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [activeCat, setActiveCat] = useState(groups[0].category);
  const active = groups.find((g) => g.category === activeCat) ?? groups[0];
  // Four plans: 1 column on phones, 2 x 2 on tablets, one row on desktop. Up to three plans: one row from tablet up.
  const four = active.plans.length >= 4;
  const width = four ? "md:w-[calc(50%-0.75rem)] xl:w-[calc(25%-1.125rem)] p-8 xl:p-6" : "md:w-[calc(33.333%-1rem)] p-8";
  const lift = four ? "xl:-translate-y-3" : "md:-translate-y-3";

  return (
    <>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-12">
        <div className="flex gap-2.5 overflow-x-auto pb-1" role="group" aria-label="Service category">
          {groups.map((g) => (
            <button
              key={g.category}
              type="button"
              onClick={() => setActiveCat(g.category)}
              aria-pressed={activeCat === g.category}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold border whitespace-nowrap transition ${
                activeCat === g.category ? "bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 text-white border-transparent shadow-md shadow-violet-600/25" : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
              }`}
            >
              {g.category}
            </button>
          ))}
        </div>
        <div className="inline-flex self-start items-center rounded-xl border border-slate-200 bg-slate-50 p-1" role="group" aria-label="Currency">
          {(["INR", "USD"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCurrency(c)}
              aria-pressed={currency === c}
              className={`px-5 py-2 rounded-lg text-sm font-bold transition ${currency === c ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"}`}
            >
              {c === "INR" ? "INR (₹)" : "USD ($)"}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        {active.plans.map((plan) => {
          const price = currency === "INR" ? plan.inr : plan.usd;
          const offerPrice = live && percent > 0 && hasAmount(price) ? discounted(price, percent) : null;
          const showOffer = offerPrice !== null && started;
          const monthly = isMonthly(price); // the offer covers the first month only
          return (
          <div
            key={plan.id}
            className={`relative w-full ${width} rounded-3xl flex flex-col ${
              plan.popular ? `bg-night text-white shadow-2xl shadow-violet-900/25 ${lift}` : "bg-white border border-slate-200 shadow-sm"
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3.5 left-8 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Most Popular
              </span>
            )}
            <h2 className={`font-display text-xl font-bold ${plan.popular ? "text-white" : "text-slate-900"}`}>{plan.tier}</h2>
            <p className={`mt-2 text-sm leading-relaxed ${plan.popular ? "text-slate-300" : "text-slate-600"}`}>{plan.desc}</p>
            <p className={`mt-6 text-xs font-bold uppercase tracking-wider ${plan.popular ? "text-violet-300" : "text-slate-500"}`}>{showOffer ? "Starting at just" : hasAmount(price) ? "Starting at" : "Price"}</p>
            <p className={`mt-1 font-display font-extrabold ${hasAmount(price) ? "text-4xl" : "text-2xl leading-10"} ${plan.popular ? "text-white" : "text-slate-900"}`}>
              {showOffer ? offerPrice?.replace("/mo", "") : price}
            </p>
            {live && offerPrice && (
              <p className={`mt-2 text-sm font-semibold ${plan.popular ? "text-emerald-300" : "text-emerald-700"}`}>
                {showOffer && monthly ? (
                  <>
                    <span className="block">for the first month, then {price}</span>
                    {percent}% off · {offerDatesText(live.offer, live.today)}
                  </>
                ) : showOffer ? (
                  <>
                    <span className="sr-only">Regular price </span>
                    <s className={`mr-2 font-medium ${plan.popular ? "text-slate-400" : "text-slate-500"}`}>{price}</s>{" "}
                    {percent}% off · {offerDatesText(live.offer, live.today)}
                  </>
                ) : (
                  <>
                    Just {offerPrice.replace("/mo", "")}
                    {monthly ? " for the first month" : ""} · {offerDatesText(live.offer, live.today)}
                  </>
                )}
              </p>
            )}
            <ul className={`mt-7 space-y-3.5 flex-1 border-t pt-7 ${plan.popular ? "border-white/10" : "border-slate-100"}`}>
              {planFeatures(plan.features).map(({ name, included }) => {
                const Icon = included ? Check : X;
                const text = included ? (plan.popular ? "text-slate-200" : "text-slate-700") : plan.popular ? "text-slate-400" : "text-slate-500";
                const icon = included ? (plan.popular ? "text-violet-400" : "text-violet-600") : plan.popular ? "text-slate-500" : "text-slate-400";
                return (
                  <li key={name} className={`flex items-start gap-3 text-sm ${text}`}>
                    <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${icon}`} aria-hidden />
                    <span>
                      {!included && <span className="sr-only">Not included: </span>}
                      {included ? name : <s>{name}</s>}
                    </span>
                  </li>
                );
              })}
            </ul>
            <ContactLink
              service={plan.tier}
              className={`mt-8 w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition ${
                plan.popular ? "bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 text-white hover:brightness-110" : "bg-slate-900 text-white hover:bg-slate-800"
              }`}
            >
              Get a Quote <ArrowRight className="w-4 h-4" aria-hidden />
            </ContactLink>
          </div>
          );
        })}
      </div>
    </>
  );
}
