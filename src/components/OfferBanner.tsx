"use client";

import { ArrowUpRight, Check } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { SectionIconView, useSectionConfig } from "@/lib/storeCustomizer";
import { CustomizableSection } from "./CustomizableSection";
import { FullBleedMedia, ModernSweepCard } from "./MotionPrimitives";
import { SuccessLink } from "./landing/SuccessLink";

export function OfferBanner({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const { section, motionStyle } = useSectionConfig("offerBanner");
  const noMotion = motionStyle === "minimal";
  const title = section.customTitle || t.offerTitle;
  const body = section.customSubtitle || t.offerBody;
  const img = section.image || "/images/souq-ai-studio.webp";
  const perks = [t.offerPerk1, t.offerPerk2, t.offerPerk3];

  return (
    <CustomizableSection sectionId="offerBanner" locale={locale}>
      {section.layout === "layout1" ? (
        <section className="souq-section !py-10">
          <div className="souq-container">
            <ModernSweepCard
              variant="navy"
              disabled={noMotion}
              className="grid overflow-hidden lg:grid-cols-[1.18fr_0.82fr]"
            >
              <div className="relative z-10 flex flex-col justify-center p-8 sm:p-11">
                <div className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[color:var(--souq-gold-soft)]">
                  <SectionIconView name={section.icon} size={15} />
                  <span>{t.offerBadge}</span>
                </div>
                <h2 className="font-display text-2xl font-black leading-tight text-white sm:text-4xl [text-wrap:balance]">
                  {title}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                  {body}
                </p>
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-bold text-white/90">
                  {perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2">
                      <Check size={14} style={{ color: "var(--souq-accent-soft)" }} />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <SuccessLink
                    href={`/${locale}/contact`}
                    className="btn btn-gold btn-shine"
                    successLabel={t.clickSuccess}
                  >
                    {t.offerCta}
                    <ArrowUpRight size={16} />
                  </SuccessLink>
                  <SuccessLink
                    href={`/${locale}/pricing`}
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-white/12 px-5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                    successLabel={t.clickSuccess}
                  >
                    {t.offerSecondary}
                  </SuccessLink>
                </div>
              </div>

              <FullBleedMedia
                src={img}
                alt={title}
                aspectClass="min-h-[260px] lg:min-h-full"
                direction="right"
                disabled={noMotion}
                scrim="subtle"
              />
            </ModernSweepCard>
          </div>
        </section>
      ) : null}

      {section.layout === "layout2" ? (
        <section className="souq-section !py-10">
          <div className="souq-container">
            <ModernSweepCard
              variant="white"
              disabled={noMotion}
              className="grid overflow-hidden lg:grid-cols-[0.95fr_1.05fr]"
            >
              <FullBleedMedia
                src={img}
                alt={title}
                aspectClass="min-h-[280px] lg:min-h-full"
                direction="left"
                disabled={noMotion}
                scrim="none"
              />
              <div className="flex flex-col justify-center p-8 sm:p-11">
                <p
                  className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider"
                  style={{ color: "var(--souq-gold)" }}
                >
                  <SectionIconView name={section.icon} size={15} />
                  <span>{t.offerBadge}</span>
                </p>
                <h2 className="mt-3 font-display text-2xl font-black text-[color:var(--souq-primary)] sm:text-3xl">
                  {title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[color:var(--souq-text-muted)]">
                  {body}
                </p>
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-[color:var(--souq-primary)]">
                  {perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-1.5">
                      <Check size={14} style={{ color: "var(--souq-accent)" }} />
                      {perk}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-3">
                  <SuccessLink href={`/${locale}/contact`} className="btn btn-dark" successLabel={t.clickSuccess}>
                    {t.offerCta}
                    <ArrowUpRight size={16} />
                  </SuccessLink>
                  <SuccessLink href={`/${locale}/pricing`} className="btn btn-ghost" successLabel={t.clickSuccess}>
                    {t.offerSecondary}
                  </SuccessLink>
                </div>
              </div>
            </ModernSweepCard>
          </div>
        </section>
      ) : null}

      {section.layout === "layout3" ? (
        <section className="souq-section !py-6">
          <div className="souq-container">
            <ModernSweepCard
              variant="mist"
              disabled={noMotion}
              className="flex flex-wrap items-center justify-between gap-5 px-7 py-6"
              style={{
                background:
                  "linear-gradient(108deg, color-mix(in oklab, var(--souq-gold) 16%, white) 0%, #ffffff 55%, var(--souq-mist) 100%)",
              }}
            >
              <div className="flex items-center gap-4">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-md"
                  style={{ background: "var(--souq-primary)" }}
                >
                  <SectionIconView name={section.icon} size={20} style={{ color: "var(--souq-accent-soft)" }} />
                </span>
                <div>
                  <p className="font-display text-lg font-extrabold text-[color:var(--souq-primary)]">
                    {title}
                  </p>
                  <p className="mt-0.5 text-xs text-[color:var(--souq-text-muted)]">{body}</p>
                </div>
              </div>
              <SuccessLink href={`/${locale}/contact`} className="btn btn-dark !h-11 !text-xs" successLabel={t.clickSuccess}>
                {t.offerCta}
                <ArrowUpRight size={14} />
              </SuccessLink>
            </ModernSweepCard>
          </div>
        </section>
      ) : null}
    </CustomizableSection>
  );
}
