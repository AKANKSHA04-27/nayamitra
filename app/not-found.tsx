import Link from "next/link";
import { FileQuestion, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-6 shadow-md">
        <FileQuestion className="w-8 h-8" />
      </div>
      <h1 className="text-4xl font-extrabold text-slate-900 dark:text-slate-100 mb-2">404</h1>
      <h2 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-slate-200 mb-3">
        పేజీ కనుగొనబడలేదు / Page Not Found
      </h2>
      <p className="text-slate-600 dark:text-slate-400 max-w-md mb-8 text-sm md:text-base">
        మీరు వెతుకుతున్న పేజీ లభించలేదు లేదా తొలగించబడింది.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-emerald-600 text-white hover:bg-emerald-700 shadow-md transition-all hover:scale-105 active:scale-95"
      >
        <Home className="w-4 h-4" />
        ముఖ్య పుటకు వెళ్ళండి / Return to Home
      </Link>
    </div>
  );
}
