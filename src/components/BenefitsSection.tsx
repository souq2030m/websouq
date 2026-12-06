"use client";

import { motion, useInView } from "motion/react";
import { HeartHandshake, Store } from "lucide-react";
import { useRef } from "react";
import type { Locale } from "@/i18n/config";
import { scrollViewport } from "@/lib/motion";
import { getDict } from "@/i18n/dictionary";
import { getCustomerBenefits, getStoreOwnerBenefits } from "@/lib/platformFeatures";
import { Reveal } from "./Reveal";

export function BenefitsSection({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, scrollViewport);
  const owners = getStoreOwnerBenefits(locale);
  const customers = getCustomerBenefits(locale);

  return (
    <section ref={ref} className="souq-section">
      <div className="souq-container">
        <Reveal>
          <p className="souq-eyebrow">{t.benefitsEyebrow}</p>
          <h2 className="souq-title !text-[clamp(1.75rem,3.8vw,2.55rem)]">{t.benefitsTitle}</h2>
          <p className="souq-lead">{t.benefitsSub}</p>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <motion.div
            className="benefit-panel benefit-panel-owner"
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="benefit-panel-head">
              <Store size={22} />
              <h3 className="font-display text-2xl font-bold">{t.benefitOwnerTitle}</h3>
            </div>
            <ul className="mt-5 space-y-4">
              {owners.map((item, i) => (
                <motion.li
                  key={item.title}
                  className="benefit-row"
                  initial={{ opacity: 0, x: locale === "ar" ? 12 : -12 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 14 }}
                  transition={{ duration: 0.55, delay: 0.08 * i }}
                >
                  <span className="benefit-row-index">0{i + 1}</span>
                  <div>
                    <p className="font-semibold text-[color:var(--souq-deep)]">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[color:var(--souq-text-muted)]">{item.body}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="benefit-panel benefit-panel-customer"
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="benefit-panel-head">
              <HeartHandshake size={22} />
              <h3 className="font-display text-2xl font-bold">{t.benefitCustomerTitle}</h3>
            </div>
            <ul className="mt-5 space-y-4">
              {customers.map((item, i) => (
                <motion.li
                  key={item.title}
                  className="benefit-row"
                  initial={{ opacity: 0, x: locale === "ar" ? -12 : 12 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 14 }}
                  transition={{ duration: 0.55, delay: 0.08 * i + 0.05 }}
                >
                  <span className="benefit-row-index alt">0{i + 1}</span>
                  <div>
                    <p className="font-semibold text-[color:var(--souq-deep)]">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[color:var(--souq-text-muted)]">{item.body}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}