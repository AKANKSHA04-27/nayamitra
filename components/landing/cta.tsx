"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Cta() {
  const { t } = useLanguage();
  return (
    <section className="container pb-24 pt-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl bg-ink px-8 py-16 text-center dark:bg-marigold sm:px-16"
      >
        <div className="stitch-divider absolute inset-x-0 top-0 text-parchment/20 dark:text-ink/20" />
        <h2 className="mx-auto max-w-lg text-balance font-display text-3xl font-semibold text-parchment dark:text-ink sm:text-4xl">
          {t(
            "ఈరోజే మీ న్యాయ ప్రశ్నకు స్పష్టత పొందండి.",
            "Get clarity on your legal question today."
          )}
        </h2>
        <p className="mx-auto mt-4 max-w-md text-parchment/70 dark:text-ink/70">
          {t(
            "ఉచితంగా ప్రారంభించండి — క్రెడిట్ కార్డ్ అవసరం లేదు.",
            "Start free — no credit card required."
          )}
        </p>
        <Link
          href="/ai-assistant"
          className={cn(
            buttonVariants({ variant: "marigold", size: "lg" }),
            "mt-8 inline-flex dark:bg-ink dark:text-parchment"
          )}
        >
          {t("ఉచితంగా ప్రారంభించండి", "Start Free")}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.div>
    </section>
  );
}
