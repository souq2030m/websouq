"use client";

import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { SectionIconView, useSectionConfig } from "@/lib/storeCustomizer";
import { CustomizableSection } from "./CustomizableSection";
import { Reveal } from "./Reveal";
import { ServicesSwipe } from "./ServicesSwipe";
import { SuccessLink } from "./landing/SuccessLink";

export function ServicesSection({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const { section } = useSectionConfig("services");
  const title = section.customTitle || t.servicesPreviewTitle;
  const body = section.customSubtitle || t.servicesPreviewBody;

  return (
    <CustomizableSection sectionId="services" locale={locale}>
      <section className="souq-section services-preview-section">
        <div className="souq-container relative z-[1]">
          <Reveal>
            <div className="services-preview-head mb-7">
              <div className="section-head max-w-2xl">
                <p className="souq-eyebrow flex items-center gap-2">
                  <SectionIconView name={section.icon} size={15} style={{ color: "var(--souq-gold)" }} />
                  <span>{t.brand}</span>
                </p>
                <h2 className="souq-title !text-[clamp(1.7rem,3.5vw,2.4rem)]">{title}</h2>
                <p className="souq-lead">{body}</p>
              </div>
              <SuccessLink
                href={`/${locale}/services`}
                className="btn btn-dark btn-shine services-preview-cta"
                successLabel={t.clickSuccess}
              >
                {t.servicesPreviewCta}
                <ArrowUpRight size={16} />
              </SuccessLink>
            </div>
          </Reveal>
          <ServicesSwipe locale={locale} limit={6} />
        </div>
      </section>
    </CustomizableSection>
  );
}
