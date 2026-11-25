import type { Locale } from "@/i18n/config";

/** Merchant stores live on Souq — tones map to global theme CSS variables. */
export const clientBrands = [
  {
    key: "hadaya",
    ar: "متجر هدايا",
    en: "Hadaya",
    wordAr: "هدايا",
    wordEn: "Hadaya",
    tone: "accent" as const,
    thumb: "/images/project-gifts.jpg",
  },
  {
    key: "hibrew",
    ar: "هاي برو",
    en: "HiBrew",
    wordAr: "هاي برو",
    wordEn: "HiBrew",
    tone: "gold" as const,
    thumb: "/images/project-coffee.jpg",
  },
  {
    key: "alsaeedi",
    ar: "السعيدي",
    en: "Al-Saeedi",
    wordAr: "السعيدي",
    wordEn: "Al-Saeedi",
    tone: "primary" as const,
    thumb: "/images/project-auto.jpg",
  },
] as const;

export type ClientBrandKey = (typeof clientBrands)[number]["key"];
export type BrandTone = "accent" | "gold" | "primary" | "mid";

export const toneToCssVar: Record<BrandTone, string> = {
  accent: "var(--souq-accent)",
  gold: "var(--souq-gold)",
  primary: "var(--souq-primary)",
  mid: "var(--souq-mid)",
};

/** Real payment & shipping logos (optimized WebP in /public/logos). */
export const partnerBrands = [
  { key: "mada", ar: "مدى", en: "Mada", kind: "pay" as const, logo: "/logos/pay/mada.webp" },
  { key: "visa", ar: "فيزا", en: "Visa", kind: "pay" as const, logo: "/logos/pay/visa.webp" },
  { key: "applepay", ar: "آبل باي", en: "Apple Pay", kind: "pay" as const, logo: "/logos/pay/apple-pay.webp" },
  { key: "googlepay", ar: "جوجل باي", en: "Google Pay", kind: "pay" as const, logo: "/logos/pay/google-pay.webp" },
  { key: "samsungpay", ar: "سامسونج باي", en: "Samsung Pay", kind: "pay" as const, logo: "/logos/pay/samsung-pay.webp" },
  { key: "stcpay", ar: "إس تي سي باي", en: "STC Pay", kind: "pay" as const, logo: "/logos/pay/stc-pay.webp" },
  { key: "tabby", ar: "تابي", en: "Tabby", kind: "pay" as const, logo: "/logos/pay/tabby.webp" },
  { key: "tamara", ar: "تمارا", en: "Tamara", kind: "pay" as const, logo: "/logos/pay/tamara.webp" },
  { key: "emkan", ar: "إمكان", en: "Emkan", kind: "pay" as const, logo: "/logos/pay/emkan.webp" },
  { key: "paypal", ar: "باي بال", en: "PayPal", kind: "pay" as const, logo: "/logos/pay/paypal.webp" },
  { key: "madfoat", ar: "مدفوعاتكم", en: "MadfoatCom", kind: "pay" as const, logo: "/logos/pay/madfoat.webp" },
  { key: "mispay", ar: "ميس باي", en: "MIS Pay", kind: "pay" as const, logo: "/logos/pay/mis-pay.webp" },
  { key: "banktransfer", ar: "تحويل بنكي", en: "Bank Transfer", kind: "pay" as const, logo: "/logos/pay/bank-transfer.webp" },
  { key: "wallet", ar: "محفظة العميل", en: "Customer Wallet", kind: "pay" as const, logo: "/logos/pay/customer-wallet.webp" },
  { key: "smsa", ar: "سمسا", en: "SMSA", kind: "ship" as const, logo: "/logos/ship/smsa.webp" },
  { key: "aramex", ar: "أرامكس", en: "Aramex", kind: "ship" as const, logo: "/logos/ship/aramex.webp" },
  { key: "redbox", ar: "رد بوكس", en: "RedBox", kind: "ship" as const, logo: "/logos/ship/redbox.webp" },
  { key: "aymakan", ar: "أي مكان", en: "AyMakan", kind: "ship" as const, logo: "/logos/ship/aymakan.webp" },
  { key: "dhl", ar: "دي إتش إل", en: "DHL Express", kind: "ship" as const, logo: "/logos/ship/dhl.webp" },
  { key: "jtexpress", ar: "جيه آند تي", en: "J&T Express", kind: "ship" as const, logo: "/logos/ship/jt-express.webp" },
] as const;

export type PartnerBrandKey = (typeof partnerBrands)[number]["key"];

export function clientLabel(key: ClientBrandKey, locale: Locale) {
  const row = clientBrands.find((c) => c.key === key)!;
  return locale === "ar" ? row.ar : row.en;
}

export function partnerLabel(key: PartnerBrandKey, locale: Locale) {
  const row = partnerBrands.find((p) => p.key === key)!;
  return locale === "ar" ? row.ar : row.en;
}

export function partnerLogoSrc(key: PartnerBrandKey) {
  return partnerBrands.find((p) => p.key === key)!.logo;
}

/** SEO-friendly alt text for partner logos */
export function partnerLogoAlt(key: PartnerBrandKey, locale: Locale) {
  const row = partnerBrands.find((p) => p.key === key)!;
  const name = locale === "ar" ? row.ar : row.en;
  if (locale === "ar") {
    return row.kind === "pay"
      ? `شعار طريقة الدفع ${name} على منصة سوق`
      : `شعار شركة الشحن ${name} على منصة سوق`;
  }
  return row.kind === "pay"
    ? `${name} payment logo on Souq Platform`
    : `${name} shipping logo on Souq Platform`;
}

/** @deprecated use clientBrands */
export const clientLogos = clientBrands.map(({ key, ar, en, tone }) => ({
  key,
  ar,
  en,
  color: toneToCssVar[tone === "accent" ? "accent" : tone === "gold" ? "gold" : "primary"],
}));

export const partnerLogos = partnerBrands.map(({ key, ar, en }) => ({ key, ar, en }));
