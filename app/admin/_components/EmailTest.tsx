"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Loader2, Send, XCircle } from "lucide-react";
import { api, cardCls, ghostBtn, primaryBtn, UnauthorizedError } from "./ui";

type Result = {
  env: Record<string, boolean>;
  host: string;
  port: number;
  to: string | null;
  warnings: string[];
  login: string | null;
  send: string | null;
};

/** The small coloured pill on each enquiry: did the team email go out? */
export function EmailBadge({ status }: { status: string | null }) {
  const map: Record<string, [string, string]> = {
    SENT: ["Email sent", "bg-emerald-500/10 text-emerald-400"],
    FAILED: ["Email failed", "bg-red-500/10 text-red-300"],
    SKIPPED: ["Email not set up", "bg-amber-500/10 text-amber-400"],
    TIMEOUT: ["Email timed out", "bg-amber-500/10 text-amber-400"],
  };
  if (!status || !map[status]) return null;
  const [label, cls] = map[status];
  return <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${cls}`}>{label}</span>;
}

const OPTIONAL = new Set(["SMTP_HOST", "SMTP_PORT", "SMTP_FROM", "REPLY_TO_EMAIL"]);

function Line({ ok, children }: { ok: boolean | null; children: React.ReactNode }) {
  const Icon = ok === null ? AlertTriangle : ok ? CheckCircle2 : XCircle;
  const color = ok === null ? "text-amber-400" : ok ? "text-emerald-400" : "text-red-400";
  return (
    <li className="flex gap-2.5 text-sm text-slate-200">
      <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${color}`} aria-hidden />
      <span>{children}</span>
    </li>
  );
}

/** Checks the live email settings and sends a test email, showing the exact reason when something is wrong. */
export default function EmailTest({ onUnauthorized }: { onUnauthorized: () => void }) {
  const [busy, setBusy] = useState<"check" | "send" | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  const run = async (send: boolean) => {
    setBusy(send ? "send" : "check");
    setError("");
    try {
      setResult(await api<Result>("/api/admin/email-test", { method: "POST", json: { send } }));
    } catch (e) {
      if (e instanceof UnauthorizedError) return onUnauthorized();
      setError(e instanceof Error ? e.message : "The check could not run.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className={`${cardCls} p-5 mb-6`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-white">Email check</h2>
          <p className="text-xs text-slate-400 mt-1">
            Checks the email settings on the live server and can send a test email to your inbox. Use it when enquiries are saved here but no email arrives.
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <button type="button" onClick={() => run(false)} disabled={!!busy} className={ghostBtn}>
            {busy === "check" && <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden />} Check settings
          </button>
          <button type="button" onClick={() => run(true)} disabled={!!busy} className={primaryBtn}>
            {busy === "send" ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden /> : <Send className="w-3.5 h-3.5" aria-hidden />} Send test email
          </button>
        </div>
      </div>

      {error && <p className="mt-4 text-sm text-red-300">{error}</p>}

      {result && (
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div>
            <h3 className="text-xs font-bold text-slate-400 mb-2">Settings on the server (values are never shown)</h3>
            <ul className="space-y-1.5">
              {Object.entries(result.env).map(([k, set]) => (
                <Line key={k} ok={set ? true : OPTIONAL.has(k) ? null : false}>
                  <code className="text-slate-100">{k}</code> {set ? "is set" : OPTIONAL.has(k) ? "not set (optional)" : "is missing"}
                </Line>
              ))}
            </ul>
            <p className="mt-3 text-xs text-slate-500">
              Mail server: {result.host}, port {result.port}. Enquiries go to: {result.to ?? "nobody (NOTIFY_EMAIL is missing)"}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-400 mb-2">Result</h3>
            <ul className="space-y-1.5">
              <Line ok={result.login === "OK"}>Login to the mail server: {result.login === "OK" ? "OK" : result.login}</Line>
              {result.send !== null && (
                <Line ok={result.send === "OK"}>
                  Test email: {result.send === "OK" ? `sent to ${result.to}. Check the Inbox, Spam and Sent folders.` : result.send}
                </Line>
              )}
              {result.warnings.map((w) => (
                <Line key={w} ok={null}>
                  {w}
                </Line>
              ))}
              {result.login === "OK" && !result.warnings.length && result.send === null && <Line ok>No problems found in the settings.</Line>}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
