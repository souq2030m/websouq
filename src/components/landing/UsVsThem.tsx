"use client";

import { motion, useInView } from "motion/react";
import { Check, X } from "lucide-react";
import { useRef } from "react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";

export function UsVsThem({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  const rows = [
    { us: t.vsRow1Us, them: t.vsRow1Them },
    { us: t.vsRow2Us, them: t.vsRow2Them },
    { us: t.vsRow3Us, them: t.vsRow3Them },
    { us: t.vsRow4Us, them: t.vsRow4Them },
  ];

  return (
    <section ref={ref} className="souq-section" style={{ background: "var(--bg-section-alt)" }}>
      <div className="souq-container">
        <div className="section-head mb-8 max-w-2xl">
          <p className="souq-eyebrow">{t.vsEyebrow}</p>
          <h2 className="souq-title !text-[clamp(1.7rem,3.5vw,2.4rem)]">{t.vsTitle}</h2>
          <p className="souq-lead">{t.vsBody}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="vs-card vs-card-us"
          >
            <p className="font-display text-xl font-bold text-[color:var(--souq-deep)]">{t.vsUs}</p>
            <ul className="mt-5 space-y-3">
              {rows.map((row, i) => (
                <motion.li
                  key={row.us}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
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
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="vs-card vs-card-them"
          >
            <p className="font-display text-xl font-bold text-[color:var(--souq-deep)]">{t.vsThem}</p>
            <ul className="mt-5 space-y-3">
              {rows.map((row, i) => (
                <motion.li
                  key={row.them}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.4, delay: 0.14 + i * 0.06 }}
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
