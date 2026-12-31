"use client";

import { Bot, Share2, Tags } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { onboardingUrl } from "@/lib/env";
import { getAdvancedFeatures } from "@/lib/platformFeatures";
import { SectionIconView, useSectionConfig } from "@/lib/storeCustomizer";
import { CustomizableSection } from "./CustomizableSection";
import {
  FullBleedMedia,
  HoverRevealImageCard,
  ModernSweepCard,
} from "./MotionPrimitives";
import { Reveal } from "./Reveal";

export function AdvancedFeatures({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const isAr = locale === "ar";
  const items = getAdvancedFeatures(locale);
  const { section, motionStyle } = useSectionConfig("advancedFeatures");
  const noMotion = motionStyle === "minimal";
  const title = section.customTitle || t.advancedTitle;
  const sub = section.customSubtitle || t.advancedSub;
  const primaryImg = section.image || "/images/souq-ai-studio.webp";
  const installHref = onboardingUrl();

  const highlights = [
    {
      icon: Bot,
      title: t.heroCardAiTitle,
      body: t.heroCardAiBody,
      img: section.galleryImages?.[0] || primaryImg,
    },
    {
      icon: Share2,
      title: t.heroCardSocialTitle,
      body: t.heroCardSocialBody,
      img: section.galleryImages?.[1] || "/images/souq-onboarding.webp",
    },
    {
      icon: Tags,
      title: t.heroCardOffersTitle,
      body: t.heroCardOffersBody,
      img: section.galleryImages?.[2] || "/images/souq-gifts.webp",
    },
  ];

  return (
    <CustomizableSection sectionId="advancedFeatures" locale={locale}>
      <section id="advanced" className="souq-section advanced-section">
        <div className="souq-container relative z-[1]">
          <Reveal>
            <div className="section-head">
              <p className="souq-eyebrow flex items-center gap-2">
                <SectionIconView name={section.icon} size={15} style={{ color: "var(--souq-gold)" }} />
                <span>{t.advancedEyebrow}</span>
              </p>
              <h2 className="souq-title !text-[clamp(1.8rem,3.8vw,2.75rem)]">{title}</h2>
              <p className="souq-lead !text-[color:var(--souq-text-muted)]">{sub}</p>
            </div>
          </Reveal>

          {section.layout === "layout1" ? (
            <>
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {highlights.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <HoverRevealImageCard
                      key={item.title}
                      src={item.img}
                      alt={item.title}
                      kicker={`0${i + 1} · ${t.advancedEyebrow}`}
                      title={item.title}
                      body={item.body}
                      actionLabel={isAr ? "تثبيت المتجر" : "Install Store"}
                      href={installHref}
                      external
                      aspectClass="aspect-[4/3.6]"
                      badge={
                        <span
                          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-lg"
                          style={{
                            background: i === 1 ? "var(--souq-gold)" : "var(--souq-primary)",
                          }}
                        >
                          <Icon
                            size={19}
                            style={{ color: i === 1 ? "#ffffff" : "var(--souq-accent-soft)" }}
                          />
                        </span>
                      }
                    />
                  );
                })}
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {items.map((item, i) => (
                  <ModernSweepCard
                    key={item.title}
                    variant={i % 4 === 0 ? "mist" : "white"}
                    delay={Math.min(i * 0.04, 0.2)}
                    disabled={noMotion}
                    className="p-6"
                  >
                    {item.tag ? (
                      <span
                        className="text-xs font-extrabold uppercase tracking-wide"
                        style={{ color: "var(--souq-gold)" }}
                      >
                        {item.tag}
                      </span>
                    ) : null}
                    <h3 className="mt-1.5 font-display text-lg font-extrabold text-[color:var(--souq-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--souq-text-muted)]">
                      {item.body}
                    </p>
                  </ModernSweepCard>
                ))}
              </div>
            </>
          ) : null}

          {section.layout === "layout2" ? (
            <div className="mt-10 grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <HoverRevealImageCard
                  src={primaryImg}
                  alt={highlights[0].title}
                  kicker={`01 · ${t.advancedEyebrow}`}
                  title={highlights[0].title}
                  body={highlights[0].body}
                  actionLabel={isAr ? "ابدأ الآن" : "Install Now"}
                  href={installHref}
                  external
                  aspectClass="min-h-[380px] h-full"
                  badge={
                    <span
                      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-lg"
                      style={{ background: "var(--souq-primary)" }}
                    >
                      <Bot size={19} style={{ color: "var(--souq-accent-soft)" }} />
                    </span>
                  }
                />
              </div>

              <div className="grid gap-6 lg:col-span-5">
                {highlights.slice(1).map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <ModernSweepCard
                      key={item.title}
                      variant={idx === 0 ? "navy" : "white"}
                      delay={0.08 * (idx + 1)}
                      disabled={noMotion}
                      className="flex flex-col justify-between p-7"
                    >
                      <span
                        className="inline-flex h-11 w-11 items-center justify-center rounded-2xl"
                        style={{
                          background: idx === 0 ? "rgba(124,200,206,0.18)" : "var(--souq-mist)",
                          color: idx === 0 ? "var(--souq-accent-soft)" : "var(--souq-primary)",
                        }}
                      >
                        <Icon size={19} />
                      </span>
                      <div className="mt-5">
                        <h3
                          className={`font-display text-xl font-extrabold ${
                            idx === 0 ? "text-white" : "text-[color:var(--souq-primary)]"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p
                          className={`mt-2 text-sm leading-relaxed ${
                            idx === 0 ? "text-white/80" : "text-[color:var(--souq-text-muted)]"
                          }`}
                        >
                          {item.body}
                        </p>
                      </div>
                    </ModernSweepCard>
                  );
                })}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-4">
                {items.map((item, i) => (
                  <ModernSweepCard
                    key={item.title}
                    variant="mist"
                    delay={Math.min(i * 0.04, 0.16)}
                    disabled={noMotion}
                    className="p-5"
                  >
                    <h4 className="font-display text-base font-extrabold text-[color:var(--souq-primary)]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[color:var(--souq-text-muted)]">
                      {item.body}
                    </p>
                  </ModernSweepCard>
                ))}
              </div>
            </div>
          ) : null}

          {section.layout === "layout3" ? (
            <div className="mt-10 space-y-6">
              {highlights.map((item, i) => {
                const Icon = item.icon;
                return (
                  <ModernSweepCard
                    key={item.title}
                    variant={i === 1 ? "navy" : "white"}
                    delay={i * 0.08}
                    disabled={noMotion}
                    className="grid items-stretch overflow-hidden md:grid-cols-2"
                  >
                    <div className={i % 2 === 1 ? "md:order-2" : ""}>
                      <FullBleedMedia
                        src={item.img}
                        alt={item.title}
                        aspectClass="aspect-[16/10] md:h-full md:aspect-auto min-h-[260px]"
                        direction={i % 2 === 0 ? "left" : "right"}
                        disabled={noMotion}
                        scrim="subtle"
                      />
                    </div>
                    <div
                      className={`flex flex-col justify-center p-8 sm:p-10 ${
                        i % 2 === 1 ? "md:order-1" : ""
                      }`}
                    >
                      <span
                        className="inline-flex h-12 w-12 items-center justify-center rounded-2xl"
                        style={{
                          background: i === 1 ? "rgba(197,168,110,0.22)" : "var(--souq-mist)",
                          color: i === 1 ? "var(--souq-gold-soft)" : "var(--souq-primary)",
                        }}
                      >
                        <Icon size={21} />
                      </span>
                      <p
                        className="mt-4 text-xs font-extrabold uppercase tracking-wider"
                        style={{ color: i === 1 ? "var(--souq-gold-soft)" : "var(--souq-gold)" }}
                      >
                        0{i + 1} · {t.advancedEyebrow}
                      </p>
                      <h3
                        className={`mt-1.5 font-display text-2xl font-black sm:text-3xl ${
                          i === 1 ? "text-white" : "text-[color:var(--souq-primary)]"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`mt-3 text-sm leading-relaxed sm:text-base ${
                          i === 1 ? "text-white/80" : "text-[color:var(--souq-text-muted)]"
                        }`}
                      >
                        {item.body}
                      </p>
                    </div>
                  </ModernSweepCard>
                );
              })}
            </div>
          ) : null}
        </div>
      </section>
    </CustomizableSection>
  );
}
