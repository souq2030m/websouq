"use client";

import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { clientBrands, clientLabel, partnerBrands, partnerLabel } from "@/lib/brandAssets";
import { SectionIconView, useSectionConfig } from "@/lib/storeCustomizer";
import { ClientStoreLogo } from "@/components/brand/BrandLogos";
import { LogoCarousel } from "@/components/LogoCarousel";
import { CustomizableSection } from "./CustomizableSection";
import { ModernSweepCard } from "./MotionPrimitives";
import { Reveal } from "./Reveal";

export function Partners({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const { section, motionStyle } = useSectionConfig("partners");
  const noMotion = motionStyle === "minimal";
  const title = section.customTitle || t.partnersTitle;
  const sub = section.customSubtitle || t.partnersSub;
  const isDark = section.layout === "layout3";

  return (
    <CustomizableSection sectionId="partners" locale={locale}>
      <section
        id="partners"
        className={`souq-section partners-section ${isDark ? "text-white" : ""}`}
        style={
          isDark
            ? {
                background:
                  "linear-gradient(155deg, var(--souq-deep) 0%, var(--souq-primary) 100%)",
              }
            : undefined
        }
      >
        <div className="souq-container space-y-10">
          <Reveal>
            <div className="section-head max-w-2xl">
              <p
                className="souq-eyebrow flex items-center gap-2"
                style={isDark ? { color: "var(--souq-gold-soft)" } : undefined}
              >
                <SectionIconView name={section.icon} size={15} style={{ color: "var(--souq-gold)" }} />
                <span>{t.partnersEyebrow}</span>
              </p>
              <h2
                className={`souq-title !mb-2 !text-[clamp(1.65rem,3.3vw,2.35rem)] ${
                  isDark ? "!text-white" : ""
                }`}
              >
                {title}
              </h2>
              <p className={`souq-lead !mt-0 ${isDark ? "!text-white/80" : ""}`}>{sub}</p>
            </div>
          </Reveal>

          <div>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
              <h3 className={`partners-block-title ${isDark ? "!text-white" : ""}`}>
                {t.clientsLogosTitle}
              </h3>
              <p
                className={`text-sm font-semibold ${
                  isDark ? "text-white/75" : "text-[color:var(--souq-text-muted)]"
                }`}
              >
                {t.clientsLiveHint}
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {clientBrands.map((c, idx) => (
                <ModernSweepCard
                  key={c.key}
                  variant={isDark ? "white" : "white"}
                  delay={idx * 0.07}
                  disabled={noMotion}
                  className="p-0"
                >
                  <div className="flex items-center gap-4 p-5 text-[color:var(--souq-primary)]">
                    <ClientStoreLogo
                      brandKey={c.key}
                      locale={locale}
                      size="md"
                      showThumb={false}
                      showWord={false}
                      layout="row"
                    />
                    <span className="flex flex-col">
                      <span className="font-display text-base font-extrabold text-[color:var(--souq-primary)]">
                        {clientLabel(c.key, locale)}
                      </span>
                      <span
                        className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold"
                        style={{ color: "var(--souq-gold)" }}
                      >
                        {t.heroLiveStatus}
                      </span>
                    </span>
                  </div>
                </ModernSweepCard>
              ))}
            </div>
          </div>

          {section.layout === "layout2" ? (
            <div className="space-y-4">
              <h3 className="partners-block-title">{t.partnersLogosTitle}</h3>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {partnerBrands.map((brand, idx) => (
                  <ModernSweepCard
                    key={brand.key}
                    variant="white"
                    delay={Math.min(idx * 0.03, 0.2)}
                    disabled={noMotion}
                    className="flex items-center justify-center rounded-[var(--radius-md)] px-4 py-4 text-center text-xs font-extrabold text-[color:var(--souq-primary)]"
                  >
                    {partnerLabel(brand.key, locale)}
                  </ModernSweepCard>
                ))}
              </div>
            </div>
          ) : (
            <div className="partners-rails">
              <h3 className={`partners-block-title ${isDark ? "!text-white" : ""}`}>
                {t.partnersLogosTitle}
              </h3>
              <LogoCarousel locale={locale} kind="pay" label={t.partnersPayLabel} />
              <LogoCarousel locale={locale} kind="ship" label={t.partnersShipLabel} />
            </div>
          )}
        </div>
      </section>
    </CustomizableSection>
  );
}
