import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { Hero } from "@/components/Hero";
import { Counters } from "@/components/Counters";
import { Partners } from "@/components/Partners";
import { OfferBanner } from "@/components/OfferBanner";
import { Reveal } from "@/components/Reveal";
import { SectionDecor } from "@/components/SectionDecor";
import { SuccessLink } from "@/components/landing/SuccessLink";

const AdvancedFeatures = dynamic(() =>
  import("@/components/AdvancedFeatures").then((m) => m.AdvancedFeatures),
);
const ContactInfo = dynamic(() =>
  import("@/components/landing/ContactInfo").then((m) => m.ContactInfo),
);
const DualBenefits = dynamic(() =>
  import("@/components/DualBenefits").then((m) => m.DualBenefits),
);
const DashboardFeatures = dynamic(() =>
  import("@/components/DashboardFeatures").then((m) => m.DashboardFeatures),
);
const CursorTour = dynamic(() =>
  import("@/components/landing/CursorTour").then((m) => m.CursorTour),
);
const BentoBuild = dynamic(() =>
  import("@/components/landing/BentoBuild").then((m) => m.BentoBuild),
);
const ProcessDraw = dynamic(() =>
  import("@/components/landing/ProcessDraw").then((m) => m.ProcessDraw),
);
const BeforeAfter = dynamic(() =>
  import("@/components/landing/BeforeAfter").then((m) => m.BeforeAfter),
);
const UsVsThem = dynamic(() =>
  import("@/components/landing/UsVsThem").then((m) => m.UsVsThem),
);
const ServicesSwipe = dynamic(() =>
  import("@/components/ServicesSwipe").then((m) => m.ServicesSwipe),
);
const ProjectPortfolio = dynamic(() =>
  import("@/components/ProjectPortfolio").then((m) => m.ProjectPortfolio),
);
const MarketplaceExtras = dynamic(() =>
  import("@/components/MarketplaceExtras").then((m) => m.MarketplaceExtras),
);
const Pricing = dynamic(() => import("@/components/Pricing").then((m) => m.Pricing));
const Reviews = dynamic(() => import("@/components/Reviews").then((m) => m.Reviews));
const InviteForm = dynamic(() => import("@/components/InviteForm").then((m) => m.InviteForm));
const FAQ = dynamic(() => import("@/components/FAQ").then((m) => m.FAQ));

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getDict(locale);

  return (
    <>
      <Hero locale={locale} />
      <Counters locale={locale} />
      <OfferBanner locale={locale} />
      <AdvancedFeatures locale={locale} />
      <ContactInfo locale={locale} />
      <Partners locale={locale} />
      <DualBenefits locale={locale} />
      <DashboardFeatures locale={locale} />
      <CursorTour locale={locale} />
      <BentoBuild locale={locale} />
      <ProcessDraw locale={locale} />
      <BeforeAfter locale={locale} />
      <UsVsThem locale={locale} />

      <section className="souq-section services-preview-section">
        <div className="souq-container relative z-[1]">
          <Reveal>
            <div className="services-preview-head mb-7">
              <div className="section-head max-w-2xl">
                <p className="souq-eyebrow">{t.brand}</p>
                <h2 className="souq-title !text-[clamp(1.7rem,3.5vw,2.4rem)]">{t.servicesPreviewTitle}</h2>
                <p className="souq-lead">{t.servicesPreviewBody}</p>
              </div>
              <SuccessLink href={`/${locale}/services`} className="btn btn-primary btn-shine services-preview-cta" successLabel={t.clickSuccess}>
                {t.servicesPreviewCta}
                <ArrowUpRight size={16} />
              </SuccessLink>
            </div>
          </Reveal>
          <ServicesSwipe locale={locale} limit={6} />
        </div>
      </section>

      <ProjectPortfolio locale={locale} />

      <Pricing locale={locale} />
      <MarketplaceExtras locale={locale} />
      <Reviews locale={locale} />
      <OfferBanner locale={locale} />

      <section className="souq-section invite-section">
        <SectionDecor tone="deep" />
        <div className="souq-container relative z-[1]">
          <div className="invite-shell">
            <div className="invite-media">
              <Image
                src="/images/flow-onboarding.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                quality={65}
                className="object-cover"
              />
              <div className="invite-media-veil" />
              <div className="invite-media-copy">
                <p className="text-sm font-bold text-[color:var(--souq-gold-soft)]">{t.brand}</p>
                <p className="mt-2 font-display text-2xl font-bold text-white">{t.contactFlowTitle}</p>
              </div>
            </div>
            <div className="invite-form-wrap">
              <Reveal>
                <p className="souq-eyebrow">{t.contactPreviewTitle}</p>
                <h2 className="souq-title !text-[clamp(1.6rem,3.4vw,2.3rem)]">{t.contactFlowTitle}</h2>
                <p className="souq-lead mb-6">{t.contactPreviewBody}</p>
              </Reveal>
              <InviteForm locale={locale} />
            </div>
          </div>
        </div>
      </section>

      <FAQ locale={locale} />

      <section className="souq-section cta-band-section">
        <div className="souq-container">
          <Reveal>
            <div className="cta-band">
              <SectionDecor tone="gold" />
              <div className="relative z-[1] mx-auto max-w-2xl text-center">
                <p className="souq-eyebrow justify-center">{t.brand}</p>
                <h2 className="souq-title !mt-2 !text-[clamp(1.8rem,3.8vw,2.7rem)]">{t.contactPreviewTitle}</h2>
                <p className="mx-auto souq-lead">{t.contactPreviewBody}</p>
                <div className="btn-row mt-8 justify-center">
                  <SuccessLink href={`/${locale}/contact`} className="btn btn-primary btn-shine" successLabel={t.clickSuccess}>
                    {t.ctaRequestInvite}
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
