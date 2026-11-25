"use client";

import { useEffect } from "react";
import type { Locale } from "@/i18n/config";
import { dirFor } from "@/i18n/config";

export function LocaleHtml({ locale }: { locale: Locale }) {
  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = dirFor(locale);
  }, [locale]);
  return null;
}
