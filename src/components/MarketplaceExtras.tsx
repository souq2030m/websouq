"use client";

import { Lock, Sparkles, Server, AlertTriangle } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { SectionIconView, useSectionConfig } from "@/lib/storeCustomizer";
import { ModernSweepCard } from "./MotionPrimitives";

const ADDONS = [
  { id: "agent", price: 99, key: "addonAgent" as const },
  { id: "images", price: 149, key: "addonImages" as const },
  { id: "video", price: 199, key: "addonVideo" as const },
  { id: "social", price: 149, key: "addonSocial" as const },
  { id: "whatsapp", price: 99, key: "addonWhatsapp" as const },
  { id: "calling", price: 199, key: "addonCalling" as const },
];

export function MarketplaceExtras({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const { section } = useSectionConfig("marketplaceExtras");
  const isAr = locale === "ar";
  const currency = isAr ? "ر.س" : "SAR";
  const title = section.customTitle || t.addonsTitle;
  const sub = section.customSubtitle || t.addonsSub;

  return (
    <section className="souq-section relative bg-white">
      <div className="souq-container relative z-[1]">
        <div className="section-head section-head-center mx-auto mb-10 max-w-2xl">
          <p className="souq-eyebrow flex items-center justify-center gap-2">
            <SectionIconView name={section.icon} size={15} style={{ color: "var(--souq-gold)" }} />
            <span>{t.addonsEyebrow}</span>
          </p>
          <h2 className="souq-title">{title}</h2>
          <p className="mx-auto souq-lead">{sub}</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ADDONS.map((a, idx) => (
            <ModernSweepCard
              key={a.id}
              variant={idx === 0 ? "navy" : "white"}
              delay={idx * 0.05}
              className="p-6"
            >
              <div className="flex items-start justify-between gap-2">
                <div
                  className="inline-flex items-center gap-2 rounded-xl px-3 py-1.5"
                  style={{
                    background: idx === 0 ? "rgba(124,200,206,0.18)" : "var(--souq-mist)",
                    color: idx === 0 ? "var(--souq-accent-soft)" : "var(--souq-primary)",
                  }}
                >
                  <Sparkles size={15} />
                  <Lock size={13} />
                </div>
                <p
                  className={`font-display text-2xl font-black tabular-nums ${
                    idx === 0 ? "text-white" : "text-[color:var(--souq-primary)]"
                  }`}
                >
                  {a.price}{" "}
                  <span
                    className="text-sm font-bold"
                    style={{ color: idx === 0 ? "var(--souq-gold-soft)" : "var(--souq-gold)" }}
                  >
                    {currency}
                  </span>
                  <span className={`text-xs ${idx === 0 ? "text-white/70" : "text-[color:var(--souq-text-muted)]"}`}>
                    {" "}
                    {t.pricePeriod}
                  </span>
                </p>
              </div>
              <h3
                className={`mt-4 font-display text-base font-extrabold ${
                  idx === 0 ? "text-white" : "text-[color:var(--souq-primary)]"
                }`}
              >
                {t[a.key]}
              </h3>
              <p
                className="mt-2 text-xs font-bold"
                style={{ color: idx === 0 ? "var(--souq-gold-soft)" : "var(--souq-gold)" }}
              >
                {t.addonsLockedNote}
              </p>
              <p className={`mt-1 text-[11px] ${idx === 0 ? "text-white/70" : "text-[color:var(--souq-text-muted)]"}`}>
                {t.addonsPeriodNote}
              </p>
            </ModernSweepCard>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <ModernSweepCard variant="mist" className="flex gap-4 p-6">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
              style={{ background: "var(--souq-primary)", color: "var(--souq-accent-soft)" }}
            >
              <Server size={20} />
            </span>
            <div>
              <h3 className="font-display text-base font-extrabold text-[color:var(--souq-primary)]">
                {t.hostingTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[color:var(--souq-text-muted)]">{t.hostingBody}</p>
            </div>
          </ModernSweepCard>
          <ModernSweepCard variant="mist" delay={0.06} className="flex gap-4 p-6">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white"
              style={{ background: "var(--souq-gold)" }}
            >
              <AlertTriangle size={20} />
            </span>
            <div>
              <h3 className="font-display text-base font-extrabold text-[color:var(--souq-primary)]">
                {t.inactivityTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[color:var(--souq-text-muted)]">{t.inactivityBody}</p>
            </div>
          </ModernSweepCard>
        </div>
      </div>
    </section>
  );
}
