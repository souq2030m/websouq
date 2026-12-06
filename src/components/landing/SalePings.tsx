"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { easeOutExpo } from "@/lib/motion";

type Ping = { id: number; city: string; product: string; amount: string };

export function SalePings({
  items,
  label,
  className = "",
}: {
  items: Array<{ city: string; product: string; amount: string }>;
  label: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<Ping | null>(null);
  const stable = useMemo(
    () => items.filter((x) => x.city && x.product && x.amount),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- compare by content
    [items.map((x) => `${x.city}|${x.product}|${x.amount}`).join("||")],
  );

  useEffect(() => {
    if (reduce || !stable.length) {
      setActive(null);
      return;
    }

    let i = 0;
    let cancelled = false;
    const timers = new Set<number>();

    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        if (!cancelled) fn();
      }, ms);
      timers.add(id);
    };

    const show = () => {
      const item = stable[i % stable.length];
      setActive({ ...item, id: Date.now() + i });
      i += 1;
      later(() => {
        setActive(null);
        later(show, 900);
      }, 2800);
    };

    later(show, 600);

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };
  }, [stable, reduce]);

  if (reduce) return null;

  return (
    <div className={`pointer-events-none absolute inset-x-3 bottom-3 z-20 sm:inset-x-4 sm:bottom-4 ${className}`.trim()}>
      <AnimatePresence mode="wait">
        {active ? (
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 16, scale: 0.94, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, scale: 0.97, filter: "blur(2px)" }}
            transition={{ duration: 0.42, ease: easeOutExpo }}
            className="sale-ping flex max-w-[280px] items-start gap-3 rounded-2xl border border-white/30 bg-[rgba(6,53,64,0.9)] px-3.5 py-3 text-white shadow-xl backdrop-blur-md"
          >
            <motion.span
              className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[color:var(--souq-accent-soft)]"
              animate={{ boxShadow: ["0 0 0 0 rgba(62,196,190,0.45)", "0 0 0 8px rgba(62,196,190,0)"] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
            />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[color:var(--souq-gold-soft)]">
                {label}
              </p>
              <p className="mt-0.5 text-sm font-semibold leading-snug">
                {active.product} · {active.city}
              </p>
              <p className="text-xs text-white/75">{active.amount}</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
