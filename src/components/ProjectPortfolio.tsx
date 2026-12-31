"use client";

import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { SectionIconView, useSectionConfig } from "@/lib/storeCustomizer";
import { CustomizableSection } from "./CustomizableSection";
import {
  FullBleedMedia,
  HoverRevealImageCard,
  ModernSweepCard,
} from "./MotionPrimitives";

type Props = {
  locale: Locale;
  showHeader?: boolean;
  limit?: number;
};

export function ProjectPortfolio({ locale, showHeader = true, limit }: Props) {
  const t = getDict(locale);
  const isAr = locale === "ar";
  const { section, motionStyle } = useSectionConfig("portfolio");
  const noMotion = motionStyle === "minimal";
  const title = section.customTitle || t.portfolioTitle;
  const sub = section.customSubtitle || t.portfolioSub;

  const projects = [
    {
      id: "showcase-gifts",
      img: section.galleryImages?.[0] || section.image || "/images/souq-gifts.webp",
      name: isAr ? t.project1NameAr : t.project1Name,
      cat: t.project1Cat,
      body: t.project1Body,
      tag: t.portfolioLive,
    },
    {
      id: "showcase-coffee",
      img: section.galleryImages?.[1] || "/images/souq-coffee.webp",
      name: isAr ? t.project2NameAr : t.project2Name,
      cat: t.project2Cat,
      body: t.project2Body,
      tag: t.portfolioLive,
    },
    {
      id: "showcase-auto",
      img: section.galleryImages?.[2] || "/images/souq-auto.webp",
      name: isAr ? t.project3NameAr : t.project3Name,
      cat: t.project3Cat,
      body: t.project3Body,
      tag: t.portfolioLive,
    },
  ].slice(0, limit ?? 3);

  return (
    <CustomizableSection sectionId="portfolio" locale={locale}>
      <section className="souq-section portfolio-section">
        <div className="souq-container">
          {showHeader ? (
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div className="section-head max-w-2xl">
                <p className="souq-eyebrow flex items-center gap-2">
                  <SectionIconView
                    name={section.icon}
                    size={15}
                    style={{ color: "var(--souq-gold)" }}
                  />
                  <span>{t.portfolioEyebrow}</span>
                </p>
                <h2 className="souq-title !text-[clamp(1.75rem,3.6vw,2.65rem)]">{title}</h2>
                <p className="souq-lead">{sub}</p>
              </div>
            </div>
          ) : null}

          {section.layout === "layout3" ? (
            <div className="space-y-6">
              {projects.map((p, i) => (
                <ModernSweepCard
                  key={p.id}
                  variant={i === 1 ? "navy" : "white"}
                  delay={0.08 * i}
                  disabled={noMotion}
                  className="group overflow-hidden"
                >
                  <div className="grid items-stretch md:grid-cols-[1.05fr_0.95fr]">
                    <FullBleedMedia
                      src={p.img}
                      alt={p.name}
                      aspectClass="aspect-[16/10] md:min-h-[290px] md:h-full md:aspect-auto"
                      direction={i % 2 === 0 ? "left" : "right"}
                      disabled={noMotion}
                      scrim="bottom"
                    >
                      <div className="flex h-full items-end p-5">
                        <span
                          className="rounded-full px-3.5 py-1.5 text-[11px] font-extrabold text-white backdrop-blur-md"
                          style={{
                            background:
                              "color-mix(in oklab, var(--souq-primary) 86%, transparent)",
                          }}
                        >
                          {p.tag}
                        </span>
                      </div>
                    </FullBleedMedia>
                    <div className="flex flex-col justify-center p-8 sm:p-10">
                      <p
                        className="text-xs font-extrabold uppercase tracking-wider"
                        style={{
                          color: i === 1 ? "var(--souq-gold-soft)" : "var(--souq-gold)",
                        }}
                      >
                        {p.cat}
                      </p>
                      <h3
                        className={`mt-2 font-display text-2xl font-black sm:text-3xl ${
                          i === 1 ? "text-white" : "text-[color:var(--souq-primary)]"
                        }`}
                      >
                        {p.name}
                      </h3>
                      <p
                        className={`mt-3 text-sm leading-relaxed ${
                          i === 1 ? "text-white/80" : "text-[color:var(--souq-text-muted)]"
                        }`}
                      >
                        {p.body}
                      </p>
                    </div>
                  </div>
                </ModernSweepCard>
              ))}
            </div>
          ) : (
            <div
              className={
                section.layout === "layout2"
                  ? "grid gap-6 md:grid-cols-3"
                  : "grid gap-6 lg:grid-cols-12"
              }
            >
              {projects.map((p, i) => {
                const featuredSpan =
                  section.layout === "layout1" && i === 0
                    ? "lg:col-span-6"
                    : section.layout === "layout1"
                      ? "lg:col-span-3"
                      : "";
                return (
                  <div key={p.id} className={featuredSpan}>
                    <HoverRevealImageCard
                      src={p.img}
                      alt={p.name}
                      kicker={p.cat}
                      title={p.name}
                      body={p.body}
                      aspectClass="min-h-[380px] h-full"
                      badge={
                        <span
                          className="rounded-full px-3.5 py-1.5 text-[11px] font-extrabold text-white backdrop-blur-md"
                          style={{
                            background:
                              "color-mix(in oklab, var(--souq-primary) 84%, transparent)",
                          }}
                        >
                          {p.tag}
                        </span>
                      }
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </CustomizableSection>
  );
}
