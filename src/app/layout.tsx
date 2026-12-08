import type { Metadata } from "next";
import { ThemeStyle } from "@/components/ThemeStyle";
import { BootSplash } from "@/components/BootSplash";
import { StoreCustomizerProvider } from "@/lib/storeCustomizer";
import { fontVariables, GOOGLE_FONTS_STYLESHEET } from "@/lib/fonts";
import { siteConfig } from "@/lib/env";
import "./globals.css";

const siteUrl = siteConfig.siteUrl;

const INLINE_FONT_VARS = `:root{--font-tajawal:'Tajawal',system-ui,-apple-system,sans-serif;--font-outfit:'Outfit','Plus Jakarta Sans',system-ui,sans-serif;--font-jakarta:'Plus Jakarta Sans',system-ui,-apple-system,sans-serif;}`;

const INLINE_EXTENSION_GUARD = `(function(){if(typeof window==="undefined")return;function p(t){if(!t)return;try{var d=Object.getOwnPropertyDescriptor(t,"fetch");if(d&&d.configurable&&!d.writable&&!d.set){var f=typeof d.get==="function"?d.get.call(window):window.fetch;Object.defineProperty(t,"fetch",{configurable:true,enumerable:true,get:function(){return f},set:function(v){if(typeof v==="function")f=v}})}}catch(e){}}p(window);try{p(Object.getPrototypeOf(window))}catch(e){}try{var B=/^(bis_skin_checked|bis_register|bis_size|__processed_)/i;var origSet=Element.prototype.setAttribute;Element.prototype.setAttribute=function(k,v){if(typeof k==="string"&&B.test(k))return;return origSet.call(this,k,v)};function clean(root){if(!root||!root.querySelectorAll)return;var els=root.querySelectorAll("[bis_skin_checked],[bis_register]");for(var i=0;i<els.length;i++){els[i].removeAttribute("bis_skin_checked");els[i].removeAttribute("bis_register")}}clean(document);if(typeof MutationObserver==="function"){var mo=new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==="attributes"&&m.attributeName&&B.test(m.attributeName)&&m.target&&m.target.removeAttribute){m.target.removeAttribute(m.attributeName)}else if(m.addedNodes){for(var j=0;j<m.addedNodes.length;j++){var n=m.addedNodes[j];if(n&&n.nodeType===1){if(n.hasAttribute&&n.hasAttribute("bis_skin_checked"))n.removeAttribute("bis_skin_checked");if(n.hasAttribute&&n.hasAttribute("bis_register"))n.removeAttribute("bis_register");clean(n)}}}}});mo.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:["bis_skin_checked","bis_register"]})}}catch(e){}var R=/(?:chrome|moz|safari|safari-web)-extension:\\/\\/|requests\\.js|executors\\/200\\.js/i,F=/Cannot set property fetch of #<Window>/i;function s(v){return typeof v==="string"&&(R.test(v)||F.test(v))}window.addEventListener("error",function(e){if(s(e&&e.filename)||s(e&&e.message)||s(e&&e.error&&e.error.stack)){e.preventDefault();e.stopImmediatePropagation()}},true);window.addEventListener("unhandledrejection",function(e){var r=e&&e.reason;if(s(r&&r.stack)||s(r&&r.message)){e.preventDefault();e.stopImmediatePropagation()}},true)})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "سوق بوينت | Souq Point — AI, Social & Multi-Store Commerce",
    template: "%s | سوق بوينت",
  },
  description:
    "منصة سوق بوينت للتجارة متعددة المتاجر: لوحة الماستر، استوديو التصميم بالذكاء الاصطناعي، التجارة الاجتماعية وواتساب، العروض الموسمية، المدفوعات والشحن. Souq Point multi-store SaaS with AI Design Studio, social commerce, offers, payments and shipping.",
  applicationName: "Souq Point",
  keywords: [
    "سوق بوينت",
    "منصة سوق",
    "Souq Point",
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
  authors: [{ name: "Souq Point" }],
  creator: "Souq Point",
  publisher: "Souq Point",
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
    siteName: "سوق بوينت | Souq Point",
    title: "سوق بوينت — ذكاء اصطناعي · تجارة اجتماعية · عروض",
    description:
      "لوحة ماستر، متاجر معزولة، استوديو تصميم بالذكاء الاصطناعي، واتساب وتجارة اجتماعية، عروض موسمية، ومدفوعات وشحن جاهزة.",
  },
  twitter: {
    card: "summary_large_image",
    title: "سوق بوينت | Souq Point",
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={GOOGLE_FONTS_STYLESHEET} />
        <style dangerouslySetInnerHTML={{ __html: INLINE_FONT_VARS }} />
        {/* Synchronous first-paint guard so Chrome extension window.fetch assignments never throw */}
        <script dangerouslySetInnerHTML={{ __html: INLINE_EXTENSION_GUARD }} />
      </head>
      <body className="souq-shell" suppressHydrationWarning>
        <ThemeStyle />
        <StoreCustomizerProvider>
          <BootSplash />
          {children}
        </StoreCustomizerProvider>
      </body>
    </html>
  );
}
