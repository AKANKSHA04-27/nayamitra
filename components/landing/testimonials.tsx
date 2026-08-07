"use client";

import { useLanguage } from "@/components/language-provider";
import { testimonials } from "@/lib/dummy-data";
import { Quote } from "lucide-react";

export function Testimonials() {
  const { t } = useLanguage();

  return (
    <section className="bg-parchment py-24 dark:bg-night">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink dark:text-parchment sm:text-4xl">
            {t("ప్రజలు ఏమంటున్నారు?", "What People Are Saying")}
          </h2>
          <p className="mt-4 text-ink-faint dark:text-parchment/70">
            {t(
              "న్యాయమిత్ర సామాన్యులకు చట్టపరమైన మార్గదర్శకత్వాన్ని ఎలా సులభతరం చేసిందో వినండి.",
              "Hear how NyayaMitra has simplified legal guidance for common citizens."
            )}
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="card-surface relative flex flex-col p-8 transition-transform hover:-translate-y-1"
            >
              <Quote className="absolute right-6 top-6 h-8 w-8 text-marigold/20" />
              <blockquote className="flex-1 text-lg italic text-ink-soft dark:text-parchment/80">
                "{t(testimonial.quoteTelugu, testimonial.quote)}"
              </blockquote>
              <div className="mt-8 border-t border-ink/5 pt-6 dark:border-parchment/5">
                <div className="font-semibold text-ink dark:text-parchment">
                  {testimonial.name}
                </div>
                <div className="text-sm text-ink-faint dark:text-parchment/60">
                  {testimonial.role}, {testimonial.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
