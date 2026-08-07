"use client";

import * as React from "react";
import { UploadCloud, FileText, CheckCircle2, AlertTriangle, Clock, Eye, Trash2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { buttonVariants } from "@/components/ui/button";
import { uploadedDocuments } from "@/lib/dummy-data";
import { cn } from "@/lib/utils";
import type { UploadedDocument } from "@/types";

export default function UploadPage() {
  const { t } = useLanguage();
  const [docs, setDocs] = React.useState<UploadedDocument[]>(uploadedDocuments);
  const [isDragging, setIsDragging] = React.useState(false);
  const [selectedDoc, setSelectedDoc] = React.useState<UploadedDocument | null>(docs[0] ?? null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    const file = files[0];

    const newDoc: UploadedDocument = {
      id: `doc-${Date.now()}`,
      name: file.name,
      type: file.type.includes("image") ? "image" : "pdf",
      docKind: "sale-deed",
      sizeKb: Math.round(file.size / 1024),
      status: "analyzed",
      extractedFields: {
        "Document Name": file.name,
        "File Size": `${Math.round(file.size / 1024)} KB`,
        "Analysis Status": "Fields Extracted",
        "Document Type": "Legal Document",
      },
      missingFields: ["Encumbrance Certificate", "Verified Stamp Paper Copy"],
      uploadedAt: "Just now",
    };

    setDocs((prev) => [newDoc, ...prev]);
    setSelectedDoc(newDoc);
  }

  function handleDelete(id: string) {
    setDocs((prev) => prev.filter((d) => d.id !== id));
    if (selectedDoc?.id === id) {
      setSelectedDoc(null);
    }
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-parchment py-10 dark:bg-night">
      <div className="container">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="seal-mark mb-4 inline-flex h-14 w-14 text-base">
            <UploadCloud className="h-6 w-6" />
          </span>
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink dark:text-parchment sm:text-4xl">
            {t("పత్రాలు అప్‌లోడ్ & విశ్లేషణ", "Upload & Analyze Documents")}
          </h1>
          <p className="mt-3 text-base text-ink-faint dark:text-parchment/65">
            {t(
              "మీ సేల్ డీడ్, కోర్టు నోటీసు లేదా అద్దె ఒప్పందాలను అప్‌లోడ్ చేయండి. AI స్వయంచాలకంగా వివరాలను విశ్లేషిస్తుంది.",
              "Upload sale deeds, court notices, or rental agreements. Our AI automatically extracts key legal fields and flags missing documents."
            )}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Upload Box + Uploaded List */}
          <div className="space-y-6 lg:col-span-7">
            {/* Drag and Drop Zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleFiles(e.dataTransfer.files);
              }}
              onClick={() => fileInputRef.current?.click()}
              className={cn(
                "card-surface flex cursor-pointer flex-col items-center justify-center p-10 text-center transition-all",
                isDragging ? "border-marigold bg-marigold/10" : "hover:border-ink/20 dark:hover:border-parchment/25"
              )}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,image/*"
                className="hidden"
                onChange={(e) => handleFiles(e.target.files)}
              />
              <div className="seal-mark h-14 w-14">
                <UploadCloud className="h-7 w-7 text-parchment" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink dark:text-parchment">
                {t("పత్రాన్ని ఇక్కడ పడవేయండి లేదా క్లిక్ చేయండి", "Drag & Drop your document here, or browse")}
              </h3>
              <p className="mt-1.5 text-xs text-ink-faint dark:text-parchment/55">
                {t("PDF, JPG, PNG ఫైళ్లకు మద్దతు ఉంది (గరిష్టంగా 15MB)", "Supports PDF, JPG, PNG files (Max 15MB)")}
              </p>
            </div>

            {/* Previously Uploaded Documents */}
            <div className="card-surface p-6">
              <h2 className="font-display text-lg font-semibold text-ink dark:text-parchment">
                {t("అప్‌లోడ్ చేసిన పత్రాలు", "Uploaded Documents")}
              </h2>
              <div className="mt-4 divide-y divide-ink/6 dark:divide-parchment/10">
                {docs.map((doc) => (
                  <div
                    key={doc.id}
                    onClick={() => setSelectedDoc(doc)}
                    className={cn(
                      "flex cursor-pointer items-center justify-between py-3.5 transition-colors hover:bg-ink/5 dark:hover:bg-parchment/5 rounded-xl px-3",
                      selectedDoc?.id === doc.id ? "bg-ink/5 dark:bg-parchment/10" : ""
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ink/5 dark:bg-parchment/10 text-ink dark:text-parchment">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-ink dark:text-parchment">{doc.name}</p>
                        <p className="text-xs text-ink-faint dark:text-parchment/55">
                          {doc.sizeKb} KB • {doc.uploadedAt}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {doc.status === "analyzed" ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-banyan/15 px-2.5 py-0.5 text-xs font-semibold text-banyan-dark dark:text-banyan">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {t("విశ్లేషించబడింది", "Analyzed")}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-marigold/15 px-2.5 py-0.5 text-xs font-semibold text-marigold-dark dark:text-marigold">
                          <Clock className="h-3.5 w-3.5" />
                          {t("ప్రొసెసింగ్...", "Processing...")}
                        </span>
                      )}

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(doc.id);
                        }}
                        aria-label="Delete document"
                        className="text-ink-faint hover:text-seal dark:text-parchment/40 dark:hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: AI Extraction Details */}
          <div className="lg:col-span-5">
            {selectedDoc ? (
              <div className="card-surface sticky top-24 p-6">
                <div className="flex items-center justify-between border-b border-ink/8 pb-4 dark:border-parchment/10">
                  <div className="flex items-center gap-2">
                    <Eye className="h-5 w-5 text-marigold-dark dark:text-marigold" />
                    <h3 className="font-display text-lg font-semibold text-ink dark:text-parchment">
                      {t("AI పత్ర విశ్లేషణ", "AI Document Analysis")}
                    </h3>
                  </div>
                  <span className="text-xs text-ink-faint dark:text-parchment/55">{selectedDoc.name}</span>
                </div>

                {/* Extracted Fields */}
                <div className="mt-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-ink-faint dark:text-parchment/50">
                    {t("గుర్తించిన వివరాలు (Extracted Fields)", "Extracted Information")}
                  </h4>
                  {selectedDoc.extractedFields ? (
                    <div className="mt-3 space-y-2.5">
                      {Object.entries(selectedDoc.extractedFields).map(([key, value]) => (
                        <div
                          key={key}
                          className="flex items-center justify-between rounded-lg border border-ink/6 bg-white/50 p-2.5 text-sm dark:border-parchment/10 dark:bg-night/40"
                        >
                          <span className="font-medium text-ink-faint dark:text-parchment/65">{key}</span>
                          <span className="font-semibold text-ink dark:text-parchment">{value}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-3 text-sm text-ink-faint dark:text-parchment/55">
                      {t("పత్ర విశ్లేషణ ప్రక్రియలో ఉంది…", "Analysis in progress…")}
                    </p>
                  )}
                </div>

                {/* Missing Fields Alert */}
                {selectedDoc.missingFields && selectedDoc.missingFields.length > 0 && (
                  <div className="mt-6 rounded-xl border border-seal/20 bg-seal/5 p-4 dark:border-seal/30 dark:bg-seal/10">
                    <div className="flex items-center gap-2 text-seal dark:text-red-400">
                      <AlertTriangle className="h-4 w-4" />
                      <h4 className="text-xs font-bold uppercase tracking-wider">
                        {t("అవసరమైన మిగిలిన పత్రాలు", "Missing Recommended Evidence")}
                      </h4>
                    </div>
                    <ul className="mt-2 list-inside list-disc text-sm text-ink-soft dark:text-parchment/75">
                      {selectedDoc.missingFields.map((field, i) => (
                        <li key={i}>{field}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* CTA to AI Assistant */}
                <Link
                  href="/ai-assistant"
                  className={cn(buttonVariants({ size: "md" }), "mt-6 w-full gap-2")}
                >
                  {t("ఈ పత్రంపై AI తో చర్చించండి", "Discuss Document with AI")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="card-surface p-12 text-center text-ink-faint dark:text-parchment/50">
                <p>{t("వివరాలను చూడటానికి ఒక పత్రాన్ని ఎంచుకోండి.", "Select a document from the left to view extracted fields.")}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
