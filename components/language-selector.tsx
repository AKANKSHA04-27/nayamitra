"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";

export function LanguageSelector({ className }: { className?: string }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={cn(
        "flex items-center gap-1 rounded-full border border-ink/10 bg-white/70 p-1 dark:border-parchment/15 dark:bg-night-card/70",
        className
      )}
    >
      <Languages className="ml-2 h-4 w-4 text-ink-faint dark:text-parchment/50" aria-hidden />
      {(["te", "en"] as const).map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          aria-pressed={language === lang}
          className={cn(
            "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
            language === lang
              ? "bg-ink text-parchment dark:bg-marigold dark:text-night"
              : "text-ink-faint hover:text-ink dark:text-parchment/50 dark:hover:text-parchment"
          )}
        >
          {lang === "te" ? "తెలుగు" : "English"}
        </button>
      ))}
    </div>
  );
}
