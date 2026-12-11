import Link from "next/link";

/** Splits "Meta Web Studio" into ["Meta Web ", "Studio"] so the last word can be highlighted. */
function splitName(name: string): [string, string] {
  const m = name.match(/^(.+?)([A-Z][a-z]+)$/);
  return m ? [m[1], m[2]] : [name, ""];
}

export default function Logo({ siteName, dark = false }: { siteName: string; dark?: boolean }) {
  const [first, last] = splitName(siteName);
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${siteName} home`}>
      <span
        className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-md ${
          dark ? "bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 shadow-fuchsia-600/30" : "bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500 shadow-violet-600/25"
        }`}
      >
        <svg viewBox="0 0 32 32" className="w-5 h-5 text-white" fill="none" aria-hidden>
          <path d="M5 23V9L11.5 17L16 11.5L20.5 17L27 9V23" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="16" cy="24" r="2" fill="currentColor" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-xl font-extrabold tracking-tight ${dark ? "text-white" : "text-slate-900"}`}>
          {first}
          <span className="text-gradient">{last}</span>
        </span>
        <span className={`text-[10px] font-semibold uppercase tracking-[0.2em] mt-1 ${dark ? "text-slate-400" : "text-slate-500"}`}>
          Web · Apps · Marketing
        </span>
      </span>
    </Link>
  );
}
