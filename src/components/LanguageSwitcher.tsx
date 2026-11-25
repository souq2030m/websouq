"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const t = getDict(locale);
  const nextLocale = locale === "ar" ? "en" : "ar";
  const segments = pathname.split("/");
  segments[1] = nextLocale;
  const href = segments.join("/") || `/${nextLocale}`;

  return (
    <Link href={href} className="lang-switch" hrefLang={nextLocale}>
      <Languages size={15} />
      <span>{t.langSwitch}</span>
    </Link>
  );
}
