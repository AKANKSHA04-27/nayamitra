"use client";

import * as React from "react";
import { LayoutDashboard, Scale, CheckCircle2, Circle, Clock, ArrowRight, Upload, MessageSquare, AlertCircle } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { buttonVariants } from "@/components/ui/button";
import { caseFiles } from "@/lib/dummy-data";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const { t } = useLanguage();
  const [selectedCaseId, setSelectedCaseId] = React.useState<string>(caseFiles[0]?.id ?? "");

  const activeCase = caseFiles.find((c) => c.id === selectedCaseId) ?? caseFiles[0];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-parchment py-10 dark:bg-night">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="seal-mark h-10 w-10 text-sm">
                <LayoutDashboard className="h-5 w-5" />
              </span>
              <h1 className="font-display text-2xl font-bold tracking-tight text-ink dark:text-parchment sm:text-3xl">
                {t("నా కేసుల డ్యాష్‌బోర్డ్", "Legal Cases Dashboard")}
              </h1>
            </div>
            <p className="mt-1 text-sm text-ink-faint dark:text-parchment/60">
              {t("మీ క్రియాశీల కేసుల పురోగతి, సాక్ష్యాధారాల సిద్ధత మరియు తదుపరి చర్యలను పర్యవేక్షించండి.", "Track active dispute timelines, evidence readiness scores, and legal next steps.")}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/upload" className={cn(buttonVariants({ size: "sm", variant: "outline" }), "gap-1.5")}>
              <Upload className="h-4 w-4" />
              {t("పత్రం అప్‌లోడ్", "Upload Evidence")}
            </Link>
            <Link href="/ai-assistant" className={cn(buttonVariants({ size: "sm" }), "gap-1.5")}>
              <MessageSquare className="h-4 w-4" />
              {t("AI సహాయం", "Ask AI")}
            </Link>
          </div>
        </div>

        {/* Case Selection Tabs */}
        <div className="mt-8 flex gap-3 overflow-x-auto border-b border-ink/8 pb-3 dark:border-parchment/10">
          {caseFiles.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedCaseId(item.id)}
              className={cn(
                "whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                activeCase.id === item.id
                  ? "bg-ink text-parchment dark:bg-marigold dark:text-night"
                  : "bg-white/50 text-ink-faint hover:bg-ink/5 dark:bg-night-card/50 dark:text-parchment/60 dark:hover:bg-parchment/10"
              )}
            >
              {t(item.titleTelugu, item.title)}
            </button>
          ))}
        </div>

        {/* Case Main Grid */}
        {activeCase && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Main Column */}
            <div className="space-y-8 lg:col-span-8">
              {/* Readiness Score + Next Action Banner */}
              <div className="card-surface p-6">
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-ink-faint dark:text-parchment/50">
                      {t("కేసు సిద్ధత స్కోరు (Legal Readiness)", "Legal Readiness Score")}
                    </span>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="font-display text-4xl font-bold text-marigold-dark dark:text-marigold">
                        {activeCase.readinessScore}%
                      </span>
                      <span className="text-xs text-ink-faint dark:text-parchment/60">
                        {activeCase.readinessScore > 60
                          ? t("మంచి సిద్ధత", "Good Preparedness")
                          : t("సాక్ష్యాధారాలు అవసరం", "Action Needed")}
                      </span>
                    </div>
                  </div>

                  <div className="h-2 w-full max-w-xs overflow-hidden rounded-full bg-ink/10 dark:bg-parchment/15">
                    <div
                      className="h-full bg-marigold transition-all duration-500"
                      style={{ width: `${activeCase.readinessScore}%` }}
                    />
                  </div>
                </div>

                {/* Recommended Next Action Banner */}
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-marigold/30 bg-marigold/10 p-4">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-marigold-dark dark:text-marigold" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-marigold-dark dark:text-marigold">
                      {t("సిఫార్సు చేసిన తదుపరి చర్య (Recommended Next Action)", "Recommended Next Action")}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-ink dark:text-parchment">
                      {activeCase.nextAction}
                    </p>
                  </div>
                </div>
              </div>

              {/* Rights Section */}
              <div className="card-surface p-6">
                <h3 className="font-display text-lg font-semibold text-ink dark:text-parchment">
                  {t("మీ చట్టపరమైన హక్కులు (Legal Rights)", "Your Legal Rights")}
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {activeCase.rights.map((right, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 rounded-xl border border-ink/6 bg-white/50 p-3.5 text-sm dark:border-parchment/10 dark:bg-night/40">
                      <Scale className="mt-0.5 h-4 w-4 shrink-0 text-banyan dark:text-banyan-light" />
                      <span className="text-ink-soft dark:text-parchment/80">{right}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline Section */}
              <div className="card-surface p-6">
                <h3 className="font-display text-lg font-semibold text-ink dark:text-parchment">
                  {t("కేసు కాలక్రమం (Case Timeline)", "Case Timeline")}
                </h3>
                <div className="mt-6 relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-ink/10 dark:before:bg-parchment/15">
                  {activeCase.timeline.map((step, idx) => (
                    <div key={idx} className="relative flex items-start justify-between">
                      <div className="absolute -left-6 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-parchment dark:bg-night">
                        {step.done ? (
                          <CheckCircle2 className="h-4 w-4 text-banyan" />
                        ) : (
                          <Circle className="h-3.5 w-3.5 text-ink-faint dark:text-parchment/40" />
                        )}
                      </div>
                      <div>
                        <p className={cn("text-sm font-semibold", step.done ? "text-ink dark:text-parchment" : "text-ink-faint dark:text-parchment/50")}>
                          {step.label}
                        </p>
                      </div>
                      <span className="text-xs text-ink-faint dark:text-parchment/50">{step.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Side Column: Evidence Checklist */}
            <div className="space-y-6 lg:col-span-4">
              <div className="card-surface p-6">
                <h3 className="font-display text-lg font-semibold text-ink dark:text-parchment">
                  {t("సాక్ష్యాధారాల పరిశీలన (Evidence Checklist)", "Evidence Checklist")}
                </h3>
                <div className="mt-4 space-y-3">
                  {activeCase.evidence.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between rounded-xl border border-ink/6 bg-white/50 p-3 text-sm dark:border-parchment/10 dark:bg-night/40"
                    >
                      <span className="text-ink-soft dark:text-parchment/80">{item.name}</span>
                      {item.status === "collected" ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-banyan">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {t("సేకరించబడింది", "Collected")}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-marigold-dark dark:text-marigold">
                          <Clock className="h-3.5 w-3.5" />
                          {t("పెండింగ్", "Pending")}
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                <Link
                  href="/upload"
                  className={cn(buttonVariants({ size: "sm", variant: "outline" }), "mt-6 w-full gap-2")}
                >
                  <Upload className="h-4 w-4" />
                  {t("కొత్త సాక్ష్యం అప్‌లోడ్ చేయండి", "Upload New Evidence")}
                </Link>
              </div>

              {/* Quick AI Consultation Banner */}
              <div className="card-surface bg-seal/5 p-6 dark:bg-seal/10">
                <h4 className="font-display font-semibold text-ink dark:text-parchment">
                  {t("ఈ కేసుపై న్యాయమిత్ర AI తో మాట్లాడండి", "Consult AI on this Case")}
                </h4>
                <p className="mt-1.5 text-xs text-ink-faint dark:text-parchment/65">
                  {t("కేసు వివాదాలు, తదుపరి అడుగులు లేదా IPC సెక్షన్ల విశ్లేషణను వెంటనే పొందండి.", "Get instant case strategy analysis, evidence evaluation, and IPC section mapping.")}
                </p>
                <Link
                  href="/ai-assistant"
                  className={cn(buttonVariants({ size: "sm" }), "mt-4 w-full gap-2")}
                >
                  {t("AI చాట్ ప్రారంభించండి", "Start AI Consultation")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
