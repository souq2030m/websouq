"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import {
  BadgePercent,
  CreditCard,
  Gift,
  Headphones,
  LayoutDashboard,
  PackageSearch,
  ShoppingBag,
  Store,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { useRef } from "react";
import type { Locale } from "@/i18n/config";
import { scrollViewport } from "@/lib/motion";
import { getDict } from "@/i18n/dictionary";
import { SectionDecor } from "./SectionDecor";

export function DualBenefits({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, scrollViewport);

  const owner: { icon: LucideIcon; title: string; body: string }[] = [
    { icon: LayoutDashboard, title: t.ownerB1Title, body: t.ownerB1Body },
    { icon: CreditCard, title: t.ownerB2Title, body: t.ownerB2Body },
    { icon: Truck, title: t.ownerB3Title, body: t.ownerB3Body },
    { icon: BadgePercent, title: t.ownerB4Title, body: t.ownerB4Body },
    { icon: Headphones, title: t.ownerB5Title, body: t.ownerB5Body },
    { icon: Store, title: t.ownerB6Title, body: t.ownerB6Body },
  ];

  const shopper: { icon: LucideIcon; title: string; body: string }[] = [
    { icon: ShoppingBag, title: t.shopperB1Title, body: t.shopperB1Body },
    { icon: CreditCard, title: t.shopperB2Title, body: t.shopperB2Body },
    { icon: PackageSearch, title: t.shopperB3Title, body: t.shopperB3Body },
    { icon: Gift, title: t.shopperB4Title, body: t.shopperB4Body },
  ];

  return (
    <section ref={ref} className="souq-section benefits-section">
      <SectionDecor tone="mist" />
      <div className="souq-container relative z-[1]">
        <div className="section-head section-head-center mx-auto mb-10 max-w-3xl">
          <p className="souq-eyebrow justify-center">{t.benefitsEyebrow}</p>
          <h2 className="souq-title">{t.benefitsTitle}</h2>
          <p className="mx-auto souq-lead">{t.benefitsSub}</p>
        </div>

        <div className="benefits-layout">
          <motion.div
            className="benefit-panel benefit-panel-owner"
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.7 }}
          >
            <div className="benefit-panel-media">
              <Image src="/images/hero-souq.jpg" alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              <div className="benefit-panel-media-veil" />
              <div className="benefit-panel-media-label">
                <Store size={16} />
                {t.ownerTitle}
              </div>
            </div>
            <div className="benefit-panel-body">
              <p className="text-sm text-[color:var(--souq-text-muted)]">{t.ownerSub}</p>
              <ul className="mt-4 space-y-3">
                {owner.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.li
                      key={item.title}
                      className="benefit-row"
                      initial={{ opacity: 0, y: 14 }}
                      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                      transition={{ delay: 0.06 * i, duration: 0.45 }}
                    >
                      <span className="benefit-row-icon">
                        <Icon size={16} />
                      </span>
                      <div>
                        <p className="font-bold text-[color:var(--souq-deep)]">{item.title}</p>
                        <p className="mt-0.5 text-sm text-[color:var(--souq-text-muted)]">{item.body}</p>
                      </div>
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          </motion.div>

          <motion.div
            className="benefit-panel benefit-panel-shopper"
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.7, delay: 0.08 }}
          >
            <div className="benefit-panel-media">
              <Image src="/images/project-coffee.jpg" alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              <div className="benefit-panel-media-veil benefit-panel-media-veil-gold" />
              <div className="benefit-panel-media-label benefit-panel-media-label-gold">
                <ShoppingBag size={16} />
                {t.shopperTitle}
              </div>
            </div>
            <div className="benefit-panel-body">
              <p className="text-sm text-[color:var(--souq-text-muted)]">{t.shopperSub}</p>
              <ul className="mt-4 space-y-3">
                {shopper.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.li
                      key={item.title}
                      className="benefit-row"
                      initial={{ opacity: 0, y: 14 }}
                      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                      transition={{ delay: 0.1 + 0.06 * i, duration: 0.45 }}
                    >
                      <span className="benefit-row-icon benefit-row-icon-gold">
                        <Icon size={16} />
                      </span>
                      <div>
                        <p className="font-bold text-[color:var(--souq-deep)]">{item.title}</p>
                        <p className="mt-0.5 text-sm text-[color:var(--souq-text-muted)]">{item.body}</p>
                      </div>
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
