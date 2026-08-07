"use client";

import Link from "next/link";
import { Scale, Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const columns = [
  {
    title: { te: "ఉత్పత్తి", en: "Product" },
    links: [
      { href: "/ai-assistant", te: "AI సహాయకుడు", en: "AI Assistant" },
      { href: "/upload", te: "పత్రాలు అప్‌లోడ్", en: "Upload Documents" },
      { href: "/dashboard", te: "డాష్‌బోర్డ్", en: "Dashboard" },
    ],
  },
  {
    title: { te: "వనరులు", en: "Resources" },
    links: [
      { href: "/government-services", te: "ప్రభుత్వ సేవలు", en: "Government Services" },
      { href: "/about", te: "బాధ్యతాయుత AI", en: "Responsible AI" },
      { href: "/about", te: "డిస్‌క్లెయిమర్", en: "Disclaimer" },
    ],
  },
];

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-ink/8 bg-parchment dark:border-parchment/10 dark:bg-night">
      <div className="container py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="seal-mark h-9 w-9 text-sm">
                <Scale className="h-4 w-4" strokeWidth={2.25} />
              </span>
              <span className="font-display text-lg font-semibold">NyayaMitra</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-ink-faint dark:text-parchment/60">
              {t(
                "తెలుగులో మీ AI న్యాయ సహచరుడు. ఇది న్యాయ సలహా వెబ్‌సైట్ కాదు — AI న్యాయ మార్గదర్శక వేదిక.",
                "Your AI legal companion in Telugu. This is not a legal advice website — it is an AI legal guidance platform."
              )}
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title.en}>
              <h4 className="font-display text-sm font-semibold text-ink dark:text-parchment">
                {t(col.title.te, col.title.en)}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link, i) => (
                  <li key={link.en + i}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-faint transition-colors hover:text-ink dark:text-parchment/60 dark:hover:text-parchment"
                    >
                      {t(link.te, link.en)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-display text-sm font-semibold text-ink dark:text-parchment">
              {t("సంప్రదించండి", "Contact")}
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-ink-faint dark:text-parchment/60">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" /> help@nyayamitra.in
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" /> 1800-NYAYA-00
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> Hyderabad, Telangana
              </li>
            </ul>
          </div>
        </div>

        <div className="stitch-divider my-10" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-ink-faint dark:text-parchment/50 sm:flex-row">
          <p>© 2026 NyayaMitra. {t("అన్ని హక్కులు ప్రత్యేకించబడ్డాయి.", "All rights reserved.")}</p>
          <p className="max-w-xl text-center sm:text-right">
            {t(
              "NyayaMitra న్యాయ సలహా ఇవ్వదు; ఇది సాధారణ న్యాయ సమాచారం మరియు మార్గదర్శకత్వం మాత్రమే అందిస్తుంది.",
              "NyayaMitra does not provide legal advice; it offers general legal information and guidance only."
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
