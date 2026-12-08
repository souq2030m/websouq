"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ShoppingBag } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { easeOutExpo } from "@/lib/motion";

type Ping = { id: number; city: string; product: string; amount: string };

export function SalePings({
  items,
  label,
  className = "",
  placement = "top",
}: {
  items: Array<{ city: string; product: string; amount: string }>;
  label: string;
  className?: string;
  placement?: "top" | "bottom";
}) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<Ping | null>(null);
  const itemsKey = items
    .filter((x) => x.city && x.product && x.amount)
    .map((x) => `${x.city}|${x.product}|${x.amount}`)
    .join("||");

  const stable = useMemo(() => {
    if (!itemsKey) return [];
    return itemsKey.split("||").map((entry) => {
      const [city, product, amount] = entry.split("|");
      return { city, product, amount };
    });
  }, [itemsKey]);

  useEffect(() => {
    if (reduce || !stable.length) {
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
        later(show, 950);
      }, 2900);
    };

    later(show, 650);

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };
  }, [stable, reduce]);

  if (reduce || !stable.length) return null;

  const posClass =
    placement === "bottom"
      ? "inset-x-4 bottom-4"
      : "inset-x-4 top-4";

  return (
    <div className={`pointer-events-none absolute z-20 ${posClass} ${className}`.trim()}>
      <AnimatePresence mode="wait">
        {active ? (
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: placement === "top" ? -12 : 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: placement === "top" ? -6 : 6, scale: 0.97 }}
            transition={{ duration: 0.36, ease: easeOutExpo }}
            className="sale-ping inline-flex max-w-[275px] items-center gap-3 rounded-2xl px-3.5 py-2.5 text-white shadow-[0_18px_38px_-14px_rgba(11,31,53,0.48)] backdrop-blur-md"
            style={{
              background: "color-mix(in oklab, var(--souq-primary) 90%, transparent)",
            }}
          >
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
              style={{
                background: "color-mix(in oklab, var(--souq-accent-soft) 22%, transparent)",
                color: "var(--souq-accent-soft)",
              }}
            >
              <ShoppingBag size={16} strokeWidth={2.2} />
            </span>
            <div className="min-w-0 text-start">
              <p
                className="text-[10px] font-extrabold uppercase tracking-wider"
                style={{ color: "var(--souq-gold-soft)" }}
              >
                {label}
              </p>
              <p className="mt-0.5 truncate text-xs font-bold leading-snug text-white">
                {active.product} · {active.city}
              </p>
              <p className="text-[11px] font-semibold tabular-nums text-white/75">
                {active.amount}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
