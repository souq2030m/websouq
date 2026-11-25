"use client";

import { Headphones, LayoutDashboard, Phone, Sparkles } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { platformUrl, siteConfig } from "@/lib/env";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function TopBar({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const phoneTel = siteConfig.contactPhone.replace(/\s/g, "");

  return (
    <div className="topbar-shell">
      <div className="topbar-promo">
        <div className="souq-container topbar-promo-inner">
          <ul className="topbar-links" aria-label={t.brand}>
            <li>
              <Sparkles size={13} aria-hidden />
              <span>{t.topbarTrial}</span>
            </li>
            <li>
              <a href={platformUrl(siteConfig.storeLoginPath)}>
                <LayoutDashboard size={13} aria-hidden />
                <span>{t.topbarPanel}</span>
              </a>
            </li>
            <li>
              <a href={`/${locale}/contact`}>
                <Headphones size={13} aria-hidden />
                <span>{t.topbarSupport}</span>
              </a>
            </li>
          </ul>

          <div className="topbar-promo-actions">
            <a href={`tel:${phoneTel}`} className="topbar-phone" dir="ltr" aria-label={t.infoPhoneLabel}>
              <Phone size={13} />
              <span className="hidden sm:inline">{siteConfig.contactPhone}</span>
            </a>
            <LanguageSwitcher locale={locale} />
          </div>
        </div>
      </div>
    </div>
  );
}
