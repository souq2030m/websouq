"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { easeOutExpo, scrollViewport } from "@/lib/motion";
import { FullBleedMedia, ModernSweepCard } from "@/components/MotionPrimitives";
import { Reveal } from "@/components/Reveal";
import { SectionIconView, useSectionConfig } from "@/lib/storeCustomizer";

export function ProcessDraw({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, scrollViewport);
  const { section } = useSectionConfig("processDraw");
  const title = section.customTitle || t.processTitle;
  const body = section.customSubtitle || t.processBody;
  const featuredImg = section.image || "/images/souq-onboarding.webp";
  const steps = [t.process1, t.process2, t.process3, t.process4];

  return (
    <section ref={ref} className="souq-section">
      <div className="souq-container">
        <div className="mb-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal className="max-w-2xl">
            <p className="souq-eyebrow flex items-center gap-2">
              <SectionIconView name={section.icon} size={15} style={{ color: "var(--souq-gold)" }} />
              <span>{t.processEyebrow}</span>
            </p>
            <h2 className="souq-title !text-[clamp(1.75rem,3.6vw,2.55rem)]">{title}</h2>
            <p className="souq-lead">{body}</p>
          </Reveal>
          <FullBleedMedia
            src={featuredImg}
            alt={title}
            aspectClass="aspect-[16/9] min-h-[240px] rounded-[var(--radius-xl)] shadow-[0_28px_68px_-24px_rgba(17,46,77,0.28)]"
            direction="right"
            scrim="subtle"
          />
        </div>

        <div className="relative">
          <svg
            className="pointer-events-none absolute left-0 top-9 hidden h-[3px] w-full md:block"
            viewBox="0 0 1000 4"
            preserveAspectRatio="none"
            aria-hidden
          >
            <motion.path
              d="M20 2 H980"
              fill="none"
              stroke="rgba(197,168,110,0.45)"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: reduce ? 1 : 0 }}
              animate={{ pathLength: inView || reduce ? 1 : 0 }}
              transition={{ duration: 1.2, ease: easeOutExpo }}
            />
          </svg>

          <ol className="grid gap-5 md:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step}>
                <ModernSweepCard
                  variant={i === 0 ? "navy" : "white"}
                  delay={0.08 * i}
                  disabled={Boolean(reduce)}
                  className="h-full p-6"
                >
                  <span
                    className="relative z-10 mb-5 flex h-11 w-11 items-center justify-center rounded-2xl font-display text-sm font-black shadow-md"
                    style={{
                      background: i === 0 ? "var(--souq-gold)" : "var(--souq-primary)",
                      color: i === 0 ? "#ffffff" : "var(--souq-accent-soft)",
                    }}
                  >
                    0{i + 1}
                  </span>
                  <p
                    className={`font-semibold leading-relaxed ${
                      i === 0 ? "text-white" : "text-[color:var(--souq-primary)]"
                    }`}
                  >
                    {step}
                  </p>
                </ModernSweepCard>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
