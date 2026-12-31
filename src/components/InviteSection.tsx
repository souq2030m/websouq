"use client";

import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { SectionIconView, useSectionConfig } from "@/lib/storeCustomizer";
import { CustomizableSection } from "./CustomizableSection";
import { InviteForm } from "./InviteForm";
import { FullBleedMedia, ModernSweepCard } from "./MotionPrimitives";
import { Reveal } from "./Reveal";
import { SectionDecor } from "./SectionDecor";

export function InviteSection({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const { section, motionStyle } = useSectionConfig("invite");
  const noMotion = motionStyle === "minimal";
  const title = section.customTitle || t.contactFlowTitle;
  const sub = section.customSubtitle || t.contactPreviewBody;
  const media = section.image || "/images/souq-onboarding.webp";

  return (
    <CustomizableSection sectionId="invite" locale={locale}>
      <section className="souq-section invite-section">
        <SectionDecor tone="deep" />
        <div className="souq-container relative z-[1]">
          {section.layout === "layout1" ? (
            <ModernSweepCard
              variant="white"
              disabled={noMotion}
              className="grid overflow-hidden lg:grid-cols-[0.95fr_1.05fr]"
            >
              <FullBleedMedia
                src={media}
                alt={title}
                aspectClass="min-h-[320px] lg:min-h-full"
                direction="left"
                disabled={noMotion}
                scrim="bottom"
              >
                <div className="flex h-full flex-col justify-end p-8 text-white">
                  <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[color:var(--souq-gold-soft)]">
                    <SectionIconView name={section.icon} size={15} />
                    <span>{t.brand}</span>
                  </p>
                  <p className="mt-2 font-display text-2xl font-black leading-tight text-white sm:text-3xl">
                    {title}
                  </p>
                </div>
              </FullBleedMedia>
              <div className="p-8 sm:p-11">
                <Reveal>
                  <p className="souq-eyebrow">{t.contactPreviewTitle}</p>
                  <h2 className="souq-title !text-[clamp(1.65rem,3.4vw,2.4rem)]">{title}</h2>
                  <p className="souq-lead mb-6">{sub}</p>
                </Reveal>
                <InviteForm locale={locale} />
              </div>
            </ModernSweepCard>
          ) : null}

          {section.layout === "layout2" ? (
            <ModernSweepCard
              variant="white"
              disabled={noMotion}
              className="mx-auto max-w-2xl p-8 sm:p-11"
            >
              <p className="souq-eyebrow flex items-center justify-center gap-2">
                <SectionIconView name={section.icon} size={15} style={{ color: "var(--souq-gold)" }} />
                <span>{t.contactPreviewTitle}</span>
              </p>
              <h2 className="souq-title text-center !text-[clamp(1.65rem,3.4vw,2.4rem)]">{title}</h2>
              <p className="souq-lead mx-auto mb-7 text-center">{sub}</p>
              <InviteForm locale={locale} />
            </ModernSweepCard>
          ) : null}

          {section.layout === "layout3" ? (
            <ModernSweepCard
              variant="navy"
              disabled={noMotion}
              className="grid items-center gap-8 p-8 sm:p-11 lg:grid-cols-2"
            >
              <div className="text-white">
                <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[color:var(--souq-gold-soft)]">
                  <SectionIconView name={section.icon} size={15} />
                  <span>{t.contactPreviewTitle}</span>
                </p>
                <h2 className="mt-2 font-display text-3xl font-black text-white">{title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/80">{sub}</p>
                <FullBleedMedia
                  src={media}
                  alt={title}
                  aspectClass="mt-6 aspect-[16/9] rounded-[var(--radius-lg)]"
                  direction="up"
                  disabled={noMotion}
                  scrim="subtle"
                />
              </div>
              <div className="rounded-[var(--radius-lg)] bg-white p-7 text-[color:var(--souq-primary)] shadow-2xl">
                <InviteForm locale={locale} />
              </div>
            </ModernSweepCard>
          ) : null}
        </div>
      </section>
    </CustomizableSection>
  );
}
