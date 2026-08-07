"use client";

import { useLanguage } from "@/components/language-provider";
import { stats } from "@/lib/dummy-data";

export function Stats() {
  const { t } = useLanguage();

  return (
    <section className="border-t border-ink/8 bg-parchment py-16 dark:border-parchment/10 dark:bg-night">
      <div className="container">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-display text-4xl font-bold text-marigold-dark dark:text-marigold">
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-medium text-ink-faint dark:text-parchment/70">
                {t(stat.labelTelugu, stat.label)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
