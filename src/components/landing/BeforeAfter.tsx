"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { Check, X } from "lucide-react";
import { useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";

export function BeforeAfter({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const isAr = locale === "ar";
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const [pos, setPos] = useState(50);

  const beforeItems = [t.beforeItem1, t.beforeItem2, t.beforeItem3];
  const afterItems = [t.afterItem1, t.afterItem2, t.afterItem3];

  const clipBefore = isAr
    ? `inset(0 0 0 ${100 - pos}%)`
    : `inset(0 ${100 - pos}% 0 0)`;

  return (
    <section ref={ref} className="souq-section ba-section">
      <div className="souq-container">
        <div className="section-head mb-8 max-w-2xl">
          <p className="souq-eyebrow">{t.beforeEyebrow}</p>
          <h2 className="souq-title !text-[clamp(1.7rem,3.5vw,2.4rem)]">{t.beforeTitle}</h2>
          <p className="souq-lead !text-[color:var(--souq-text)]">{t.beforeBody}</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="ba-board"
        >
          <div className="ba-compare">
            <div className="ba-layer ba-layer-after">
              <Image
                src="/images/project-gifts.jpg"
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 900px"
                priority={false}
              />
              <span className="ba-chip ba-chip-after">{t.afterLabel}</span>
            </div>

            <div className="ba-layer ba-layer-before" style={{ clipPath: clipBefore }}>
              <Image
                src="/images/project-auto.jpg"
                alt=""
                fill
                className="object-cover grayscale"
                sizes="(max-width: 768px) 100vw, 900px"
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
                onChange={(e) => setPos(Number(e.target.value))}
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
