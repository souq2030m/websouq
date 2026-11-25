"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { SalePings } from "./SalePings";

const HOTSPOTS = [
  { x: 18, y: 28 },
  { x: 62, y: 36 },
  { x: 42, y: 62 },
  { x: 74, y: 70 },
];

export function CursorTour({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [step, setStep] = useState(0);

  const labels = [t.tourStep1, t.tourStep2, t.tourStep3, t.tourStep4];
  const pings = [
    { city: t.pingCity1, product: t.pingProduct1, amount: t.pingAmount1 },
    { city: t.pingCity2, product: t.pingProduct2, amount: t.pingAmount2 },
    { city: t.pingCity3, product: t.pingProduct3, amount: t.pingAmount3 },
  ];

  useEffect(() => {
    if (!inView) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % HOTSPOTS.length), 2200);
    return () => window.clearInterval(id);
  }, [inView]);

  const spot = HOTSPOTS[step];

  return (
    <section ref={ref} className="souq-section">
      <div className="souq-container">
        <div className="mb-8 max-w-2xl">
          <p className="souq-eyebrow">{t.tourEyebrow}</p>
          <h2 className="souq-title !text-[clamp(1.7rem,3.5vw,2.4rem)]">{t.tourTitle}</h2>
          <p className="souq-lead">{t.tourBody}</p>
        </div>

        <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[color:var(--souq-border)] bg-[linear-gradient(160deg,#063540_0%,#0a4a58_45%,#14808c_100%)] shadow-[0_24px_60px_rgba(6,53,64,0.22)]">
          <Image
            src="/images/flow-onboarding.jpg"
            alt=""
            fill
            className="object-cover opacity-20"
            sizes="100vw"
          />
          <div className="relative grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="relative min-h-[340px] p-5 sm:p-7">
              <div className="grid h-full grid-cols-2 gap-3 sm:gap-4">
                {[t.tourPanelOrders, t.tourPanelCatalog, t.tourPanelPayments, t.tourPanelShipping].map((panel, i) => (
                  <motion.div
                    key={panel}
                    animate={{
                      borderColor:
                        step === i ? "rgba(62,196,190,0.75)" : "rgba(255,255,255,0.12)",
                      background:
                        step === i ? "rgba(62,196,190,0.16)" : "rgba(255,255,255,0.06)",
                      scale: step === i ? 1.02 : 1,
                    }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-2xl border p-4 text-white backdrop-blur-sm"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[color:var(--souq-gold-soft)]">
                      {t.brandArShort}
                    </p>
                    <p className="mt-2 font-display text-lg font-bold">{panel}</p>
                    <div className="mt-4 space-y-2">
                      <div className="h-2 rounded-full bg-white/15" />
                      <div className="h-2 w-[80%] rounded-full bg-white/10" />
                      <div className="h-2 w-[60%] rounded-full bg-white/10" />
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="pointer-events-none absolute z-30 h-5 w-5"
                animate={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                style={{ translateX: "-30%", translateY: "-20%" }}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 drop-shadow-lg" fill="white">
                  <path d="M4 3l16 8.2-7.1 2.1L10.8 21 4 3z" />
                </svg>
                <motion.span
                  className="absolute left-3 top-3 h-8 w-8 rounded-full border border-[color:var(--souq-accent-soft)]"
                  animate={{ scale: [0.6, 1.2], opacity: [0.7, 0] }}
                  transition={{ duration: 1.1, repeat: Infinity, ease: "easeOut" }}
                />
              </motion.div>

              <SalePings items={pings} label={t.salePingLabel} />
            </div>

            <div className="border-t border-white/10 bg-[rgba(0,0,0,0.18)] p-6 sm:p-8 lg:border-t-0 lg:border-s">
              <p className="text-sm font-semibold text-[color:var(--souq-gold-soft)]">{t.tourNow}</p>
              <motion.p
                key={step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-3 font-display text-2xl font-bold text-white"
              >
                {labels[step]}
              </motion.p>
              <ol className="mt-6 space-y-3">
                {labels.map((label, i) => (
                  <li
                    key={label}
                    className={`flex items-center gap-3 text-sm transition-colors duration-300 ${
                      i === step ? "text-white" : "text-white/45"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        i === step ? "bg-[color:var(--souq-accent-soft)]" : "bg-white/25"
                      }`}
                    />
                    {label}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
