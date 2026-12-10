const STYLES: Record<string, string> = {
  NEW: "bg-[#3B6EF5]/15 text-[#7C9BFF]",
  CONTACTED: "bg-amber-500/10 text-amber-400",
  QUALIFIED: "bg-violet-500/10 text-violet-300",
  WON: "bg-emerald-500/10 text-emerald-400",
  LOST: "bg-slate-500/15 text-slate-400",
  DRAFT: "bg-slate-500/15 text-slate-300",
  SENT: "bg-[#3B6EF5]/15 text-[#7C9BFF]",
  ACCEPTED: "bg-emerald-500/10 text-emerald-400",
  DECLINED: "bg-red-500/10 text-red-300",
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${STYLES[status] ?? STYLES.LOST}`}>
      {status.charAt(0) + status.slice(1).toLowerCase()}
    </span>
  );
}
