"use client";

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
import { onboardingUrl } from "@/lib/env";
import { useSectionConfig } from "@/lib/storeCustomizer";
import { HoverRevealImageCard, ModernSweepCard } from "./MotionPrimitives";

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

const serviceImages = [
  "/images/souq-hero-flagship.webp",
  "/images/souq-ai-studio.webp",
  "/images/souq-gifts.webp",
  "/images/souq-onboarding.webp",
  "/images/souq-coffee.webp",
  "/images/souq-auto.webp",
  "/images/souq-ai-studio.webp",
  "/images/souq-hero-flagship.webp",
];

export function ServicesSwipe({ locale, limit }: { locale: Locale; limit?: number }) {
  const t = getDict(locale);
  const isAr = locale === "ar";
  const trackRef = useRef<HTMLDivElement>(null);
  const { section, motionStyle } = useSectionConfig("services");
  const noMotion = motionStyle === "minimal";
  const installHref = onboardingUrl();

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

  if (section.layout === "layout2") {
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => {
          const Icon = icons[i] ?? ShoppingBag;
          const n = String(i + 1).padStart(2, "0");
          if (i === 0) {
            return (
              <div key={item.title} className="sm:col-span-2">
                <HoverRevealImageCard
                  src={section.galleryImages?.[0] || section.image || serviceImages[0]}
                  alt={item.title}
                  kicker={n}
                  title={item.title}
                  body={item.body}
                  actionLabel={isAr ? "تثبيت متجرك" : "Install Store"}
                  href={installHref}
                  external
                  aspectClass="min-h-[290px] h-full"
                  badge={
                    <span
                      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-lg"
                      style={{ background: "var(--souq-primary)" }}
                    >
                      <Icon size={19} style={{ color: "var(--souq-accent-soft)" }} />
                    </span>
                  }
                />
              </div>
            );
          }

          return (
            <ModernSweepCard
              key={item.title}
              variant={i % 3 === 2 ? "mist" : "white"}
              delay={Math.min(i * 0.05, 0.2)}
              disabled={noMotion}
              className="p-7"
            >
              <div className="flex items-center justify-between">
                <span
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl"
                  style={{
                    background: "var(--souq-primary)",
                    color: "var(--souq-accent-soft)",
                  }}
                >
                  <Icon size={19} />
                </span>
                <span
                  className="font-display text-sm font-black tabular-nums"
                  style={{ color: "var(--souq-gold)" }}
                >
                  {n}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-extrabold text-[color:var(--souq-primary)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--souq-text-muted)]">
                {item.body}
              </p>
            </ModernSweepCard>
          );
        })}
      </div>
    );
  }

  if (section.layout === "layout3") {
    return (
      <div className="grid gap-4">
        {items.map((item, i) => {
          const Icon = icons[i] ?? ShoppingBag;
          const n = String(i + 1).padStart(2, "0");
          return (
            <ModernSweepCard
              key={item.title}
              variant={i === 0 ? "navy" : "white"}
              delay={Math.min(i * 0.04, 0.16)}
              disabled={noMotion}
              className="flex flex-wrap items-center gap-5 p-6"
            >
              <span
                className="font-display text-sm font-black tabular-nums"
                style={{ color: i === 0 ? "var(--souq-gold-soft)" : "var(--souq-gold)" }}
              >
                {n}
              </span>
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
                style={{
                  background: i === 0 ? "rgba(124,200,206,0.18)" : "var(--souq-mist)",
                  color: i === 0 ? "var(--souq-accent-soft)" : "var(--souq-primary)",
                }}
              >
                <Icon size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <h3
                  className={`font-display text-base font-extrabold ${
                    i === 0 ? "text-white" : "text-[color:var(--souq-primary)]"
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-1 text-sm ${
                    i === 0 ? "text-white/80" : "text-[color:var(--souq-text-muted)]"
                  }`}
                >
                  {item.body}
                </p>
              </div>
            </ModernSweepCard>
          );
        })}
      </div>
    );
  }

  return (
    <div className="services-swipe">
      <p className="services-swipe-hint">
        <span className="services-swipe-hint-bar" aria-hidden />
        {t.swipeHint}
      </p>

      <div ref={trackRef} className="swipe-track" tabIndex={0}>
        {items.map((item, i) => {
          const Icon = icons[i] ?? ShoppingBag;
          const n = String(i + 1).padStart(2, "0");
          const img =
            section.galleryImages?.[i] ||
            (i === 0 && section.image ? section.image : serviceImages[i % serviceImages.length]);
          return (
            <div key={item.title} className="w-[290px] shrink-0 sm:w-[320px]">
              <HoverRevealImageCard
                src={img}
                alt={item.title}
                kicker={n}
                title={item.title}
                body={item.body}
                actionLabel={isAr ? "تثبيت المتجر" : "Install Store"}
                href={installHref}
                external
                aspectClass="aspect-[3/3.6]"
                badge={
                  <>
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-lg backdrop-blur-md"
                      style={{
                        background:
                          i % 2 === 0
                            ? "color-mix(in oklab, var(--souq-primary) 86%, transparent)"
                            : "var(--souq-gold)",
                      }}
                    >
                      <Icon
                        size={19}
                        style={{ color: i % 2 === 0 ? "var(--souq-accent-soft)" : "#ffffff" }}
                      />
                    </span>
                    <span className="font-display text-xs font-black tabular-nums text-white/90">
                      {n}
                    </span>
                  </>
                }
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
