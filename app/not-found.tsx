import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-24 bg-slate-50">
      <div className="text-center max-w-lg">
        <p className="font-display text-8xl font-extrabold bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">404</p>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-slate-900">Page not found</h1>
        <p className="mt-3 text-slate-600">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <Link href="/" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800">
            <ArrowLeft className="w-4 h-4" aria-hidden /> Back to Home
          </Link>
          <Link href="/services" className="px-5 py-3 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50">
            Our Services
          </Link>
          <Link href="/contact" className="px-5 py-3 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
