"use client";

import { AnimatePresence, motion } from "motion/react";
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
import { useState } from "react";
import type { Locale } from "@/i18n/config";
import { easeOutExpo } from "@/lib/motion";
import { getDict } from "@/i18n/dictionary";
import { SectionIconView, useSectionConfig } from "@/lib/storeCustomizer";
import { CustomizableSection } from "./CustomizableSection";
import { FullBleedMedia, ModernSweepCard } from "./MotionPrimitives";
import { SectionDecor } from "./SectionDecor";

export function DualBenefits({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const { section, motionStyle } = useSectionConfig("dualBenefits");
  const noMotion = motionStyle === "minimal";
  const [activeAudience, setActiveAudience] = useState<"owner" | "shopper">("owner");
  const title = section.customTitle || t.benefitsTitle;
  const sub = section.customSubtitle || t.benefitsSub;
  const ownerImg = section.galleryImages?.[0] || section.image || "/images/souq-onboarding.webp";
  const shopperImg = section.galleryImages?.[1] || "/images/souq-coffee.webp";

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
    <CustomizableSection sectionId="dualBenefits" locale={locale}>
      <section className="souq-section benefits-section">
        <SectionDecor tone="mist" />
        <div className="souq-container relative z-[1]">
          <div className="section-head section-head-center mx-auto mb-10 max-w-3xl">
            <p className="souq-eyebrow flex items-center justify-center gap-2">
              <SectionIconView name={section.icon} size={15} style={{ color: "var(--souq-gold)" }} />
              <span>{t.benefitsEyebrow}</span>
            </p>
            <h2 className="souq-title">{title}</h2>
            <p className="mx-auto souq-lead">{sub}</p>
          </div>

          {section.layout === "layout1" ? (
            <div className="grid gap-7 lg:grid-cols-2">
              <ModernSweepCard variant="white" disabled={noMotion} className="group overflow-hidden">
                <FullBleedMedia
                  src={ownerImg}
                  alt={t.ownerTitle}
                  aspectClass="aspect-[16/9]"
                  direction="up"
                  disabled={noMotion}
                  scrim="bottom"
                >
                  <div className="flex h-full items-end p-6">
                    <div
                      className="inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-extrabold text-white backdrop-blur-md"
                      style={{
                        background: "color-mix(in oklab, var(--souq-primary) 88%, transparent)",
                      }}
                    >
                      <Store size={15} style={{ color: "var(--souq-accent-soft)" }} />
                      <span>{t.ownerTitle}</span>
                    </div>
                  </div>
                </FullBleedMedia>
                <div className="p-7">
                  <p className="text-sm text-[color:var(--souq-text-muted)]">{t.ownerSub}</p>
                  <ul className="mt-5 space-y-4">
                    {owner.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.title} className="flex items-start gap-3.5">
                          <span
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                            style={{ background: "var(--souq-mist)", color: "var(--souq-primary)" }}
                          >
                            <Icon size={16} />
                          </span>
                          <div>
                            <p className="font-bold text-[color:var(--souq-primary)]">{item.title}</p>
                            <p className="mt-0.5 text-sm text-[color:var(--souq-text-muted)]">
                              {item.body}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </ModernSweepCard>

              <ModernSweepCard variant="white" delay={0.08} disabled={noMotion} className="group overflow-hidden">
                <FullBleedMedia
                  src={shopperImg}
                  alt={t.shopperTitle}
                  aspectClass="aspect-[16/9]"
                  direction="up"
                  delay={0.08}
                  disabled={noMotion}
                  scrim="bottom"
                >
                  <div className="flex h-full items-end p-6">
                    <div
                      className="inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-extrabold text-white shadow-md"
                      style={{ background: "var(--souq-gold)" }}
                    >
                      <ShoppingBag size={15} />
                      <span>{t.shopperTitle}</span>
                    </div>
                  </div>
                </FullBleedMedia>
                <div className="p-7">
                  <p className="text-sm text-[color:var(--souq-text-muted)]">{t.shopperSub}</p>
                  <ul className="mt-5 space-y-4">
                    {shopper.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.title} className="flex items-start gap-3.5">
                          <span
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                            style={{
                              background: "color-mix(in oklab, var(--souq-gold) 15%, white)",
                              color: "var(--souq-gold)",
                            }}
                          >
                            <Icon size={16} />
                          </span>
                          <div>
                            <p className="font-bold text-[color:var(--souq-primary)]">{item.title}</p>
                            <p className="mt-0.5 text-sm text-[color:var(--souq-text-muted)]">
                              {item.body}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </ModernSweepCard>
            </div>
          ) : null}

          {section.layout === "layout2" ? (
            <div>
              <div className="mb-8 flex justify-center">
                <div className="inline-flex rounded-2xl bg-white p-1.5 shadow-[0_14px_34px_-16px_rgba(17,46,77,0.18)]">
                  <button
                    type="button"
                    onClick={() => setActiveAudience("owner")}
                    className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-extrabold transition ${
                      activeAudience === "owner"
                        ? "bg-[var(--souq-primary)] text-white shadow-md"
                        : "text-[color:var(--souq-primary)] hover:bg-[var(--souq-mist)]"
                    }`}
                  >
                    <Store size={15} />
                    {t.ownerTitle}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveAudience("shopper")}
                    className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-extrabold transition ${
                      activeAudience === "shopper"
                        ? "bg-[var(--souq-primary)] text-white shadow-md"
                        : "text-[color:var(--souq-primary)] hover:bg-[var(--souq-mist)]"
                    }`}
                  >
                    <ShoppingBag size={15} />
                    {t.shopperTitle}
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeAudience}
                  initial={noMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={noMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.36, ease: easeOutExpo }}
                  className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {(activeAudience === "owner" ? owner : shopper).map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <ModernSweepCard
                        key={item.title}
                        variant={idx === 0 ? "navy" : "white"}
                        delay={idx * 0.05}
                        disabled={noMotion}
                        className="p-7"
                      >
                        <span
                          className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl"
                          style={{
                            background: idx === 0 ? "rgba(124,200,206,0.2)" : "var(--souq-mist)",
                            color: idx === 0 ? "var(--souq-accent-soft)" : "var(--souq-primary)",
                          }}
                        >
                          <Icon size={19} />
                        </span>
                        <h3 className={`font-display text-lg font-extrabold ${idx === 0 ? "text-white" : "text-[color:var(--souq-primary)]"}`}>
                          {item.title}
                        </h3>
                        <p className={`mt-2 text-sm leading-relaxed ${idx === 0 ? "text-white/80" : "text-[color:var(--souq-text-muted)]"}`}>
                          {item.body}
                        </p>
                      </ModernSweepCard>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          ) : null}

          {section.layout === "layout3" ? (
            <div className="grid gap-7 lg:grid-cols-2">
              {[
                { heading: t.ownerTitle, subtext: t.ownerSub, list: owner, variant: "white" as const, accent: "var(--souq-primary)" },
                { heading: t.shopperTitle, subtext: t.shopperSub, list: shopper, variant: "navy" as const, accent: "var(--souq-gold-soft)" },
              ].map((group) => (
                <ModernSweepCard
                  key={group.heading}
                  variant={group.variant}
                  disabled={noMotion}
                  className="p-8"
                >
                  <h3 className={`font-display text-2xl font-black ${group.variant === "navy" ? "text-white" : "text-[color:var(--souq-primary)]"}`}>
                    {group.heading}
                  </h3>
                  <p className={`mt-1.5 text-sm ${group.variant === "navy" ? "text-white/75" : "text-[color:var(--souq-text-muted)]"}`}>
                    {group.subtext}
                  </p>
                  <ol className="mt-6 space-y-4">
                    {group.list.map((item, idx) => (
                      <li
                        key={item.title}
                        className={`flex gap-4 rounded-2xl p-4 ${
                          group.variant === "navy" ? "bg-white/[0.06]" : "bg-[var(--souq-mist)]"
                        }`}
                      >
                        <span
                          className="font-display text-sm font-black tabular-nums"
                          style={{ color: group.accent }}
                        >
                          0{idx + 1}
                        </span>
                        <div>
                          <p className={`font-bold ${group.variant === "navy" ? "text-white" : "text-[color:var(--souq-primary)]"}`}>
                            {item.title}
                          </p>
                          <p className={`mt-0.5 text-sm ${group.variant === "navy" ? "text-white/75" : "text-[color:var(--souq-text-muted)]"}`}>
                            {item.body}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </ModernSweepCard>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </CustomizableSection>
  );
}
