"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/components/language-provider";

const steps = [
  { te: "మీ సమస్యను మాట్లాడండి లేదా టైప్ చేయండి.", en: "Speak or type your issue." },
  { te: "పత్రాలు అప్‌లోడ్ చేయండి.", en: "Upload documents." },
  { te: "Gemma విశ్లేషిస్తుంది.", en: "Gemma analyzes." },
  { te: "సరళమైన న్యాయ మార్గదర్శకత్వం పొందండి.", en: "Receive simple legal guidance." },
  { te: "నివేదికను డౌన్‌లోడ్ చేయండి.", en: "Download report." },
];

export function HowItWorks() {
  const { t } = useLanguage();
  return (
    <section className="bg-white/50 py-20 dark:bg-white/[0.02] lg:py-28">
      <div className="container">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink dark:text-parchment sm:text-4xl">
            {t("ఇది ఎలా పనిచేస్తుంది", "How it works")}
          </h2>
          <p className="mt-3 text-ink-faint dark:text-parchment/60">
            {t(
              "ఐదు దశల్లో, స్పష్టత నుండి చర్య వరకు.",
              "Five steps, from confusion to a clear next action."
            )}
          </p>
        </div>

        <div className="relative mx-auto mt-16 max-w-2xl">
          <div
            className="absolute left-6 top-2 bottom-2 w-px bg-ink/10 dark:bg-parchment/15 sm:left-7"
            aria-hidden
          />
          <ol className="space-y-10">
            {steps.map((step, i) => (
              <motion.li
                key={step.en}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative flex items-start gap-5 pl-0 sm:gap-6"
              >
                <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-marigold bg-parchment font-display text-lg font-semibold text-ink dark:bg-night dark:text-parchment sm:h-14 sm:w-14">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-lg font-medium text-ink dark:text-parchment sm:mt-4">
                  {t(step.te, step.en)}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
