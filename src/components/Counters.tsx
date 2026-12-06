"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Award, Headphones, Rocket, Star, TrendingUp } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { easeOutExpo, scrollViewport } from "@/lib/motion";
import { SuccessLink } from "./landing/SuccessLink";

function useCountUp(target: number, active: boolean, reduce: boolean | null) {
  const [value, setValue] = useState(reduce ? target : 0);
  useEffect(() => {
    if (!active) {
      if (!reduce) setValue(0);
      return;
    }
    if (reduce) {
      setValue(target);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const duration = 1200;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target, reduce]);
  return value;
}

function StatCell({
  icon: Icon,
  label,
  display,
  active,
  delay,
  reduce,
}: {
  icon: typeof Star;
  label: string;
  display: string;
  active: boolean;
  delay: number;
  reduce: boolean | null;
}) {
  return (
    <motion.div
      className="stats-band-cell"
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      transition={{ duration: 0.45, delay, ease: easeOutExpo }}
    >
      <span className="stats-band-icon" aria-hidden>
        <Icon size={18} />
      </span>
      <div className="stats-band-value">{display}</div>
      <p className="stats-band-label">{label}</p>
    </motion.div>
  );
}

export function Counters({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const active = useInView(ref, scrollViewport);
  const clients = useCountUp(500, active, reduce);
  const stores = useCountUp(150, active, reduce);
  const years = useCountUp(5, active, reduce);

  return (
    <section ref={ref} className="stats-band">
      <div className="souq-container stats-band-grid">
        <StatCell
          icon={Headphones}
          label={t.counterSupport}
          display={locale === "ar" ? "٢٤/٧" : "24/7"}
          active={active}
          delay={0}
          reduce={reduce}
        />
        <StatCell
          icon={Star}
          label={t.counterClients}
          display={`+${clients}`}
          active={active}
          delay={0.06}
          reduce={reduce}
        />
        <StatCell
          icon={Rocket}
          label={t.counterStoresBuilt}
          display={`+${stores}`}
          active={active}
          delay={0.12}
          reduce={reduce}
        />
        <StatCell
          icon={Award}
          label={t.counterYears}
          display={`+${years}`}
          active={active}
          delay={0.18}
          reduce={reduce}
        />

        <motion.aside
          className="stats-band-cta"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.45, delay: 0.2, ease: easeOutExpo }}
        >
          <span className="stats-band-cta-icon" aria-hidden>
            <TrendingUp size={22} />
          </span>
          <div>
            <p className="stats-band-cta-title">{t.statsCtaTitle}</p>
            <p className="stats-band-cta-body">{t.statsCtaBody}</p>
          </div>
          <SuccessLink
            href={`/${locale}/contact`}
            className="btn btn-gold"
            successLabel={t.clickSuccess}
          >
            {t.statsCtaAction}
          </SuccessLink>
        </motion.aside>
      </div>
    </section>
  );
}
