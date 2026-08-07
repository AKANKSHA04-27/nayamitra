"use client";

import { Target, Eye, Languages, ShieldCheck, AlertTriangle } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const sections = [
  {
    icon: Target,
    te: {
      title: "మిషన్",
      body: "కోట్లాది తెలుగు మాట్లాడేవారికి వారి న్యాయ హక్కులను స్పష్టమైన, సరళమైన తెలుగులో అర్థం చేసుకోవడంలో సహాయపడటం — భాషా అడ్డంకి లేకుండా.",
    },
    en: {
      title: "Mission",
      body: "To help millions of Telugu speakers understand their legal rights in clear, simple Telugu — without a language barrier standing in the way.",
    },
  },
  {
    icon: Eye,
    te: {
      title: "విజన్",
      body: "ప్రతి రైతు, గృహిణి, విద్యార్థి మరియు చిన్న వ్యాపారి తమ న్యాయ ప్రశ్నలకు నమ్మకమైన, అర్థమయ్యే మార్గదర్శకత్వం పొందగలిగే భారతదేశం.",
    },
    en: {
      title: "Vision",
      body: "An India where every farmer, homemaker, student, and small business owner can get trustworthy, understandable guidance for their legal questions.",
    },
  },
  {
    icon: Languages,
    te: {
      title: "తెలుగు ఎందుకు మొదట?",
      body: "75 మిలియన్లకు పైగా తెలుగు మాట్లాడేవారు ఉన్నారు, కానీ చాలా న్యాయ సమాచారం ఇంగ్లీష్‌లో లేదా క్లిష్టమైన చట్టపరమైన పరిభాషలో ఉంటుంది. NyayaMitra తెలుగును ద్వితీయ ఆలోచనగా కాకుండా మొదటి భాషగా రూపొందించింది.",
    },
    en: {
      title: "Why Telugu first?",
      body: "There are over 75 million Telugu speakers, yet most legal information exists only in English or dense legal jargon. NyayaMitra was designed with Telugu as the primary language, not an afterthought.",
    },
  },
  {
    icon: ShieldCheck,
    te: {
      title: "బాధ్యతాయుత AI",
      body: "NyayaMitra సాధారణ మార్గదర్శకత్వాన్ని మాత్రమే అందిస్తుంది, పరిమితులను స్పష్టంగా తెలియజేస్తుంది మరియు సున్నితమైన లేదా అత్యవసర పరిస్థితుల్లో లైసెన్స్ పొందిన న్యాయవాదిని లేదా అధికారిక సహాయాన్ని సంప్రదించమని ఎల్లప్పుడూ సిఫార్సు చేస్తుంది.",
    },
    en: {
      title: "Responsible AI",
      body: "NyayaMitra is built to offer general guidance only, to be transparent about its limits, and to consistently recommend consulting a licensed advocate or official help for sensitive or urgent situations.",
    },
  },
];

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="container py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink dark:text-parchment sm:text-4xl">
          {t("మా గురించి", "About NyayaMitra")}
        </h1>
        <p className="mt-3 text-ink-faint dark:text-parchment/60">
          {t(
            "తెలుగులో న్యాయ మార్గదర్శకత్వాన్ని అందరికీ అందుబాటులోకి తీసుకురావడం.",
            "Bringing legal guidance in Telugu within everyone's reach."
          )}
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-5 sm:grid-cols-2">
        {sections.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.en.title} className="card-surface p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-marigold/15 text-marigold-dark">
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-display text-lg font-semibold text-ink dark:text-parchment">
                {t(s.te.title, s.en.title)}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-faint dark:text-parchment/60">
                {t(s.te.body, s.en.body)}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mx-auto mt-8 max-w-3xl rounded-3xl border border-seal/25 bg-seal/5 p-6">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-seal" />
          <div>
            <h2 className="font-display text-lg font-semibold text-ink dark:text-parchment">
              {t("డిస్‌క్లెయిమర్", "Disclaimer")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-faint dark:text-parchment/65">
              {t(
                "NyayaMitra ఒక న్యాయ సలహా వెబ్‌సైట్ కాదు మరియు లైసెన్స్ పొందిన న్యాయవాదికి ప్రత్యామ్నాయం కాదు. ఇది సాధారణ న్యాయ సమాచారం మరియు మార్గదర్శకత్వాన్ని మాత్రమే అందిస్తుంది. చట్టపరమైన నిర్ణయాలు తీసుకునే ముందు దయచేసి అర్హత కలిగిన న్యాయవాదిని లేదా అధికారిక న్యాయ సేవా సంస్థను సంప్రదించండి.",
                "NyayaMitra is not a legal advice website and is not a substitute for a licensed advocate. It provides general legal information and guidance only. Please consult a qualified lawyer or an official legal services authority before making any legal decisions."
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
