"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import {
  BellRing,
  LayoutDashboard,
  MessageCircle,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Truck,
  WalletCards,
  type LucideIcon,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";

const icons: LucideIcon[] = [
  LayoutDashboard,
  ShoppingBag,
  Palette,
  WalletCards,
  Truck,
  MessageCircle,
  ShieldCheck,
  BellRing,
];

export function ServicesSwipe({ locale, limit }: { locale: Locale; limit?: number }) {
  const t = getDict(locale);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  const items = [
    { title: t.service1Title, body: t.service1Body },
    { title: t.service2Title, body: t.service2Body },
    { title: t.service3Title, body: t.service3Body },
    { title: t.service4Title, body: t.service4Body },
    { title: t.service5Title, body: t.service5Body },
    { title: t.service6Title, body: t.service6Body },
    { title: t.service7Title, body: t.service7Body },
    { title: t.service8Title, body: t.service8Body },
  ].slice(0, limit ?? 8);

  return (
    <div ref={ref}>
      <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-[color:rgba(6,42,50,0.78)]">
        <span className="inline-block h-1 w-8 rounded-full bg-[color:var(--souq-accent-soft)]" />
        {t.swipeHint}
      </p>
      <div className="swipe-track">
        {items.map((item, i) => {
          const Icon = icons[i] ?? ShoppingBag;
          return (
            <motion.article
              key={item.title}
              className="swipe-card"
              initial={{ opacity: 0, x: 24 }}
              animate={inView ? { opacity: 1, x: 0 } : undefined}
              transition={{ duration: 0.55, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.35 } }}
            >
              <div className="icon-badge mb-4">
                <Icon size={20} strokeWidth={2.15} />
              </div>
              <h3 className="font-display text-xl font-bold text-[color:var(--souq-deep)]">{item.title}</h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-[color:rgba(6,42,50,0.84)]">{item.body}</p>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}