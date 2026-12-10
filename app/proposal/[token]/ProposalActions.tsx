"use client";

import { useState } from "react";
import { CheckCircle2, Download, Loader2 } from "lucide-react";

export default function ProposalActions({ token, accepted, canAccept }: { token: string; accepted: boolean; canAccept: boolean }) {
  const [state, setState] = useState<"idle" | "confirm" | "busy" | "done">(accepted ? "done" : "idle");
  const [error, setError] = useState("");

  const accept = async () => {
    setState("busy");
    setError("");
    try {
      const res = await fetch("/api/proposal-accept", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setState("done");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
      setState("confirm");
    }
  };

  const printBtn = (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 transition"
    >
      <Download className="w-4 h-4" aria-hidden /> Save as PDF
    </button>
  );

  if (state === "done") {
    return (
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" aria-hidden />
          <div>
            <p className="font-bold text-emerald-900">Proposal accepted. Thank you!</p>
            <p className="text-sm text-emerald-800 mt-1">We will contact you within one working day with the advance invoice and kick-off details.</p>
          </div>
        </div>
        {printBtn}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
      {state === "idle" ? (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-bold text-slate-900">Ready to go ahead?</p>
            <p className="text-sm text-slate-600 mt-1">Accept online and we will send the advance invoice and kick-off details.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {printBtn}
            {canAccept && (
              <button
                type="button"
                onClick={() => setState("confirm")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/25 hover:-translate-y-0.5 transition"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden /> Accept proposal
              </button>
            )}
          </div>
        </div>
      ) : (
        <div>
          <p className="font-bold text-slate-900">Confirm acceptance</p>
          <p className="text-sm text-slate-600 mt-1">
            By accepting, you agree to the scope, price and terms in this proposal. The 50% advance is due before work starts.
          </p>
          {error && (
            <p role="alert" className="mt-3 text-sm font-semibold text-red-600">
              {error}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={state === "busy"}
              onClick={accept}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-60 transition"
            >
              {state === "busy" ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden /> : <CheckCircle2 className="w-4 h-4" aria-hidden />}
              Yes, I accept
            </button>
            <button
              type="button"
              disabled={state === "busy"}
              onClick={() => setState("idle")}
              className="rounded-full px-5 py-3 text-sm font-semibold text-slate-600 hover:text-slate-900"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
