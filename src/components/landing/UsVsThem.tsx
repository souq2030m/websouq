"use client";

import { Check, X } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { SectionIconView, useSectionConfig } from "@/lib/storeCustomizer";
import { ModernSweepCard } from "@/components/MotionPrimitives";
import { Reveal } from "@/components/Reveal";

export function UsVsThem({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const { section } = useSectionConfig("usVsThem");
  const title = section.customTitle || t.vsTitle;
  const body = section.customSubtitle || t.vsBody;

  const rows = [
    { us: t.vsRow1Us, them: t.vsRow1Them },
    { us: t.vsRow2Us, them: t.vsRow2Them },
    { us: t.vsRow3Us, them: t.vsRow3Them },
    { us: t.vsRow4Us, them: t.vsRow4Them },
  ];

  return (
    <section className="souq-section">
      <div className="souq-container">
        <Reveal className="section-head mb-9 max-w-2xl">
          <p className="souq-eyebrow flex items-center gap-2">
            <SectionIconView name={section.icon} size={15} style={{ color: "var(--souq-gold)" }} />
            <span>{t.vsEyebrow}</span>
          </p>
          <h2 className="souq-title !text-[clamp(1.75rem,3.6vw,2.55rem)]">{title}</h2>
          <p className="souq-lead">{body}</p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          <ModernSweepCard variant="navy" className="p-8">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[color:var(--souq-gold-soft)]">
              {t.brand}
            </p>
            <p className="mt-1 font-display text-2xl font-black text-white">{t.vsUs}</p>
            <ul className="mt-6 space-y-4">
              {rows.map((row) => (
                <li
                  key={row.us}
                  className="flex items-start gap-3.5 rounded-2xl bg-white/[0.07] p-4 font-semibold text-white"
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: "var(--souq-gold)", color: "#ffffff" }}
                  >
                    <Check size={15} />
                  </span>
                  <span className="text-sm leading-relaxed">{row.us}</span>
                </li>
              ))}
            </ul>
          </ModernSweepCard>

          <ModernSweepCard variant="white" delay={0.08} className="p-8">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[color:var(--souq-text-muted)]">
              {locale === "ar" ? "الحلول التقليدية" : "Legacy Alternatives"}
            </p>
            <p className="mt-1 font-display text-2xl font-black text-[color:var(--souq-primary)]">
              {t.vsThem}
            </p>
            <ul className="mt-6 space-y-4">
              {rows.map((row) => (
                <li
                  key={row.them}
                  className="flex items-start gap-3.5 rounded-2xl bg-[var(--souq-mist)] p-4 font-semibold text-[color:var(--souq-text-muted)]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[rgba(209,67,67,0.12)] text-[color:var(--souq-danger)]">
                    <X size={15} />
                  </span>
                  <span className="text-sm leading-relaxed">{row.them}</span>
                </li>
              ))}
            </ul>
          </ModernSweepCard>
        </div>
      </div>
    </section>
  );
}
