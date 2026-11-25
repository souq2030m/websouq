"use client";

import Image from "next/image";
import { Bot, Share2, Sparkles, Tags } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { getAdvancedFeatures } from "@/lib/platformFeatures";
import { Reveal } from "./Reveal";

export function AdvancedFeatures({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const items = getAdvancedFeatures(locale);

  const highlights = [
    {
      icon: Bot,
      title: t.heroCardAiTitle,
      body: t.heroCardAiBody,
      img: "/images/hero-souq-office.jpg",
      tone: "ai",
    },
    {
      icon: Share2,
      title: t.heroCardSocialTitle,
      body: t.heroCardSocialBody,
      img: "/images/flow-onboarding.jpg",
      tone: "social",
    },
    {
      icon: Tags,
      title: t.heroCardOffersTitle,
      body: t.heroCardOffersBody,
      img: "/images/project-gifts.jpg",
      tone: "offers",
    },
  ];

  return (
    <section id="advanced" className="souq-section advanced-section">
      <div className="souq-container relative z-[1]">
        <Reveal>
          <div className="section-head">
            <p className="souq-eyebrow">{t.advancedEyebrow}</p>
            <h2 className="souq-title !text-[clamp(1.75rem,3.8vw,2.55rem)]">{t.advancedTitle}</h2>
            <p className="souq-lead !text-[color:var(--souq-text)]">{t.advancedSub}</p>
          </div>
        </Reveal>

        <div className="advanced-highlight-grid mt-10">
          {highlights.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={Math.min(i * 0.05, 0.15)} y={16}>
                <article className={`advanced-highlight advanced-highlight-${item.tone}`}>
                  <div className="advanced-highlight-media">
                    <Image
                      src={item.img}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      quality={65}
                      className="object-cover"
                    />
                  </div>
                  <div className="advanced-highlight-body">
                    <span className="advanced-highlight-icon">
                      <Icon size={18} />
                    </span>
                    <h3 className="font-display text-lg font-bold text-[color:var(--souq-deep)]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--souq-text)]">{item.body}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={Math.min(i * 0.04, 0.16)} y={12}>
              <article className="feature-tile feature-tile-modern">
                {item.tag ? (
                  <span className="feature-tag">
                    <Sparkles size={11} />
                    {item.tag}
                  </span>
                ) : null}
                <h3 className="font-display text-lg font-bold text-[color:var(--souq-deep)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--souq-text-muted)]">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
