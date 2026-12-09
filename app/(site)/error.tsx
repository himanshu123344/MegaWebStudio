"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-24 bg-slate-50">
      <div className="text-center max-w-lg">
        <h1 className="font-display text-3xl font-extrabold text-slate-900">Something went wrong</h1>
        <p className="mt-3 text-slate-600">We couldn&apos;t load this page. Please try again in a moment.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <button type="button" onClick={reset} className="px-5 py-3 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800">
            Try again
          </button>
          <Link href="/" className="px-5 py-3 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
