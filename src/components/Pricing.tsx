"use client";

import Link from "next/link";
import { motion, useInView } from "motion/react";
import { Check, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { SectionDecor } from "./SectionDecor";
import { SuccessLink } from "./landing/SuccessLink";

function PriceRoll({ value, active }: { value: number; active: boolean }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const start = performance.now();
    const duration = 1400;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setDisplay(Math.round(value * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, value]);

  return <span className="tabular-nums">{display}</span>;
}

export function Pricing({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const currency = locale === "ar" ? "ر.س" : "SAR";

  const plans = [
    {
      name: t.priceFreeName,
      amount: 0,
      period: t.pricePeriod,
      desc: t.priceFreeDesc,
      features: [t.priceFreeF1, t.priceFreeF2, t.priceFreeF3],
      featured: false,
    },
    {
      name: t.priceProName,
      amount: 300,
      period: t.pricePeriod,
      desc: t.priceProDesc,
      features: [t.priceProF1, t.priceProF2, t.priceProF3, t.priceProF4],
      featured: true,
    },
    {
      name: t.pricePremiumName,
      amount: 500,
      period: t.pricePeriod,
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
        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.article
              key={plan.name}
              className={`price-card ${plan.featured ? "featured" : ""}`}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.65, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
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
                  <PriceRoll value={plan.amount} active={inView} />
                </span>
                <span className="text-sm font-semibold text-[color:var(--souq-mid)]">{currency}</span>
                <span className="text-sm text-[color:var(--souq-text-muted)]">{plan.period}</span>
              </p>
              <ul className="mt-5 space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-[color:var(--souq-deep)]">
                    <Check size={16} className="mt-0.5 shrink-0 text-[color:var(--souq-accent)]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              {plan.featured ? (
                <SuccessLink
                  href={`/${locale}/contact`}
                  className="btn btn-primary mt-7 w-full"
                  successLabel={t.clickSuccess}
                >
                  {t.ctaRequestInvite}
                </SuccessLink>
              ) : (
                <Link href={`/${locale}/contact`} className="btn btn-ghost mt-7 w-full">
                  {t.ctaRequestInvite}
                </Link>
              )}
            </motion.article>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-[color:var(--souq-text-muted)]">{t.pricingNote}</p>
      </div>
    </section>
  );
}
