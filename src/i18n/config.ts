export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ar";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export const copy: Record<Locale, { brand: string; soon: string }> = {
  ar: { brand: "سوق بوينت", soon: "قريباً" },
  en: { brand: "Souq Point", soon: "Coming Soon" },
};
