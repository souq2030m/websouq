import type { Metadata } from "next";
import { ThemeStyle } from "@/components/ThemeStyle";
import { BootSplash } from "@/components/BootSplash";
import { fontVariables } from "@/lib/fonts";
import { siteConfig } from "@/lib/env";
import "./globals.css";

const siteUrl = siteConfig.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "منصة سوق | Souq Platform — AI, Social & Multi-Store Commerce",
    template: "%s | منصة سوق",
  },
  description:
    "منصة سوق للتجارة متعددة المتاجر: لوحة الماستر، استوديو التصميم بالذكاء الاصطناعي، التجارة الاجتماعية وواتساب، العروض الموسمية، المدفوعات والشحن. Souq multi-store SaaS with AI Design Studio, social commerce, offers, payments and shipping.",
  applicationName: "Souq Platform",
  keywords: [
    "منصة سوق",
    "سوق",
    "Souq Platform",
    "متجر إلكتروني",
    "تجارة إلكترونية",
    "استوديو التصميم بالذكاء الاصطناعي",
    "واتساب طلبات",
    "عروض رمضان",
    "عروض العيد",
    "مدى",
    "تابي",
    "تمارا",
    "multi-store ecommerce",
    "Saudi ecommerce SaaS",
    "AI Design Studio",
    "social commerce",
  ],
  authors: [{ name: "Souq Platform" }],
  creator: "Souq Platform",
  publisher: "Souq Platform",
  category: "ecommerce",
  alternates: {
    canonical: "/",
    languages: {
      ar: "/ar",
      en: "/en",
    },
  },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    alternateLocale: ["en_US"],
    url: siteUrl,
    siteName: "منصة سوق | Souq Platform",
    title: "منصة سوق — ذكاء اصطناعي · اجتماعي · عروض",
    description:
      "لوحة ماستر، متاجر معزولة، استوديو تصميم بالذكاء الاصطناعي، واتساب وتجارة اجتماعية، عروض موسمية، ومدفوعات وشحن جاهزة.",
  },
  twitter: {
    card: "summary_large_image",
    title: "منصة سوق | Souq Platform",
    description:
      "AI Design Studio, social commerce, seasonal offers, Master Admin, and isolated merchant stores.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={fontVariables} suppressHydrationWarning>
      <body className="souq-shell">
        <ThemeStyle />
        <BootSplash />
        {children}
      </body>
    </html>
  );
}
