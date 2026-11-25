"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

type Ping = { id: number; city: string; product: string; amount: string };

export function SalePings({
  items,
  label,
}: {
  items: Array<{ city: string; product: string; amount: string }>;
  label: string;
}) {
  const [active, setActive] = useState<Ping | null>(null);

  useEffect(() => {
    if (!items.length) return;
    let i = 0;
    let timer: number;
    const show = () => {
      const item = items[i % items.length];
      setActive({ ...item, id: Date.now() });
      i += 1;
      timer = window.setTimeout(() => {
        setActive(null);
        timer = window.setTimeout(show, 1100);
      }, 2600);
    };
    timer = window.setTimeout(show, 700);
    return () => window.clearTimeout(timer);
  }, [items]);

  return (
    <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 sm:inset-x-4 sm:bottom-4">
      <AnimatePresence mode="wait">
        {active ? (
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="sale-ping flex max-w-[280px] items-start gap-3 rounded-2xl border border-white/30 bg-[rgba(6,53,64,0.88)] px-3.5 py-3 text-white shadow-xl backdrop-blur-md"
          >
            <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[color:var(--souq-accent-soft)] shadow-[0_0_0_6px_rgba(62,196,190,0.25)]" />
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
