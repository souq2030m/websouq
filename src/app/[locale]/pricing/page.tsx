import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { PageHero } from "@/components/PageHero";
import { Pricing } from "@/components/Pricing";
import { MarketplaceExtras } from "@/components/MarketplaceExtras";
import { FAQ } from "@/components/FAQ";
import { OfferBanner } from "@/components/OfferBanner";

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getDict(locale);

  return (
    <>
      <PageHero
        locale={locale}
        pageId="pricing"
        title={t.pricingPageTitle}
        subtitle={t.pricingPageSub}
        eyebrow={t.brand}
        image="/images/souq-parallax-growth.webp"
        breadcrumbLabel={t.navPricing}
      />
      <OfferBanner locale={locale} />
      <Pricing locale={locale} />
      <MarketplaceExtras locale={locale} />
      <FAQ locale={locale} />
    </>
  );
}
