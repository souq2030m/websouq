import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { partnerBrands } from "@/lib/brandAssets";
import { siteConfig } from "@/lib/env";
import { TopBar } from "@/components/TopBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LocaleHtml } from "@/components/LocaleHtml";
import { ViewportStage } from "@/components/ViewportStage";
import { RouteTransition } from "@/components/RouteTransition";
import { BackToTop } from "@/components/BackToTop";
import { AiChatBot } from "@/components/AiChatBot";
import { StoreCustomizerStudio } from "@/components/StoreCustomizerStudio";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const locale = raw as Locale;
  const t = getDict(locale);
  const isAr = locale === "ar";
  const title = isAr
    ? "منصة سوق — ذكاء اصطناعي، تجارة اجتماعية، ومدفوعات وشحن سعودية"
    : "Souq Platform — AI media, social commerce, Saudi payments & shipping";
  const description = isAr
    ? "منصة سوق: لوحة الماستر، متاجر معزولة، استوديو التصميم بالذكاء الاصطناعي، واتساب والتجارة الاجتماعية، العروض الموسمية، مدى وتابي وتمارا وسمسا وأرامكس وأكثر — تسجيل عبر دعوة فقط."
    : "Souq Platform: Master Admin, isolated stores, AI Design Studio, WhatsApp & social commerce, seasonal offers, Mada, Tabby, Tamara, SMSA, Aramex and more — invite-only onboarding.";
  const keywords = isAr
    ? [
        "منصة سوق",
        "تجارة إلكترونية السعودية",
        "مدى",
        "تابي",
        "تمارا",
        "سمسا",
        "أرامكس",
        "متجر إلكتروني",
        "استوديو التصميم بالذكاء الاصطناعي",
        "واتساب طلبات",
      ]
    : [
        "Souq Platform",
        "Saudi ecommerce SaaS",
        "Mada",
        "Tabby",
        "Tamara",
        "SMSA",
        "Aramex",
        "multi-store ecommerce",
        "AI Design Studio",
        "WhatsApp commerce",
      ];

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: `/${locale}`,
      languages: { ar: "/ar", en: "/en" },
    },
    openGraph: {
      title,
      description,
      url: `${siteConfig.siteUrl}/${locale}`,
      locale: isAr ? "ar_SA" : "en_US",
      siteName: t.brand,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    other: {
      "ai-content-declaration": "human-reviewed product marketing for Souq Platform",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getDict(locale);
  const isAr = locale === "ar";
  const base = siteConfig.siteUrl.replace(/\/$/, "");

  const payNames = partnerBrands
    .filter((p) => p.kind === "pay")
    .map((p) => (isAr ? p.ar : p.en));
  const shipNames = partnerBrands
    .filter((p) => p.kind === "ship")
    .map((p) => (isAr ? p.ar : p.en));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${base}/#organization`,
        name: isAr ? "منصة سوق" : "Souq Platform",
        url: `${base}/${locale}`,
        logo: `${base}/logos/souq-mark.svg`,
        description: t.heroSub,
        areaServed: { "@type": "Country", name: isAr ? "المملكة العربية السعودية" : "Saudi Arabia" },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: siteConfig.leadEmail,
          availableLanguage: ["ar", "en"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        url: `${base}/${locale}`,
        name: isAr ? "منصة سوق" : "Souq Platform",
        inLanguage: isAr ? "ar-SA" : "en-US",
        publisher: { "@id": `${base}/#organization` },
        potentialAction: {
          "@type": "CommunicateAction",
          name: isAr ? "طلب دعوة" : "Request invite",
          target: `${base}/${locale}/contact`,
        },
      },
      {
        "@type": "SoftwareApplication",
        name: isAr ? "منصة سوق" : "Souq Platform",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: t.heroSub,
        featureList: [
          ...(isAr
            ? ["استوديو التصميم بالذكاء الاصطناعي", "التجارة الاجتماعية وواتساب", "العروض الموسمية"]
            : ["AI Design Studio", "Social commerce & WhatsApp", "Seasonal offers"]),
          ...payNames.slice(0, 8),
          ...shipNames,
        ],
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "SAR",
          description: isAr ? "تسجيل عبر دعوة فقط" : "Invite-only onboarding",
        },
        url: `${base}/${locale}`,
      },
      {
        "@type": "FAQPage",
        "@id": `${base}/${locale}/#faq`,
        mainEntity: [
          { q: t.faq1q, a: t.faq1a },
          { q: t.faq2q, a: t.faq2a },
          { q: t.faq3q, a: t.faq3a },
          { q: t.faq4q, a: t.faq4a },
          { q: t.faq5q, a: t.faq5a },
          { q: t.faq6q, a: t.faq6a },
        ].map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <>
      <LocaleHtml locale={locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ViewportStage locale={locale}>
        <TopBar locale={locale} />
        <Header locale={locale} />
        <main>
          <RouteTransition>{children}</RouteTransition>
        </main>
        <Footer locale={locale} />
      </ViewportStage>
      <StoreCustomizerStudio locale={locale} />
      <BackToTop locale={locale} />
      <AiChatBot locale={locale} />
      <span className="sr-only">{t.brand}</span>
    </>
  );
}
