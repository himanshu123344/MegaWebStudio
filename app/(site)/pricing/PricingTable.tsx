"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";

export type PricingGroup = {
  category: string;
  plans: { id: string; tier: string; inr: string; usd: string; desc: string; features: string[]; popular: boolean }[];
};

export default function PricingTable({ groups }: { groups: PricingGroup[] }) {
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [activeCat, setActiveCat] = useState(groups[0].category);
  const active = groups.find((g) => g.category === activeCat) ?? groups[0];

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
        {active.plans.map((plan) => (
          <div
            key={plan.id}
            className={`relative w-full md:w-[calc(33.333%-1rem)] rounded-3xl p-8 flex flex-col ${
              plan.popular ? "bg-night text-white shadow-2xl shadow-violet-900/25 md:-translate-y-3" : "bg-white border border-slate-200 shadow-sm"
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3.5 left-8 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Most Popular
              </span>
            )}
            <h2 className={`font-display text-xl font-bold ${plan.popular ? "text-white" : "text-slate-900"}`}>{plan.tier}</h2>
            <p className={`mt-2 text-sm leading-relaxed ${plan.popular ? "text-slate-300" : "text-slate-600"}`}>{plan.desc}</p>
            <p className={`mt-6 text-xs font-bold uppercase tracking-wider ${plan.popular ? "text-violet-300" : "text-slate-500"}`}>Starting at</p>
            <p className={`mt-1 font-display text-4xl font-extrabold ${plan.popular ? "text-white" : "text-slate-900"}`}>
              {currency === "INR" ? plan.inr : plan.usd}
            </p>
            <ul className={`mt-7 space-y-3.5 flex-1 border-t pt-7 ${plan.popular ? "border-white/10" : "border-slate-100"}`}>
              {plan.features.map((feat) => (
                <li key={feat} className={`flex items-start gap-3 text-sm ${plan.popular ? "text-slate-200" : "text-slate-700"}`}>
                  <Check className={`w-4 h-4 shrink-0 mt-0.5 ${plan.popular ? "text-violet-400" : "text-violet-600"}`} aria-hidden />
                  {feat}
                </li>
              ))}
            </ul>
            <Link
              href={`/contact?service=${encodeURIComponent(plan.tier)}`}
              className={`mt-8 w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition ${
                plan.popular ? "bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 text-white hover:brightness-110" : "bg-slate-900 text-white hover:bg-slate-800"
              }`}
            >
              Get a Quote <ArrowRight className="w-4 h-4" aria-hidden />
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}
