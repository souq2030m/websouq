"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { Check, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { easeOutExpo, scrollViewport } from "@/lib/motion";
import { SectionIconView, useSectionConfig } from "@/lib/storeCustomizer";

export function BeforeAfter({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const isAr = locale === "ar";
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, scrollViewport);
  const { section } = useSectionConfig("beforeAfter");
  const title = section.customTitle || t.beforeTitle;
  const body = section.customSubtitle || t.beforeBody;
  const beforeImg = section.galleryImages?.[0] || "/images/souq-auto.webp";
  const afterImg = section.galleryImages?.[1] || section.image || "/images/souq-gifts.webp";
  const [pos, setPos] = useState(50);
  const [userTouched, setUserTouched] = useState(false);
  const demoPlayed = useRef(false);

  const beforeItems = [t.beforeItem1, t.beforeItem2, t.beforeItem3];
  const afterItems = [t.afterItem1, t.afterItem2, t.afterItem3];

  useEffect(() => {
    if (!inView || reduce || userTouched || demoPlayed.current) return;
    demoPlayed.current = true;
    let frame = 0;
    const start = performance.now();
    const duration = 1800;
    const from = 22;
    const to = 74;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setPos(Math.round(from + (to - from) * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, userTouched]);

  const clipBefore = isAr
    ? `inset(0 0 0 ${100 - pos}%)`
    : `inset(0 ${100 - pos}% 0 0)`;

  return (
    <section ref={ref} className="souq-section ba-section">
      <div className="souq-container">
        <motion.div
          className="section-head mb-8 max-w-2xl"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.14 }}
          transition={{ duration: 0.55, ease: easeOutExpo }}
        >
          <p className="souq-eyebrow flex items-center gap-2">
            <SectionIconView name={section.icon} size={15} style={{ color: "var(--souq-gold)" }} />
            <span>{t.beforeEyebrow}</span>
          </p>
          <h2 className="souq-title !text-[clamp(1.7rem,3.5vw,2.4rem)]">{title}</h2>
          <p className="souq-lead !text-[color:var(--souq-text)]">{body}</p>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.65, ease: easeOutExpo }}
          className="ba-board"
        >
          <div className="ba-compare">
            <div className="ba-layer ba-layer-after">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={afterImg}
                alt={t.afterLabel}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <span className="ba-chip ba-chip-after">{t.afterLabel}</span>
            </div>

            <div className="ba-layer ba-layer-before" style={{ clipPath: clipBefore }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={beforeImg}
                alt={t.beforeLabel}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover grayscale"
              />
              <span className="ba-chip ba-chip-before">{t.beforeLabel}</span>
            </div>

            <div
              className="ba-handle"
              style={isAr ? { insetInlineEnd: `${100 - pos}%` } : { insetInlineStart: `${pos}%` }}
              aria-hidden
            >
              <span className="ba-handle-line" />
              <span className="ba-handle-knob" />
            </div>

            <label className="ba-range-wrap">
              <span className="sr-only">{t.beforeSlider}</span>
              <input
                type="range"
                min={8}
                max={92}
                value={pos}
                onChange={(e) => {
                  setUserTouched(true);
                  setPos(Number(e.target.value));
                }}
                className="ba-range"
                aria-label={t.beforeSlider}
              />
            </label>
          </div>

          <div className="ba-lists">
            <div className="ba-list-card ba-list-before">
              <p className="ba-list-title">
                <X size={16} aria-hidden />
                {t.beforeLabel}
              </p>
              <ul>
                {beforeItems.map((item) => (
                  <li key={item}>
                    <X size={15} aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ba-list-card ba-list-after">
              <p className="ba-list-title">
                <Check size={16} aria-hidden />
                {t.afterLabel}
              </p>
              <ul>
                {afterItems.map((item) => (
                  <li key={item}>
                    <Check size={15} aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
