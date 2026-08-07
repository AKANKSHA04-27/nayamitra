"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mic, PlayCircle } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { buttonVariants } from "@/components/ui/button";
import { HeroIllustration } from "@/components/landing/hero-illustration";
import { cn } from "@/lib/utils";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden">
      <div className="container grid grid-cols-1 items-center gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-1.5 text-xs font-semibold text-ink-soft dark:border-parchment/15 dark:bg-night-card/70 dark:text-parchment/70">
            <span className="h-1.5 w-1.5 rounded-full bg-banyan" />
            {t("Gemma ద్వారా శక్తివంతం", "Powered by Gemma")}
          </span>

          <h1 className="mt-6 max-w-xl text-balance font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink dark:text-parchment sm:text-5xl lg:text-[3.4rem]">
            {t(
              "మీ న్యాయ హక్కులను సులభమైన తెలుగులో అర్థం చేసుకోండి.",
              "Understand your legal rights in simple Telugu."
            )}
          </h1>

          <p className="mt-6 max-w-lg text-balance text-lg text-ink-faint dark:text-parchment/65">
            {t(
              "సహజంగా మాట్లాడండి, పత్రాలు అప్‌లోడ్ చేయండి, మరియు AI ద్వారా స్పష్టమైన న్యాయ మార్గదర్శకత్వం పొందండి.",
              "Speak naturally, upload documents, and receive clear legal guidance powered by AI."
            )}
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
            <Link href="/ai-assistant" className={cn(buttonVariants({ size: "lg" }), "justify-center")}>
              {t("ఉచితంగా ప్రారంభించండి", "Start Free")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/ai-assistant?mode=voice"
              className={cn(buttonVariants({ size: "lg", variant: "outline" }), "justify-center")}
            >
              <Mic className="h-4 w-4" />
              {t("వాయిస్ అసిస్టెంట్ ప్రయత్నించండి", "Try Voice Assistant")}
            </Link>
          </div>

          <button className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-soft transition-colors hover:text-ink dark:text-parchment/70 dark:hover:text-parchment">
            <PlayCircle className="h-5 w-5" />
            {t("డెమో వీడియో చూడండి", "Watch demo video")}
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <HeroIllustration />
        </motion.div>
      </div>
    </section>
  );
}
