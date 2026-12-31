import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { copy, isLocale, locales } from "@/i18n/config";
import { siteConfig } from "@/lib/env";

type Props = { params: Promise<{ locale: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { brand, soon } = copy[locale];
  return {
    metadataBase: new URL(siteConfig.siteUrl),
    title: `${brand} | ${soon}`,
    description: `${brand} | ${soon}`,
    alternates: { canonical: `/${locale}`, languages: { ar: "/ar", en: "/en" } },
    icons: { icon: "/favicon.svg" },
  };
}

const css =
  "body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fff;color:#0B1F35;font-family:system-ui,sans-serif}" +
  "h1{margin:0;padding:24px;font-size:clamp(28px,5vw,44px);text-align:center}";

export default async function LocaleLayout({ children, params }: Props & { children: React.ReactNode }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <head>
        <style>{css}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
