"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Award, Headphones, Rocket, Star } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { easeOutExpo, scrollViewport } from "@/lib/motion";
import { SectionIconView, useSectionConfig } from "@/lib/storeCustomizer";
import { CustomizableSection } from "./CustomizableSection";
import { ModernSweepCard } from "./MotionPrimitives";
import { SuccessLink } from "./landing/SuccessLink";

function useCountUp(target: number, active: boolean, reduce: boolean | null) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active || reduce) {
      return;
    }
    let frame = 0;
    const start = performance.now();
    const duration = 1150;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target, reduce]);
  if (reduce) return target;
  return active ? value : 0;
}

export function Counters({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const active = useInView(ref, scrollViewport);
  const { section, motionStyle } = useSectionConfig("counters");
  const noMotion = Boolean(reduce) || motionStyle === "minimal";

  const clients = useCountUp(500, active, noMotion);
  const stores = useCountUp(150, active, noMotion);
  const years = useCountUp(5, active, noMotion);

  const stats = [
    { icon: Headphones, label: t.counterSupport, display: locale === "ar" ? "٢٤/٧" : "24/7" },
    { icon: Star, label: t.counterClients, display: `+${clients}` },
    { icon: Rocket, label: t.counterStoresBuilt, display: `+${stores}` },
    { icon: Award, label: t.counterYears, display: `+${years}` },
  ];

  return (
    <CustomizableSection sectionId="counters" locale={locale}>
      {section.layout === "layout1" ? (
        <section ref={ref} className="py-8 md:py-10">
          <div className="souq-container">
            <ModernSweepCard
              variant="navy"
              disabled={noMotion}
              className="grid items-center gap-6 p-7 sm:p-9 lg:grid-cols-[1.45fr_0.95fr]"
            >
              <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
                {stats.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <motion.div
                      key={s.label}
                      initial={noMotion ? false : { opacity: 0, y: 16 }}
                      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                      transition={{ duration: 0.48, delay: i * 0.06, ease: easeOutExpo }}
                      className="rounded-2xl bg-white/[0.06] p-4 backdrop-blur-sm transition hover:bg-white/[0.11]"
                    >
                      <span
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10"
                        style={{ color: i % 2 === 0 ? "var(--souq-accent-soft)" : "var(--souq-gold-soft)" }}
                      >
                        <Icon size={17} />
                      </span>
                      <div className="mt-3 font-display text-3xl font-black tabular-nums text-white">
                        {s.display}
                      </div>
                      <p className="mt-1 text-xs font-semibold text-white/75">{s.label}</p>
                    </motion.div>
                  );
                })}
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-2xl bg-white/[0.08] p-6 backdrop-blur-sm sm:flex-row sm:items-center lg:flex-col lg:items-start">
                <div className="flex items-start gap-3.5">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
                    style={{ background: "var(--souq-gold)" }}
                  >
                    <SectionIconView name={section.icon} size={20} />
                  </span>
                  <div>
                    <p className="font-display text-lg font-extrabold text-white">
                      {section.customTitle || t.statsCtaTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-white/75">
                      {section.customSubtitle || t.statsCtaBody}
                    </p>
                  </div>
                </div>
                <SuccessLink
                  href={`/${locale}/contact`}
                  className="btn btn-gold shrink-0"
                  successLabel={t.clickSuccess}
                >
                  {t.statsCtaAction}
                </SuccessLink>
              </div>
            </ModernSweepCard>
          </div>
        </section>
      ) : null}

      {section.layout === "layout2" ? (
        <section ref={ref} className="souq-section !py-10">
          <div className="souq-container">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((s, i) => {
                const Icon = s.icon;
                return (
                  <ModernSweepCard
                    key={s.label}
                    variant={i === 0 ? "navy" : "white"}
                    delay={i * 0.06}
                    disabled={noMotion}
                    className="p-6"
                  >
                    <span
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{
                        background: i === 0 ? "rgba(124,200,206,0.18)" : "var(--souq-mist)",
                        color: i === 0 ? "var(--souq-accent-soft)" : "var(--souq-primary)",
                      }}
                    >
                      <Icon size={19} />
                    </span>
                    <div
                      className={`mt-5 font-display text-4xl font-black tabular-nums ${
                        i === 0 ? "text-white" : "text-[color:var(--souq-primary)]"
                      }`}
                    >
                      {s.display}
                    </div>
                    <p
                      className={`mt-1.5 text-sm font-semibold ${
                        i === 0 ? "text-white/75" : "text-[color:var(--souq-text-muted)]"
                      }`}
                    >
                      {s.label}
                    </p>
                  </ModernSweepCard>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {section.layout === "layout3" ? (
        <section ref={ref} className="py-8" style={{ background: "var(--souq-mist)" }}>
          <div className="souq-container flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-8 sm:gap-12">
              {stats.map((s, idx) => (
                <div key={s.label} className="flex items-baseline gap-2.5">
                  <span
                    className="font-display text-3xl font-black tabular-nums"
                    style={{ color: idx % 2 === 0 ? "var(--souq-primary)" : "var(--souq-gold)" }}
                  >
                    {s.display}
                  </span>
                  <span className="text-xs font-bold text-[color:var(--souq-text-muted)]">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
            <SuccessLink
              href={`/${locale}/contact`}
              className="btn btn-dark !h-11 !px-6 !text-xs"
              successLabel={t.clickSuccess}
            >
              <SectionIconView name={section.icon} size={14} style={{ color: "var(--souq-accent-soft)" }} />
              {t.statsCtaAction}
            </SuccessLink>
          </div>
        </section>
      ) : null}
    </CustomizableSection>
  );
}
