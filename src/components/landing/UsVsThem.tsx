"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { Check, X } from "lucide-react";
import { useRef } from "react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { easeOutExpo, scrollViewport } from "@/lib/motion";

export function UsVsThem({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, scrollViewport);

  const rows = [
    { us: t.vsRow1Us, them: t.vsRow1Them },
    { us: t.vsRow2Us, them: t.vsRow2Them },
    { us: t.vsRow3Us, them: t.vsRow3Them },
    { us: t.vsRow4Us, them: t.vsRow4Them },
  ];

  return (
    <section ref={ref} className="souq-section" style={{ background: "var(--bg-section-alt)" }}>
      <div className="souq-container">
        <motion.div
          className="section-head mb-8 max-w-2xl"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.55, ease: easeOutExpo }}
        >
          <p className="souq-eyebrow">{t.vsEyebrow}</p>
          <h2 className="souq-title !text-[clamp(1.7rem,3.5vw,2.4rem)]">{t.vsTitle}</h2>
          <p className="souq-lead">{t.vsBody}</p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2">
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -18 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
            transition={{ duration: 0.55, ease: easeOutExpo }}
            className="vs-card vs-card-us"
          >
            <p className="font-display text-xl font-bold text-[color:var(--souq-deep)]">{t.vsUs}</p>
            <ul className="mt-5 space-y-3">
              {rows.map((row, i) => (
                <motion.li
                  key={row.us}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                  transition={{ duration: 0.4, delay: reduce ? 0 : 0.1 + i * 0.07, ease: easeOutExpo }}
                  className="flex gap-2.5 text-[color:var(--souq-deep)] font-semibold"
                >
                  <span className="icon-badge !h-8 !w-8 !rounded-lg">
                    <Check size={15} />
                  </span>
                  <span>{row.us}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, x: 18 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
            transition={{ duration: 0.55, delay: reduce || !inView ? 0 : 0.06, ease: easeOutExpo }}
            className="vs-card vs-card-them"
          >
            <p className="font-display text-xl font-bold text-[color:var(--souq-deep)]">{t.vsThem}</p>
            <ul className="mt-5 space-y-3">
              {rows.map((row, i) => (
                <motion.li
                  key={row.them}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                  transition={{ duration: 0.4, delay: reduce ? 0 : 0.14 + i * 0.07, ease: easeOutExpo }}
                  className="flex gap-2.5 font-semibold text-[color:rgba(6,42,50,0.82)]"
                >
                  <span className="icon-badge !h-8 !w-8 !rounded-lg !bg-[rgba(214,69,69,0.1)] !border-[rgba(214,69,69,0.22)] !text-[color:var(--souq-danger)]">
                    <X size={15} />
                  </span>
                  <span>{row.them}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
