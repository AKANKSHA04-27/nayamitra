"use client";

import { Plus, MessageSquare, Search } from "lucide-react";
import { conversations, legalCategories } from "@/lib/dummy-data";
import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";

export function ChatSidebar({
  activeId,
  onSelect,
  onNew,
  className,
}: {
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  className?: string;
}) {
  const { t } = useLanguage();

  return (
    <aside className={cn("flex h-full flex-col border-r border-ink/8 dark:border-parchment/10", className)}>
      <div className="p-4">
        <button
          onClick={onNew}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-ink px-4 py-3 text-sm font-semibold text-parchment transition-transform hover:-translate-y-0.5 dark:bg-marigold dark:text-night"
        >
          <Plus className="h-4 w-4" />
          {t("కొత్త సంభాషణ", "New conversation")}
        </button>

        <div className="relative mt-3">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint dark:text-parchment/40" />
          <input
            placeholder={t("వెతకండి", "Search")}
            className="h-10 w-full rounded-xl border border-ink/10 bg-white/60 pl-9 pr-3 text-sm text-ink placeholder:text-ink-faint/70 focus-visible:border-marigold dark:border-parchment/15 dark:bg-night-card/60 dark:text-parchment"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 pb-4">
        <p className="px-2 pb-2 pt-2 text-xs font-semibold uppercase tracking-wide text-ink-faint/70 dark:text-parchment/40">
          {t("ఇటీవలివి", "Recent")}
        </p>
        <div className="space-y-1">
          {conversations.map((c) => {
            const category = legalCategories.find((cat) => cat.id === c.category);
            const active = c.id === activeId;
            return (
              <button
                key={c.id}
                onClick={() => onSelect(c.id)}
                className={cn(
                  "flex w-full flex-col gap-1 rounded-xl px-3 py-2.5 text-left transition-colors",
                  active
                    ? "bg-marigold/15 dark:bg-marigold/10"
                    : "hover:bg-ink/5 dark:hover:bg-parchment/5"
                )}
              >
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-3.5 w-3.5 shrink-0 text-ink-faint dark:text-parchment/40" />
                  <span className="truncate text-sm font-medium text-ink dark:text-parchment">
                    {t(c.titleTelugu, c.title)}
                  </span>
                </div>
                <div className="flex items-center justify-between pl-[22px]">
                  <span className="truncate text-xs text-ink-faint dark:text-parchment/45">
                    {category ? t(category.labelTelugu, category.label) : ""}
                  </span>
                  <span className="shrink-0 text-[11px] text-ink-faint/70 dark:text-parchment/35">
                    {c.updatedAt}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
