"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Quote, Star } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { easeOutExpo, scrollViewport } from "@/lib/motion";
import { SectionIconView, useSectionConfig } from "@/lib/storeCustomizer";
import { CustomizableSection } from "./CustomizableSection";
import { ModernSweepCard } from "./MotionPrimitives";
import { Reveal } from "./Reveal";

export function Reviews({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, scrollViewport);
  const { section, motionStyle } = useSectionConfig("reviews");
  const noMotion = Boolean(reduce) || motionStyle === "minimal";
  const title = section.customTitle || t.reviewsTitle;

  const items = useMemo(
    () => [
      { name: t.review1Name, text: t.review1Text },
      { name: t.review2Name, text: t.review2Text },
      { name: t.review3Name, text: t.review3Text },
    ],
    [t.review1Name, t.review1Text, t.review2Name, t.review2Text, t.review3Name, t.review3Text],
  );
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (noMotion || !inView || items.length < 2) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % items.length);
    }, 4000);
    return () => window.clearInterval(id);
  }, [inView, noMotion, items.length]);

  const featured = items[active] ?? items[0];
  const side = items.filter((_, i) => i !== active);

  return (
    <CustomizableSection sectionId="reviews" locale={locale}>
      <section ref={ref} className="souq-section">
        <div className="souq-container">
          <Reveal>
            <div className="section-head max-w-2xl">
              <p className="souq-eyebrow flex items-center gap-2">
                <SectionIconView name={section.icon} size={15} style={{ color: "var(--souq-gold)" }} />
                <span>{t.brand}</span>
              </p>
              <h2 className="souq-title !text-[clamp(1.75rem,3.6vw,2.6rem)]">{title}</h2>
              {section.customSubtitle ? <p className="souq-lead">{section.customSubtitle}</p> : null}
            </div>
          </Reveal>

          {section.layout === "layout1" ? (
            <div className="mt-9 grid gap-6 lg:grid-cols-[1.2fr_0.9fr]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={featured.name}
                  initial={noMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={noMotion ? undefined : { opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.48, ease: easeOutExpo }}
                >
                  <ModernSweepCard variant="navy" disabled={noMotion} className="flex h-full flex-col justify-between p-8 sm:p-10">
                    <div>
                      <span
                        className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white"
                        style={{ background: "var(--souq-gold)" }}
                      >
                        <Quote size={20} />
                      </span>
                      <div className="mb-4 flex gap-1" style={{ color: "var(--souq-gold-soft)" }}>
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star key={idx} size={15} fill="currentColor" />
                        ))}
                      </div>
                      <p className="font-display text-xl font-bold leading-relaxed text-white sm:text-2xl">
                        “{featured.text}”
                      </p>
                    </div>
                    <div className="mt-7 flex items-center justify-between gap-4">
                      <footer className="text-sm font-extrabold text-[color:var(--souq-accent-soft)]">
                        {featured.name}
                      </footer>
                      <div className="flex gap-1.5" aria-hidden>
                        {items.map((item, i) => (
                          <button
                            key={item.name}
                            type="button"
                            onClick={() => setActive(i)}
                            className="h-2 rounded-full transition-all"
                            style={{
                              width: i === active ? "24px" : "8px",
                              background: i === active ? "var(--souq-gold)" : "rgba(255,255,255,0.28)",
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </ModernSweepCard>
                </motion.div>
              </AnimatePresence>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                {side.map((item, i) => (
                  <ModernSweepCard
                    key={item.name}
                    variant={i === 0 ? "white" : "mist"}
                    delay={0.08 * i}
                    disabled={noMotion}
                    className="p-7"
                  >
                    <div className="mb-3 flex gap-1" style={{ color: "var(--souq-gold)" }}>
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} size={13} fill="currentColor" />
                      ))}
                    </div>
                    <p className="text-sm font-medium leading-relaxed text-[color:var(--souq-primary)]">
                      {item.text}
                    </p>
                    <footer className="mt-4 text-xs font-extrabold text-[color:var(--souq-mid)]">
                      {item.name}
                    </footer>
                  </ModernSweepCard>
                ))}
              </div>
            </div>
          ) : null}

          {section.layout === "layout2" ? (
            <div className="mt-9 grid gap-6 md:grid-cols-3">
              {items.map((item, idx) => (
                <ModernSweepCard
                  key={item.name}
                  variant={idx === 1 ? "navy" : "white"}
                  delay={idx * 0.08}
                  disabled={noMotion}
                  className="flex flex-col justify-between p-7"
                >
                  <div>
                    <div
                      className="mb-4 flex gap-1"
                      style={{ color: idx === 1 ? "var(--souq-gold-soft)" : "var(--souq-gold)" }}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" />
                      ))}
                    </div>
                    <p
                      className={`text-sm leading-relaxed ${
                        idx === 1 ? "text-white/90" : "text-[color:var(--souq-primary)]"
                      }`}
                    >
                      “{item.text}”
                    </p>
                  </div>
                  <footer
                    className="mt-6 text-xs font-extrabold"
                    style={{ color: idx === 1 ? "var(--souq-accent-soft)" : "var(--souq-gold)" }}
                  >
                    {item.name}
                  </footer>
                </ModernSweepCard>
              ))}
            </div>
          ) : null}

          {section.layout === "layout3" ? (
            <div className="mt-9 space-y-4">
              {items.map((item, idx) => (
                <ModernSweepCard
                  key={item.name}
                  variant={idx % 2 === 0 ? "white" : "mist"}
                  delay={idx * 0.06}
                  disabled={noMotion}
                  className="grid gap-5 p-7 md:grid-cols-[0.35fr_1fr] md:items-center"
                >
                  <div>
                    <p className="font-display text-base font-extrabold text-[color:var(--souq-primary)]">
                      {item.name}
                    </p>
                    <div className="mt-1.5 flex gap-1" style={{ color: "var(--souq-gold)" }}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={13} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                  <p className="text-base font-medium leading-relaxed text-[color:var(--souq-primary)]">
                    “{item.text}”
                  </p>
                </ModernSweepCard>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </CustomizableSection>
  );
}
