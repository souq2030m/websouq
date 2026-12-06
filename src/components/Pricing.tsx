"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { Check, Sparkles } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { easeOutExpo, scrollViewport } from "@/lib/motion";
import { SectionDecor } from "./SectionDecor";
import { SuccessLink } from "./landing/SuccessLink";

function PriceRoll({ value, active, reduce }: { value: number; active: boolean; reduce: boolean | null }) {
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!active) {
      if (!reduce) setDisplay(0);
      return;
    }
    if (reduce) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const duration = 1300;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setDisplay(Math.round(value * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, value, reduce]);

  return <span className="tabular-nums">{display}</span>;
}

function periodTotal(monthly: number, months: 1 | 6 | 12): number {
  const pct = months === 6 ? 15 : months === 12 ? 25 : 0;
  return Math.round(monthly * months * (100 - pct) / 100);
}

export function Pricing({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, scrollViewport);
  const currency = locale === "ar" ? "ر.س" : "SAR";
  const [months, setMonths] = useState<1 | 6 | 12>(1);

  const periodTabs = useMemo(
    () =>
      [
        { months: 1 as const, label: t.billingPeriod1 },
        { months: 6 as const, label: t.billingPeriod6 },
        { months: 12 as const, label: t.billingPeriod12 },
      ] as const,
    [t.billingPeriod1, t.billingPeriod6, t.billingPeriod12],
  );

  const plans = [
    {
      name: t.priceStarterName,
      monthly: 100,
      desc: t.priceStarterDesc,
      features: [t.priceStarterF1, t.priceStarterF2, t.priceStarterF3, t.priceStarterF4],
      featured: false,
    },
    {
      name: t.priceProName,
      monthly: 300,
      desc: t.priceProDesc,
      features: [t.priceProF1, t.priceProF2, t.priceProF3, t.priceProF4],
      featured: true,
    },
    {
      name: t.pricePremiumName,
      monthly: 500,
      desc: t.pricePremiumDesc,
      features: [t.pricePremiumF1, t.pricePremiumF2, t.pricePremiumF3, t.pricePremiumF4],
      featured: false,
    },
  ];

  return (
    <section ref={ref} className="souq-section relative" style={{ background: "var(--bg-section-alt)" }}>
      <SectionDecor tone="gold" />
      <div className="souq-container relative z-[1]">
        <div className="section-head section-head-center mx-auto mb-10 max-w-2xl">
          <p className="souq-eyebrow justify-center">{t.pricingEyebrow}</p>
          <h2 className="souq-title">{t.pricingTitle}</h2>
          <p className="mx-auto souq-lead">{t.pricingSub}</p>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {periodTabs.map((tab) => (
            <button
              key={tab.months}
              type="button"
              onClick={() => setMonths(tab.months)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                months === tab.months
                  ? "bg-[color:var(--souq-mid)] text-white"
                  : "bg-[color:rgba(26,154,163,0.1)] text-[color:var(--souq-deep)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((plan, i) => {
            const total = periodTotal(plan.monthly, months);
            const effective = Math.round((total / months) * 100) / 100;
            return (
              <motion.article
                key={plan.name}
                className={`price-card ${plan.featured ? "featured" : ""}`}
                initial={reduce ? false : { opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{ duration: 0.6, delay: 0.1 * i, ease: easeOutExpo }}
                whileHover={reduce ? undefined : { y: -4 }}
              >
                {plan.featured ? (
                  <p className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[color:rgba(26,154,163,0.12)] px-3 py-1 text-xs font-bold text-[color:var(--souq-mid)]">
                    <Sparkles size={13} />
                    {t.pricingPopular}
                  </p>
                ) : null}
                <h3 className="font-display text-xl font-bold text-[color:var(--souq-deep)]">{plan.name}</h3>
                <p className="mt-2 text-sm text-[color:var(--souq-text-muted)]">{plan.desc}</p>
                <p className="mt-5 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-bold text-[color:var(--souq-deep)]">
                    <PriceRoll value={effective} active={inView} reduce={reduce} />
                  </span>
                  <span className="text-sm font-semibold text-[color:var(--souq-mid)]">{currency}</span>
                  <span className="text-sm text-[color:var(--souq-text-muted)]">{t.pricePeriod}</span>
                </p>
                {months > 1 ? (
                  <p className="mt-1 text-xs font-semibold text-[color:var(--souq-mid)]">
                    {total} {currency} {t.billingTotalLabel} · {months}
                    {locale === "ar" ? " شهر" : " mo"}
                  </p>
                ) : null}
                <ul className="mt-5 space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2 text-sm text-[color:var(--souq-deep)]">
                      <Check size={16} className="mt-0.5 shrink-0 text-[color:var(--souq-accent)]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <SuccessLink
                  href={`/${locale}/contact`}
                  className={`btn mt-7 w-full ${plan.featured ? "btn-primary" : "btn-ghost"}`}
                  successLabel={t.clickSuccess}
                >
                  {t.ctaRequestInvite}
                </SuccessLink>
              </motion.article>
            );
          })}
        </div>
        <p className="mt-6 text-center text-sm text-[color:var(--souq-text-muted)]">{t.pricingNote}</p>
      </div>
    </section>
  );
}
