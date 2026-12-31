"use client";

import dynamic from "next/dynamic";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { onboardingUrl } from "@/lib/env";
import { useStoreCustomizer, type HomeBlock } from "@/lib/storeCustomizer";
import { Counters } from "./Counters";
import { CustomizableSection } from "./CustomizableSection";
import { Hero } from "./Hero";
import { Reveal } from "./Reveal";
import { SectionDecor } from "./SectionDecor";
import { SuccessLink } from "./landing/SuccessLink";
import { ThemesComingSoon } from "./landing/ThemesComingSoon";

// Code-split all below-the-fold landing sections so initial JS hydration is ultra-fast!
const AgencyShowcaseSection = dynamic(
  () => import("./AgencyShowcaseSection").then((m) => m.AgencyShowcaseSection),
);
const OfferBanner = dynamic(() => import("./OfferBanner").then((m) => m.OfferBanner));
const AdvancedFeatures = dynamic(
  () => import("./AdvancedFeatures").then((m) => m.AdvancedFeatures),
);
const ContactInfo = dynamic(() =>
  import("./landing/ContactInfo").then((m) => m.ContactInfo),
);
const Partners = dynamic(() => import("./Partners").then((m) => m.Partners));
const DualBenefits = dynamic(() => import("./DualBenefits").then((m) => m.DualBenefits));
const DashboardFeatures = dynamic(
  () => import("./DashboardFeatures").then((m) => m.DashboardFeatures),
);
const CursorTour = dynamic(() =>
  import("./landing/CursorTour").then((m) => m.CursorTour),
);
const BentoBuild = dynamic(() =>
  import("./landing/BentoBuild").then((m) => m.BentoBuild),
);
const ProcessDraw = dynamic(() =>
  import("./landing/ProcessDraw").then((m) => m.ProcessDraw),
);
const BeforeAfter = dynamic(() =>
  import("./landing/BeforeAfter").then((m) => m.BeforeAfter),
);
const UsVsThem = dynamic(() => import("./landing/UsVsThem").then((m) => m.UsVsThem));
const ServicesSection = dynamic(
  () => import("./ServicesSection").then((m) => m.ServicesSection),
);
const ProjectPortfolio = dynamic(
  () => import("./ProjectPortfolio").then((m) => m.ProjectPortfolio),
);
const Pricing = dynamic(() => import("./Pricing").then((m) => m.Pricing));
const BlogSection = dynamic(() => import("./BlogSection").then((m) => m.BlogSection));
const MarketplaceExtras = dynamic(
  () => import("./MarketplaceExtras").then((m) => m.MarketplaceExtras),
);
const Reviews = dynamic(() => import("./Reviews").then((m) => m.Reviews));
const InviteSection = dynamic(() => import("./InviteSection").then((m) => m.InviteSection));
const FAQ = dynamic(() => import("./FAQ").then((m) => m.FAQ));

