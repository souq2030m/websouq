"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Boxes,
  CreditCard,
  Package,
  Truck,
  type LucideIcon,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { onboardingUrl } from "@/lib/env";
import { easeOutExpo, scrollViewport } from "@/lib/motion";
import { Reveal } from "@/components/Reveal";
import { SectionIconView, useSectionConfig } from "@/lib/storeCustomizer";
import { SalePings } from "./SalePings";

const STEP_ICONS: LucideIcon[] = [Package, Boxes, CreditCard, Truck];
const STEP_IMAGES = [
  "/images/souq-onboarding.jpg",
  "/images/souq-ai-studio.jpg",
  "/images/souq-gifts.jpg",
  "/images/souq-coffee.jpg",
];

export function CursorTour({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const isAr = locale === "ar";
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, scrollViewport);
  const { section } = useSectionConfig("cursorTour");
  const title = section.customTitle || t.tourTitle;
  const body = section.customSubtitle || t.tourBody;
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  const steps = useMemo(
    () => [
      {
        title: t.tourStep1,
        short: t.tourPanelOrders,
        body: t.featOrdersBody,
        metric: isAr ? "معالجة فورية للطلبات" : "Instant order routing",
        img: section.galleryImages?.[0] || section.image || STEP_IMAGES[0],
        icon: STEP_ICONS[0],
      },
      {
        title: t.tourStep2,
        short: t.tourPanelCatalog,
        body: t.featProductsBody,
        metric: isAr ? "مخزون وخيارات غير محدودة" : "Unlimited SKU variants",
        img: section.galleryImages?.[1] || STEP_IMAGES[1],
        icon: STEP_ICONS[1],
      },
      {
        title: t.tourStep3,
        short: t.tourPanelPayments,
        body: t.featPaymentsBody,
        metric: isAr ? "مدى · أبل باي · تمارا · تابي" : "Mada · Apple Pay · Tamara · Tabby",
        img: section.galleryImages?.[2] || STEP_IMAGES[2],
        icon: STEP_ICONS[2],
      },
      {
        title: t.tourStep4,
        short: t.tourPanelShipping,
        body: t.featShippingBody,
        metric: isAr ? "بوالص شحن تلقائية داخل المملكة" : "Automated Saudi courier waybills",
        img: section.galleryImages?.[3] || STEP_IMAGES[3],
        icon: STEP_ICONS[3],
      },
    ],
    [
      isAr,
      t.tourStep1,
      t.tourStep2,
      t.tourStep3,
      t.tourStep4,
      t.tourPanelOrders,
      t.tourPanelCatalog,
      t.tourPanelPayments,
      t.tourPanelShipping,
      t.featOrdersBody,
      t.featProductsBody,
      t.featPaymentsBody,
      t.featShippingBody,
      section.image,
      section.galleryImages,
    ],
  );

  const pings = useMemo(
    () => [
      { city: t.pingCity1, product: t.pingProduct1, amount: t.pingAmount1 },
      { city: t.pingCity2, product: t.pingProduct2, amount: t.pingAmount2 },
      { city: t.pingCity3, product: t.pingProduct3, amount: t.pingAmount3 },
    ],
    [
      t.pingCity1,
      t.pingProduct1,
      t.pingAmount1,
      t.pingCity2,
      t.pingProduct2,
      t.pingAmount2,
      t.pingCity3,
      t.pingProduct3,
      t.pingAmount3,
    ],
  );

  useEffect(() => {
    if (!inView || reduce || paused) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % steps.length), 3400);
    return () => window.clearInterval(id);
  }, [inView, reduce, paused, steps.length]);

  const active = steps[step];
  const ActiveIcon = active.icon;

  return (
    <section ref={ref} className="souq-section tour-section">
      <div className="souq-container">
        <Reveal>
          <div className="section-head mb-9 max-w-2xl">
            <p className="souq-eyebrow flex items-center gap-2">
              <SectionIconView name={section.icon} size={15} style={{ color: "var(--souq-gold)" }} />
              <span>{t.tourEyebrow}</span>
            </p>
            <h2 className="souq-title !text-[clamp(1.75rem,3.6vw,2.6rem)]">{title}</h2>
            <p className="souq-lead">{body}</p>
          </div>
        </Reveal>

        <div
          className="grid overflow-hidden rounded-[var(--radius-xl)] shadow-[0_32px_84px_-28px_rgba(11,31,53,0.28)] lg:grid-cols-12"
          style={{ background: "var(--souq-primary)" }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
          }}
        >
          <div className="group relative min-h-[420px] overflow-hidden sm:min-h-[480px] lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.img}
                initial={reduce ? false : { opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.5, ease: easeOutExpo }}
                className="absolute inset-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={active.img}
                  alt={active.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
            </AnimatePresence>

            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-[1]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(11,31,53,0.12) 0%, rgba(11,31,53,0.28) 46%, rgba(11,31,53,0.88) 100%)",
              }}
            />

            <SalePings items={pings} label={t.salePingLabel} placement="top" />

            <div className="absolute inset-x-5 bottom-5 z-[4] sm:inset-x-7 sm:bottom-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: easeOutExpo }}
                  className="flex flex-col gap-4 rounded-2xl p-5 text-white backdrop-blur-md sm:flex-row sm:items-end sm:justify-between sm:p-6"
                  style={{
                    background: "color-mix(in oklab, var(--souq-deep) 82%, transparent)",
                  }}
                >
                  <div className="max-w-xl">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                        style={{
                          background: "color-mix(in oklab, var(--souq-accent-soft) 20%, transparent)",
                          color: "var(--souq-accent-soft)",
                        }}
                      >
                        <ActiveIcon size={19} strokeWidth={2.1} />
                      </span>
                      <div>
                        <p
                          className="text-[11px] font-extrabold uppercase tracking-wider"
                          style={{ color: "var(--souq-gold-soft)" }}
                        >
                          {String(step + 1).padStart(2, "0")} · {active.short}
                        </p>
                        <h3 className="font-display text-xl font-black text-white sm:text-2xl">
                          {active.title}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-white/85">
                      {active.body}
                    </p>
                    <p
                      className="mt-2.5 text-xs font-extrabold"
                      style={{ color: "var(--souq-accent-soft)" }}
                    >
                      {active.metric}
                    </p>
                  </div>

                  <a
                    href={onboardingUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold shrink-0 whitespace-nowrap"
                  >
                    <span>{t.ctaStartFree}</span>
                    <ArrowUpRight size={15} />
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <aside
            className="flex flex-col justify-between p-6 text-white sm:p-8 lg:col-span-4"
            style={{
              background:
                "linear-gradient(165deg, var(--souq-primary) 0%, var(--souq-deep) 100%)",
            }}
          >
            <div>
              <p
                className="text-xs font-extrabold uppercase tracking-wider"
                style={{ color: "var(--souq-gold-soft)" }}
              >
                {t.tourNow}
              </p>
              <h3 className="font-display mt-2 text-2xl font-black leading-tight text-white">
                {active.title}
              </h3>

              <ol className="mt-6 space-y-2.5">
                {steps.map((item, i) => {
                  const Icon = item.icon;
                  const isActive = i === step;
                  return (
                    <li key={item.title}>
                      <button
                        type="button"
                        onClick={() => setStep(i)}
                        onMouseEnter={() => setStep(i)}
                        aria-current={isActive ? "step" : undefined}
                        className="flex w-full items-center gap-3.5 rounded-2xl px-4 py-3.5 text-start transition-all duration-200"
                        style={{
                          background: isActive
                            ? "rgba(255, 255, 255, 0.14)"
                            : "rgba(255, 255, 255, 0.04)",
                        }}
                      >
                        <span
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors"
                          style={{
                            background: isActive
                              ? "var(--souq-gold)"
                              : "rgba(255,255,255,0.08)",
                            color: isActive ? "#ffffff" : "var(--souq-accent-soft)",
                          }}
                        >
                          <Icon size={16} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <span
                            className="block text-[10px] font-extrabold tabular-nums"
                            style={{
                              color: isActive
                                ? "var(--souq-gold-soft)"
                                : "rgba(255,255,255,0.5)",
                            }}
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`block truncate text-sm font-bold ${
                              isActive ? "text-white" : "text-white/70"
                            }`}
                          >
                            {item.title}
                          </span>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="mt-6 flex items-center gap-1.5">
              {steps.map((item, i) => (
                <button
                  key={item.short}
                  type="button"
                  aria-label={item.title}
                  onClick={() => setStep(i)}
                  className="h-1.5 flex-1 rounded-full transition-all duration-300"
                  style={{
                    background:
                      i === step ? "var(--souq-gold)" : "rgba(255,255,255,0.18)",
                  }}
                />
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
