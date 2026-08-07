"use client";

import { motion } from "framer-motion";
import {
  Mic,
  MessagesSquare,
  FileSearch,
  ScrollText,
  Landmark,
  ClipboardCheck,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const features = [
  {
    icon: Mic,
    te: { title: "వాయిస్ అసిస్టెంట్", desc: "తెలుగులో సహజంగా మాట్లాడండి." },
    en: { title: "Voice Assistant", desc: "Speak naturally in Telugu." },
    color: "text-seal bg-seal/10",
  },
  {
    icon: MessagesSquare,
    te: { title: "AI న్యాయ చాట్", desc: "ఏదైనా న్యాయ ప్రశ్న అడగండి." },
    en: { title: "AI Legal Chat", desc: "Ask any legal question." },
    color: "text-banyan bg-banyan/10",
  },
  {
    icon: FileSearch,
    te: { title: "పత్రాల విశ్లేషణ", desc: "PDFలు మరియు చిత్రాలు అప్‌లోడ్ చేయండి." },
    en: { title: "Document Analysis", desc: "Upload PDFs and images." },
    color: "text-marigold-dark bg-marigold/15",
  },
  {
    icon: ScrollText,
    te: { title: "న్యాయ హక్కులు", desc: "సరళంగా వివరించబడ్డాయి." },
    en: { title: "Legal Rights", desc: "Explained simply." },
    color: "text-ink bg-ink/8 dark:text-parchment dark:bg-parchment/10",
  },
  {
    icon: Landmark,
    te: { title: "ప్రభుత్వ కార్యాలయ మార్గదర్శకత్వం", desc: "ఎక్కడికి వెళ్లాలో ఖచ్చితంగా తెలుసుకోండి." },
    en: { title: "Government Office Guidance", desc: "Know exactly where to go." },
    color: "text-seal bg-seal/10",
  },
  {
    icon: ClipboardCheck,
    te: { title: "కేసు సంసిద్ధత", desc: "అవసరమైన పత్రాలను తనిఖీ చేయండి." },
    en: { title: "Case Readiness", desc: "Check required documents." },
    color: "text-banyan bg-banyan/10",
  },
];

export function Features() {
  const { t } = useLanguage();
  return (
    <section className="container py-20 lg:py-28">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink dark:text-parchment sm:text-4xl">
          {t("ప్రతి దశలో మీకు తోడుగా", "Support at every step")}
        </h2>
        <p className="mt-3 text-ink-faint dark:text-parchment/60">
          {t(
            "మాట్లాడటం నుండి కేసు సిద్ధం అయ్యే వరకు, ఒకే వేదికలో.",
            "From your first question to being case-ready, all in one place."
          )}
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => {
          const Icon = f.icon;
          const content = t(f.te.title, f.en.title);
          return (
            <motion.div
              key={f.en.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="card-surface p-6 transition-transform hover:-translate-y-1"
            >
              <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${f.color}`}>
                <Icon className="h-5 w-5" strokeWidth={2} />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink dark:text-parchment">
                {content}
              </h3>
              <p className="mt-1.5 text-sm text-ink-faint dark:text-parchment/60">
                {t(f.te.desc, f.en.desc)}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