function renderHomeBlock(
  block: HomeBlock,
  locale: Locale,
  isDuplicate: boolean,
) {
  switch (block.sectionId) {
    case "hero":
      return <Hero locale={locale} />;
    case "counters":
      return <Counters locale={locale} />;
    case "categories":
      return (
        <CustomizableSection sectionId="categories" locale={locale}>
          <ThemesComingSoon locale={locale} />
        </CustomizableSection>
      );
    case "agencyShowcase":
      return <AgencyShowcaseSection locale={locale} />;
    case "offerBanner":
      return <OfferBanner locale={locale} />;
    case "advancedFeatures":
      return <AdvancedFeatures locale={locale} />;
    case "contactInfo":
      return (
        <CustomizableSection
          sectionId="contactInfo"
          locale={locale}
          blockKey={block.key}
          isDuplicate={isDuplicate}
        >
          <ContactInfo locale={locale} />
        </CustomizableSection>
      );
    case "partners":
      return <Partners locale={locale} />;
    case "dualBenefits":
      return <DualBenefits locale={locale} />;
    case "dashboardFeatures":
      return <DashboardFeatures locale={locale} />;
    case "cursorTour":
      return (
        <CustomizableSection
          sectionId="cursorTour"
          locale={locale}
          blockKey={block.key}
          isDuplicate={isDuplicate}
        >
          <CursorTour locale={locale} />
        </CustomizableSection>
      );
    case "bentoBuild":
      return (
        <CustomizableSection
          sectionId="bentoBuild"
          locale={locale}
          blockKey={block.key}
          isDuplicate={isDuplicate}
        >
          <BentoBuild locale={locale} />
        </CustomizableSection>
      );
    case "processDraw":
      return (
        <CustomizableSection
          sectionId="processDraw"
          locale={locale}
          blockKey={block.key}
          isDuplicate={isDuplicate}
        >
          <ProcessDraw locale={locale} />
        </CustomizableSection>
      );
    case "beforeAfter":
      return (
        <CustomizableSection
          sectionId="beforeAfter"
          locale={locale}
          blockKey={block.key}
          isDuplicate={isDuplicate}
        >
          <BeforeAfter locale={locale} />
        </CustomizableSection>
      );
    case "usVsThem":
      return (
        <CustomizableSection
          sectionId="usVsThem"
          locale={locale}
          blockKey={block.key}
          isDuplicate={isDuplicate}
        >
          <UsVsThem locale={locale} />
        </CustomizableSection>
      );
    case "services":
      return <ServicesSection locale={locale} />;
    case "portfolio":
      return <ProjectPortfolio locale={locale} />;
    case "pricing":
      return <Pricing locale={locale} />;
    case "blog":
      return <BlogSection locale={locale} />;
    case "marketplaceExtras":
      return (
        <CustomizableSection
          sectionId="marketplaceExtras"
          locale={locale}
          blockKey={block.key}
          isDuplicate={isDuplicate}
        >
          <MarketplaceExtras locale={locale} />
        </CustomizableSection>
      );
    case "reviews":
      return <Reviews locale={locale} />;
    case "invite":
      return <InviteSection locale={locale} />;
    case "faq":
      return <FAQ locale={locale} />;
    default:
      return null;
  }
}

export function HomeSectionsRenderer({ locale }: { locale: Locale }) {
  const { config, adminMode } = useStoreCustomizer();
  const t = getDict(locale);
  const installHref = onboardingUrl();

  const seenCount = new Map<string, number>();

  return (
    <>
      {config.homeBlocks.map((block) => {
        const count = seenCount.get(block.sectionId) ?? 0;
        seenCount.set(block.sectionId, count + 1);
        const isDuplicate = count > 0;

        // Skip sections hidden in Customizer (when not editing as SuperAdmin)
        if (!adminMode && config.sections[block.sectionId]?.visible === false) {
          return null;
        }

        return (
          <div key={block.key} data-block-key={block.key}>
            {renderHomeBlock(block, locale, isDuplicate)}
          </div>
        );
      })}

      {/* Final Conversion CTA Band */}
      <section className="souq-section cta-band-section">
        <div className="souq-container">
          <Reveal>
            <div className="sp-sweep-card sp-sweep-card-navy relative overflow-hidden p-10 text-center sm:p-14">
              <SectionDecor tone="gold" />
              <div className="relative z-[1] mx-auto max-w-2xl text-center">
                <p className="text-xs font-extrabold uppercase tracking-widest text-[color:var(--souq-gold-soft)]">
                  {t.brand}
                </p>
                <h2 className="font-display mt-3 text-[clamp(1.9rem,4vw,2.9rem)] font-black leading-tight text-white [text-wrap:balance]">
                  {t.contactPreviewTitle}
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-white/80">
                  {t.contactPreviewBody}
                </p>
                <div className="btn-row mt-8 justify-center">
                  <a
                    href={installHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold btn-shine"
                  >
                    {locale === "ar" ? "تثبيت متجرك الآن" : "Install Your Store Now"}
                  </a>
                  <SuccessLink
                    href={`/${locale}/themes`}
                    className="btn btn-light"
                    successLabel={t.clickSuccess}
                  >
                    {locale === "ar" ? "استعرض الثيمات والقطاعات" : "Browse All Themes"}
                  </SuccessLink>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
