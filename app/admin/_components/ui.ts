export const inputCls =
  "w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#2563EB] transition-colors";
export const labelCls = "block text-xs font-bold text-slate-300 mb-1.5";
export const cardCls = "rounded-3xl bg-[#111828] border border-white/10";
export const primaryBtn =
  "px-5 py-3 rounded-xl bg-gradient-to-r from-[#3B6EF5] to-[#6D5DF6] text-sm font-bold text-white disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer";
export const ghostBtn =
  "px-3.5 py-2 rounded-xl border border-white/10 text-xs font-bold text-slate-300 hover:text-white hover:bg-white/5 flex items-center gap-1.5 cursor-pointer disabled:opacity-50";
export const iconBtn =
  "p-2.5 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 cursor-pointer disabled:opacity-40";

export class UnauthorizedError extends Error {}

/** JSON fetch helper for the admin API. Throws UnauthorizedError on 401 and Error(message) on other failures. */
export async function api<T>(url: string, init?: RequestInit & { json?: unknown }): Promise<T> {
  const { json, ...rest } = init ?? {};
  const res = await fetch(url, {
    cache: "no-store",
    ...rest,
    ...(json !== undefined
      ? { body: JSON.stringify(json), headers: { "Content-Type": "application/json", ...rest.headers } }
      : {}),
  });
  if (res.status === 401) throw new UnauthorizedError("Session expired");
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error || `Request failed (${res.status})`);
  return data as T;
}

export function fmtDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
}
