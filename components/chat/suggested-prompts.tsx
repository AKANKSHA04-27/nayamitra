"use client";

import { Sparkles } from "lucide-react";
import { suggestedPrompts } from "@/lib/dummy-data";
import { useLanguage } from "@/components/language-provider";

export function SuggestedPrompts({ onPick }: { onPick: (text: string) => void }) {
  const { t } = useLanguage();
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {suggestedPrompts.map((p) => (
        <button
          key={p.en}
          onClick={() => onPick(t(p.te, p.en))}
          className="card-surface flex items-start gap-3 p-4 text-left transition-transform hover:-translate-y-0.5"
        >
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-marigold-dark" />
          <span className="telugu text-sm text-ink-soft dark:text-parchment/80">{t(p.te, p.en)}</span>
        </button>
      ))}
    </div>
  );
}
