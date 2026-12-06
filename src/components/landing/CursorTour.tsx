"use client";

import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Boxes,
  CreditCard,
  Package,
  Truck,
  type LucideIcon,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { easeOutExpo, scrollViewport } from "@/lib/motion";
import { Reveal } from "@/components/Reveal";
import { SalePings } from "./SalePings";

const HOTSPOTS = [
  { x: 22, y: 30 },
  { x: 68, y: 32 },
  { x: 28, y: 68 },
  { x: 72, y: 72 },
];

const ICONS: LucideIcon[] = [Package, Boxes, CreditCard, Truck];

export function CursorTour({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const isAr = locale === "ar";
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, scrollViewport);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  const labels = useMemo(
    () => [t.tourStep1, t.tourStep2, t.tourStep3, t.tourStep4],
    [t.tourStep1, t.tourStep2, t.tourStep3, t.tourStep4],
  );

  const panels = useMemo(
    () => [t.tourPanelOrders, t.tourPanelCatalog, t.tourPanelPayments, t.tourPanelShipping],
    [t.tourPanelOrders, t.tourPanelCatalog, t.tourPanelPayments, t.tourPanelShipping],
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
    const id = window.setInterval(() => setStep((s) => (s + 1) % HOTSPOTS.length), 2600);
    return () => window.clearInterval(id);
  }, [inView, reduce, paused]);

  const spot = HOTSPOTS[step];

  return (
    <section ref={ref} className="souq-section tour-section">
      <div className="souq-container">
        <Reveal>
          <div className="section-head max-w-2xl mb-8">
            <p className="souq-eyebrow">{t.tourEyebrow}</p>
            <h2 className="souq-title !text-[clamp(1.7rem,3.5vw,2.4rem)]">{t.tourTitle}</h2>
            <p className="souq-lead">{t.tourBody}</p>
          </div>
        </Reveal>

        <div
          className="tour-stage"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
          }}
        >
          <div className="tour-stage-media" aria-hidden>
            <Image
              src="/images/flow-onboarding.jpg"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 1100px"
              quality={60}
              className="object-cover"
            />
            <span className="tour-stage-veil" />
          </div>

          <div className="tour-stage-grid">
            <div className="tour-dashboard">
              <div className="tour-dash-chrome">
                <span className="tour-dash-dots" aria-hidden>
                  <i />
                  <i />
                  <i />
                </span>
                <span className="tour-dash-url">{isAr ? "لوحة المتجر · سوق" : "Store Admin · Souq"}</span>
              </div>

              <div className="tour-panels">
                {panels.map((panel, i) => {
                  const Icon = ICONS[i] ?? Package;
                  const active = step === i;
                  return (
                    <button
                      key={panel}
                      type="button"
                      className={`tour-panel${active ? " is-active" : ""}`}
                      onClick={() => setStep(i)}
                      aria-pressed={active}
                    >
                      <span className="tour-panel-head">
                        <span className="tour-panel-icon">
                          <Icon size={16} strokeWidth={2.15} />
                        </span>
                        <span className="tour-panel-brand">{t.brandArShort}</span>
                      </span>
                      <span className="tour-panel-title">{panel}</span>
                      <span className="tour-panel-lines" aria-hidden>
                        <span />
                        <span />
                        <span />
                      </span>
                    </button>
                  );
                })}
              </div>

              {!reduce ? (
                <motion.div
                  className="tour-cursor"
                  animate={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  transition={{ duration: 0.85, ease: easeOutExpo }}
                  aria-hidden
                >
                  <svg viewBox="0 0 24 24" className="tour-cursor-svg" fill="currentColor">
                    <path d="M4 3l16 8.2-7.1 2.1L10.8 21 4 3z" />
                  </svg>
                  <span className="tour-cursor-ring" />
                </motion.div>
              ) : null}

              <SalePings items={pings} label={t.salePingLabel} className="sale-ping-tour" />
            </div>

            <aside className="tour-rail">
              <p className="tour-rail-kicker">{t.tourNow}</p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={step}
                  className="tour-rail-title"
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: easeOutExpo }}
                >
                  {labels[step]}
                </motion.p>
              </AnimatePresence>

              <ol className="tour-steps">
                {labels.map((label, i) => (
                  <li key={label}>
                    <button
                      type="button"
                      className={`tour-step${i === step ? " is-active" : ""}`}
                      onClick={() => setStep(i)}
                      aria-current={i === step ? "step" : undefined}
                    >
                      <span className="tour-step-num">{String(i + 1).padStart(2, "0")}</span>
                      <span className="tour-step-label">{label}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
