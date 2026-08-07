"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Mic, X } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

type VoiceState = "idle" | "listening" | "speaking";

export function VoiceWidget({
  state,
  onClose,
}: {
  state: VoiceState;
  onClose: () => void;
}) {
  const { t } = useLanguage();
  const bars = Array.from({ length: 24 });

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-6"
      >
        <div className="glass flex w-full max-w-md flex-col items-center rounded-3xl px-6 py-8 shadow-soft-lg">
          <button
            onClick={onClose}
            aria-label="Close voice assistant"
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-ink-faint hover:bg-ink/5 dark:text-parchment/50 dark:hover:bg-parchment/10"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="relative flex h-24 w-24 items-center justify-center">
            <span
              className={`absolute inset-0 rounded-full bg-marigold/30 ${
                state !== "idle" ? "animate-ping" : ""
              }`}
            />
            <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-marigold text-ink shadow-seal">
              <Mic className="h-8 w-8" />
            </span>
          </div>

          <div className="mt-6 flex h-10 items-end gap-1" aria-hidden>
            {bars.map((_, i) => (
              <span
                key={i}
                className="w-1 rounded-full bg-marigold-dark dark:bg-marigold"
                style={{
                  height: state === "idle" ? "6px" : `${10 + ((i * 37) % 30)}px`,
                  animation: state !== "idle" ? "wave-bar 0.9s ease-in-out infinite" : "none",
                  animationDelay: `${i * 0.045}s`,
                }}
              />
            ))}
          </div>

          <p className="mt-5 telugu text-center text-sm font-medium text-ink dark:text-parchment">
            {state === "listening" && t("వింటున్నాను… మాట్లాడండి", "Listening… speak now")}
            {state === "speaking" && t("సమాధానం చెబుతున్నాను…", "Speaking the answer…")}
            {state === "idle" && t("మైక్‌ని నొక్కి మాట్లాడండి", "Tap the mic and start speaking")}
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
