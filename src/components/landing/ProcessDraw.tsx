"use client";

import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { easeOutExpo, scrollViewport } from "@/lib/motion";

export function ProcessDraw({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, scrollViewport);
  const steps = [t.process1, t.process2, t.process3, t.process4];

  return (
    <section ref={ref} className="souq-section">
      <div className="souq-container">
        <div className="mb-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <motion.div
            className="max-w-2xl"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.55, ease: easeOutExpo }}
          >
            <p className="souq-eyebrow">{t.processEyebrow}</p>
            <h2 className="souq-title !text-[clamp(1.7rem,3.5vw,2.4rem)]">{t.processTitle}</h2>
            <p className="souq-lead">{t.processBody}</p>
          </motion.div>
          <motion.div
            className="relative min-h-[220px] overflow-hidden rounded-[var(--radius-xl)] border border-[color:var(--souq-border)] shadow-[0_20px_48px_rgba(6,53,64,0.1)]"
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.75, ease: easeOutExpo }}
          >
            <Image
              src="/images/flow-onboarding.jpg"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(6,53,64,0.55)] to-transparent" />
          </motion.div>
        </div>

        <div className="relative">
          <svg
            className="pointer-events-none absolute left-0 top-8 hidden h-[2px] w-full md:block"
            viewBox="0 0 1000 4"
            preserveAspectRatio="none"
            aria-hidden
          >
            <motion.path
              d="M20 2 H980"
              fill="none"
              stroke="rgba(26,154,163,0.32)"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: reduce ? 1 : 0 }}
              animate={{ pathLength: inView || reduce ? 1 : 0 }}
              transition={{ duration: 1.2, ease: easeOutExpo }}
            />
          </svg>

          <ol className="grid gap-6 md:grid-cols-4">
            {steps.map((step, i) => (
              <motion.li
                key={step}
                initial={reduce ? false : { opacity: 0, y: 22 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{ duration: 0.5, delay: reduce || !inView ? 0 : 0.1 + i * 0.1, ease: easeOutExpo }}
                className="flow-step-card"
              >
                <motion.span
                  className="relative z-10 mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--souq-deep)] font-display text-sm font-bold text-white"
                  initial={reduce ? false : { scale: 0.55 }}
                  animate={{ scale: inView || reduce ? 1 : 0.7 }}
                  transition={{
                    duration: 0.45,
                    delay: reduce ? 0 : 0.22 + i * 0.16,
                    type: "spring",
                    stiffness: 240,
                    damping: 18,
                  }}
                >
                  {i + 1}
                </motion.span>
                <p className="font-semibold leading-relaxed text-[color:var(--souq-deep)]">{step}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
