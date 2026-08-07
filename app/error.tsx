"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled App Error:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-6 shadow-md">
        <AlertTriangle className="w-8 h-8" />
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100 mb-3">
        ఏదో తప్పు జరిగింది / Something went wrong
      </h2>
      <p className="text-slate-600 dark:text-slate-300 max-w-md mb-8 text-sm md:text-base leading-relaxed">
        {error.message || "అనుకోకుండా లోపం సంభవించింది. దయచేసి మళ్ళీ ప్రయత్నించండి."}
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition-all hover:scale-105 active:scale-95"
        >
          <RefreshCw className="w-4 h-4" />
          మళ్ళీ ప్రయత్నించండి / Try Again
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-all hover:scale-105 active:scale-95"
        >
          <Home className="w-4 h-4" />
          ముఖ్య పుట / Go Home
        </Link>
      </div>
    </div>
  );
}
