"use client";

import * as React from "react";
import { Search, Building2 } from "lucide-react";
import { ServiceCard } from "@/components/government/service-card";
import { useLanguage } from "@/components/language-provider";
import { governmentServices } from "@/lib/dummy-data";

export default function GovernmentServicesPage() {
  const { t } = useLanguage();
  const [query, setQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All");

  const categories = ["All", ...Array.from(new Set(governmentServices.map((s) => s.category)))];

  const filteredServices = governmentServices.filter((service) => {
    const matchesCategory = selectedCategory === "All" || service.category === selectedCategory;
    const matchesSearch =
      service.name.toLowerCase().includes(query.toLowerCase()) ||
      service.nameTelugu.includes(query) ||
      service.description.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-parchment py-12 dark:bg-night">
      <div className="container">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="seal-mark mb-4 inline-flex h-14 w-14 text-base">
            <Building2 className="h-6 w-6" />
          </span>
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink dark:text-parchment sm:text-4xl">
            {t("ప్రభుత్వ సేవలు & సహాయ కేంద్రాలు", "Government Legal Services & Centers")}
          </h1>
          <p className="mt-3 text-base text-ink-faint dark:text-parchment/65">
            {t(
              "పోలీస్ స్టేషన్లు, మీసేవా, రెవెన్యూ కార్యాలయాలు మరియు ఉచిత న్యాయ సేవా సంస్థల వివరాలు పొందండి.",
              "Access official portals, contacts, working hours, and physical locations for essential legal services."
            )}
          </p>
        </div>

        {/* Search & Filter */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint dark:text-parchment/40" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("సేవ లేదా కార్యాలయం కోసం వెతకండి…", "Search services or offices…")}
              className="w-full rounded-full border border-ink/10 bg-white/70 py-2.5 pl-10 pr-4 text-sm text-ink outline-none focus:border-marigold dark:border-parchment/15 dark:bg-night-card/70 dark:text-parchment"
            />
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCategory === cat
                    ? "bg-ink text-parchment dark:bg-marigold dark:text-night"
                    : "border border-ink/10 bg-white/50 text-ink-faint hover:bg-ink/5 dark:border-parchment/15 dark:bg-night-card/40 dark:text-parchment/60 dark:hover:bg-parchment/10"
                }`}
              >
                {cat === "All" ? t("అన్నీ", "All") : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="card-surface mt-8 p-12 text-center">
            <p className="text-sm text-ink-faint dark:text-parchment/60">
              {t("ఎటువంటి సేవలు కనుగొనబడలేదు.", "No matching government services found.")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
