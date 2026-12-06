"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Quote, Star } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { easeOutExpo, scrollViewport } from "@/lib/motion";
import { Reveal } from "./Reveal";

export function Reviews({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, scrollViewport);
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
    if (reduce || !inView || items.length < 2) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % items.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, [inView, reduce, items.length]);

  const featured = items[active] ?? items[0];
  const side = items.filter((_, i) => i !== active);

  return (
    <section ref={ref} className="souq-section">
      <div className="souq-container">
        <Reveal>
          <div className="section-head max-w-2xl">
            <p className="souq-eyebrow">{t.brand}</p>
            <h2 className="souq-title !text-[clamp(1.7rem,3.5vw,2.4rem)]">{t.reviewsTitle}</h2>
          </div>
        </Reveal>

        <div className="review-shuffle mt-8 grid gap-5 lg:grid-cols-[1.2fr_0.9fr]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.blockquote
              key={featured.name}
              initial={reduce ? false : { opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.985 }}
              transition={{ duration: 0.5, ease: easeOutExpo }}
              className="review-card review-card-featured review-card-hero"
            >
              <span className="icon-badge-gold icon-badge mb-3">
                <Quote size={18} />
              </span>
              <div className="mb-3 flex gap-1 text-[color:#9a7408]">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="review-card-text">{featured.text}</p>
              <footer className="mt-5 text-sm font-bold text-[color:#0f6f78]">{featured.name}</footer>
              <div className="review-dots" aria-hidden>
                {items.map((item, i) => (
                  <span key={item.name} className={i === active ? "is-on" : ""} />
                ))}
              </div>
            </motion.blockquote>
          </AnimatePresence>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {side.map((item, i) => (
              <motion.blockquote
                key={item.name}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 * i, ease: easeOutExpo }}
                className="review-card"
              >
                <div className="mb-2 flex gap-1 text-[color:#9a7408]">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} size={12} fill="currentColor" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed font-medium text-[color:var(--souq-deep)]">
                  {item.text}
                </p>
                <footer className="mt-3 text-xs font-bold text-[color:#0f6f78]">{item.name}</footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
