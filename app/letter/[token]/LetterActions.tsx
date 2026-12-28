"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Clock, Download, Loader2, XCircle } from "lucide-react";

type Props = {
  token: string;
  joining: boolean;
  status: string;
  open: boolean;
  expired: boolean;
  deadline: string;
  respondedOn: string;
  contactEmail: string;
};

const btn = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition cursor-pointer disabled:opacity-60";

export default function LetterActions({ token, joining, status, open, expired, deadline, respondedOn, contactEmail }: Props) {
  const router = useRouter();
  const [mode, setMode] = useState<"idle" | "accept" | "decline">("idle");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const printBtn = (
    <button type="button" onClick={() => window.print()} className={`${btn} border border-slate-300 bg-white text-slate-800 hover:bg-slate-50`}>
      <Download className="w-4 h-4" aria-hidden /> Save as PDF
    </button>
  );

  const respond = async (action: "accept" | "decline") => {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/letter-respond", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, action, note }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  const banner = (tone: "green" | "slate" | "amber", Icon: typeof CheckCircle2, title: string, text: string) => (
    <div
      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border p-5 ${
        tone === "green" ? "border-emerald-200 bg-emerald-50" : tone === "amber" ? "border-amber-200 bg-amber-50" : "border-slate-200 bg-white"
      }`}
    >
      <div className="flex items-start gap-3">
        <Icon className={`w-6 h-6 shrink-0 ${tone === "green" ? "text-emerald-600" : tone === "amber" ? "text-amber-600" : "text-slate-500"}`} aria-hidden />
        <div>
          <p className="font-bold text-slate-900">{title}</p>
          <p className="text-sm text-slate-600 mt-1">{text}</p>
        </div>
      </div>
      {printBtn}
    </div>
  );

  if (status === "ACCEPTED")
    return banner("green", CheckCircle2, joining ? "Joining confirmed. Thank you!" : "Offer accepted. Welcome to the team!", `You responded on ${respondedOn}. We will be in touch with the next steps.`);
  if (status === "DECLINED") return banner("slate", XCircle, "You declined this offer.", `You responded on ${respondedOn}. Thank you for letting us know.`);
  if (expired || !open)
    return banner("amber", Clock, "The last date to respond has passed.", `This letter can no longer be ${joining ? "confirmed" : "accepted"} online. Please write to ${contactEmail}.`);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      {mode === "idle" ? (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="font-bold text-slate-900">{joining ? "Please confirm your joining" : "Your response"}</p>
            <p className="text-sm text-slate-600 mt-1">
              {deadline ? `Please respond by ${deadline}.` : "Please respond at the earliest."} You can save the letter as a PDF first.
            </p>
          </div>
          <div className="flex flex-wrap md:flex-nowrap gap-2 shrink-0">
            {printBtn}
            {!joining && (
              <button type="button" onClick={() => setMode("decline")} className={`${btn} border border-slate-300 bg-white text-slate-700 hover:bg-slate-50`}>
                Decline
              </button>
            )}
            <button type="button" onClick={() => setMode("accept")} className={`${btn} bg-emerald-600 text-white hover:bg-emerald-700`}>
              <CheckCircle2 className="w-4 h-4" aria-hidden /> {joining ? "Confirm joining" : "Accept offer"}
            </button>
          </div>
        </div>
      ) : (
        <div>
          <p className="font-bold text-slate-900">
            {mode === "accept" ? (joining ? "Confirm that you will join on the date in this letter?" : "Accept this offer?") : "Decline this offer?"}
          </p>
          <p className="text-sm text-slate-600 mt-1">You can respond only once.</p>
          <label htmlFor="note" className="block mt-4 text-sm font-semibold text-slate-700">
            {mode === "decline" ? "Reason (optional)" : "Message for us (optional)"}
          </label>
          <textarea
            id="note"
            rows={3}
            maxLength={1000}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
          />
          {error && <p className="mt-3 text-sm font-semibold text-red-600" role="alert">{error}</p>}
          <div className="mt-4 flex flex-wrap gap-2 justify-end">
            <button type="button" disabled={busy} onClick={() => setMode("idle")} className={`${btn} border border-slate-300 bg-white text-slate-700 hover:bg-slate-50`}>
              Back
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => respond(mode)}
              className={`${btn} ${mode === "accept" ? "bg-emerald-600 hover:bg-emerald-700" : "bg-slate-800 hover:bg-slate-900"} text-white`}
            >
              {busy && <Loader2 className="w-4 h-4 animate-spin" aria-hidden />}
              {mode === "accept" ? (joining ? "Yes, confirm" : "Yes, accept") : "Yes, decline"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
