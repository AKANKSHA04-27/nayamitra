"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { faqItems } from "@/lib/dummy-data";
import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";

export function Faq() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white/50 py-20 dark:bg-white/[0.02] lg:py-28">
      <div className="container max-w-2xl">
        <h2 className="text-center font-display text-3xl font-semibold tracking-tight text-ink dark:text-parchment sm:text-4xl">
          {t("తరచుగా అడిగే ప్రశ్నలు", "Frequently asked questions")}
        </h2>

        <div className="mt-10 divide-y divide-ink/8 dark:divide-parchment/10">
          {faqItems.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.question} className="py-2">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left"
                >
                  <span className="font-display text-base font-medium text-ink dark:text-parchment">
                    {t(item.questionTelugu, item.question)}
                  </span>
                  <Plus
                    className={cn(
                      "h-5 w-5 shrink-0 text-marigold-dark transition-transform duration-300",
                      isOpen && "rotate-45"
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm leading-relaxed text-ink-faint dark:text-parchment/60">
                        {t(item.answerTelugu, item.answer)}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
