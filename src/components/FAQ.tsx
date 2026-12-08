"use client";

import { ChevronDown } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { SectionIconView, useSectionConfig } from "@/lib/storeCustomizer";
import { CustomizableSection } from "./CustomizableSection";
import { ModernSweepCard } from "./MotionPrimitives";

export function FAQ({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const { section, motionStyle } = useSectionConfig("faq");
  const noMotion = motionStyle === "minimal";
  const title = section.customTitle || t.faqTitle;

  const items = [
    { q: t.faq1q, a: t.faq1a },
    { q: t.faq2q, a: t.faq2a },
    { q: t.faq3q, a: t.faq3a },
    { q: t.faq4q, a: t.faq4a },
    { q: t.faq5q, a: t.faq5a },
    { q: t.faq6q, a: t.faq6a },
  ];

  return (
    <CustomizableSection sectionId="faq" locale={locale}>
      <section id="faq" className="souq-section" style={{ background: "var(--souq-mist)" }}>
        <div className={`souq-container ${section.layout === "layout1" ? "max-w-3xl" : ""}`}>
          <div className="section-head">
            <p className="souq-eyebrow flex items-center gap-2">
              <SectionIconView name={section.icon} size={15} style={{ color: "var(--souq-gold)" }} />
              <span>{t.faqTitle}</span>
            </p>
            <h2 className="souq-title !mt-2 !text-[clamp(1.7rem,3.4vw,2.45rem)]">{title}</h2>
            {section.customSubtitle ? <p className="souq-lead">{section.customSubtitle}</p> : null}
          </div>

          {section.layout === "layout1" ? (
            <div className="mt-7 space-y-3.5">
              {items.map((item) => (
                <details
                  key={item.q}
                  className="sp-sweep-card group rounded-[var(--radius-lg)] bg-white px-6 py-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-extrabold text-[color:var(--souq-primary)]">
                    <span>{item.q}</span>
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                      style={{ background: "var(--souq-mist)", color: "var(--souq-primary)" }}
                    >
                      <ChevronDown
                        size={16}
                        className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-180"
                      />
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[color:var(--souq-text-muted)]">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          ) : null}

          {section.layout === "layout2" ? (
            <div className="mt-7 grid gap-4 md:grid-cols-2">
              {items.map((item) => (
                <details
                  key={item.q}
                  className="sp-sweep-card group rounded-[var(--radius-lg)] bg-white p-6"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-display text-base font-extrabold text-[color:var(--souq-primary)]">
                    <span>{item.q}</span>
                    <ChevronDown size={16} className="shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[color:var(--souq-text-muted)]">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          ) : null}

          {section.layout === "layout3" ? (
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item, idx) => (
                <ModernSweepCard
                  key={item.q}
                  variant={idx === 0 ? "navy" : "white"}
                  delay={idx * 0.05}
                  disabled={noMotion}
                  className="p-6"
                >
                  <span
                    className="font-display text-xs font-black"
                    style={{ color: idx === 0 ? "var(--souq-gold-soft)" : "var(--souq-gold)" }}
                  >
                    0{idx + 1}
                  </span>
                  <h3
                    className={`mt-2 font-display text-base font-extrabold ${
                      idx === 0 ? "text-white" : "text-[color:var(--souq-primary)]"
                    }`}
                  >
                    {item.q}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      idx === 0 ? "text-white/80" : "text-[color:var(--souq-text-muted)]"
                    }`}
                  >
                    {item.a}
                  </p>
                </ModernSweepCard>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </CustomizableSection>
  );
}
