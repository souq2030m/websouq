"use client";

import Link from "next/link";
import { Download, Headphones, Phone, SlidersHorizontal, Sparkles } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { onboardingUrl, siteConfig } from "@/lib/env";
import { useStoreCustomizer } from "@/lib/storeCustomizer";

export function TopBar({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const isAr = locale === "ar";
  const { config, adminMode, setDrawerOpen, setActiveTab } = useStoreCustomizer();
  const { topbar, system } = config;

  if (!topbar.visible) return null;

  const displayPhone = system.phoneNumber?.trim() || siteConfig.contactPhone;
  const phoneTel = displayPhone.replace(/\s/g, "");
  const promoText = isAr
    ? topbar.promoTextAr?.trim() || t.topbarTrial
    : topbar.promoTextEn?.trim() || t.topbarTrial;

  return (
    <div className="topbar-shell">
      <div
        className="topbar-promo"
        style={{
          background: topbar.bgColor || undefined,
          color: topbar.textColor || undefined,
        }}
      >
        <div className="souq-container topbar-promo-inner">
          <ul className="topbar-links" aria-label={t.brand}>
            <li>
              <Sparkles size={13} aria-hidden />
              <span>{promoText}</span>
            </li>
            <li>
              <a
                href={onboardingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                style={topbar.textColor ? { color: topbar.textColor } : undefined}
              >
                <Download size={13} aria-hidden />
                <span>{isAr ? "تثبيت المتجر الآن" : "Install Store"}</span>
              </a>
            </li>
            <li>
              <Link
                href={`/${locale}/contact`}
                prefetch
                style={topbar.textColor ? { color: topbar.textColor } : undefined}
              >
                <Headphones size={13} aria-hidden />
                <span>{t.topbarSupport}</span>
              </Link>
            </li>
          </ul>

          <div className="topbar-promo-actions">
            {adminMode ? (
              <button
                type="button"
                onClick={() => {
                  setActiveTab("sections");
                  setDrawerOpen(true);
                }}
                className="topbar-customize-btn"
              >
                <SlidersHorizontal size={12} />
                <span>{isAr ? "تخصيص المتجر" : "Customize Store"}</span>
              </button>
            ) : null}
            <a
              href={`tel:${phoneTel}`}
              className="topbar-phone"
              dir="ltr"
              aria-label={t.infoPhoneLabel}
              style={topbar.textColor ? { color: topbar.textColor } : undefined}
            >
              <Phone size={13} />
              <span className="hidden sm:inline">{displayPhone}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
