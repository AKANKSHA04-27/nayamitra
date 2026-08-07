"use client";

import type { ComponentType } from "react";
import { Shield, Landmark, ScrollText, Gavel, Scale, ShieldAlert, Handshake, Clock, Phone, MapPin, ExternalLink } from "lucide-react";
import type { GovernmentService } from "@/types";
import { useLanguage } from "@/components/language-provider";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  shield: Shield,
  landmark: Landmark,
  "scroll-text": ScrollText,
  gavel: Gavel,
  scale: Scale,
  "shield-alert": ShieldAlert,
  handshake: Handshake,
};

export function ServiceCard({ service }: { service: GovernmentService }) {
  const { t } = useLanguage();
  const Icon = icons[service.icon] ?? Landmark;

  return (
    <div className="card-surface flex h-full flex-col p-6">
      <div className="flex items-start justify-between">
        <span className="seal-mark h-12 w-12 text-base">
          <Icon className="h-5 w-5" />
        </span>
        <span className="rounded-full bg-ink/6 px-3 py-1 text-[11px] font-semibold text-ink-faint dark:bg-parchment/10 dark:text-parchment/55">
          {service.category}
        </span>
      </div>

      <h3 className="mt-4 font-display text-lg font-semibold text-ink dark:text-parchment">
        {t(service.nameTelugu, service.name)}
      </h3>
      <p className="mt-1.5 flex-1 text-sm text-ink-faint dark:text-parchment/60">{service.description}</p>

      <div className="stitch-divider my-4" />

      <div className="space-y-2 text-sm text-ink-faint dark:text-parchment/60">
        <div className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {service.address}
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-3.5 w-3.5 shrink-0" />
          {service.hours}
        </div>
        <div className="flex items-center gap-2">
          <Phone className="h-3.5 w-3.5 shrink-0" />
          {service.contact}
        </div>
      </div>

      {service.onlineUrl && (
        <a
          href={service.onlineUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:underline dark:text-parchment"
        >
          {t("ఆన్‌లైన్‌లో సందర్శించండి", "Visit online")}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  );
}
