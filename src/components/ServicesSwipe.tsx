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
import { Reveal } from "./Reveal";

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

const tones = ["deep", "accent", "gold", "mid", "accent", "deep", "mid", "gold"] as const;

export function ServicesSwipe({ locale, limit }: { locale: Locale; limit?: number }) {
  const t = getDict(locale);
  const trackRef = useRef<HTMLDivElement>(null);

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
    <div className="services-swipe">
      <p className="services-swipe-hint">
        <span className="services-swipe-hint-bar" aria-hidden />
        {t.swipeHint}
      </p>

      <div ref={trackRef} className="swipe-track" tabIndex={0}>
        {items.map((item, i) => {
          const Icon = icons[i] ?? ShoppingBag;
          const tone = tones[i % tones.length];
          const n = String(i + 1).padStart(2, "0");
          return (
            <Reveal key={item.title} delay={Math.min(i * 0.04, 0.16)} y={12}>
              <article className={`swipe-tile swipe-tone-${tone}`}>
                <div className="swipe-tile-top">
                  <span className="swipe-tile-icon" aria-hidden>
                    <Icon size={20} strokeWidth={2.1} />
                  </span>
                  <span className="swipe-tile-index">{n}</span>
                </div>
                <h3 className="swipe-tile-title">{item.title}</h3>
                <p className="swipe-tile-body">{item.body}</p>
                <span className="swipe-tile-accent" aria-hidden />
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
