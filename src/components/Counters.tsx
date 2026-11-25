"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Award, Headphones, Rocket, Star, TrendingUp } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { SuccessLink } from "./landing/SuccessLink";

function useCountUp(target: number, active: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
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
  }, [active, target]);
  return value;
}

function StatCell({
  icon: Icon,
  label,
  display,
  active,
  delay,
}: {
  icon: typeof Star;
  label: string;
  display: string;
  active: boolean;
  delay: number;
}) {
  return (
    <motion.div
      className="stats-band-cell"
      initial={{ opacity: 0, y: 16 }}
      animate={active ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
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
  const ref = useRef<HTMLElement>(null);
  const active = useInView(ref, { once: true, amount: 0.3 });
  const clients = useCountUp(500, active);
  const stores = useCountUp(150, active);
  const years = useCountUp(5, active);

  return (
    <section ref={ref} className="stats-band">
      <div className="souq-container stats-band-grid">
        <StatCell
          icon={Headphones}
          label={t.counterSupport}
          display="24/7"
          active={active}
          delay={0}
        />
        <StatCell
          icon={Star}
          label={t.counterClients}
          display={`+${clients}`}
          active={active}
          delay={0.06}
        />
        <StatCell
          icon={Rocket}
          label={t.counterStoresBuilt}
          display={`+${stores}`}
          active={active}
          delay={0.12}
        />
        <StatCell
          icon={Award}
          label={t.counterYears}
          display={`+${years}`}
          active={active}
          delay={0.18}
        />

        <motion.aside
          className="stats-band-cta"
          initial={{ opacity: 0, y: 16 }}
          animate={active ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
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
