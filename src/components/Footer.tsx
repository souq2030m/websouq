"use client";

import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { onboardingUrl } from "@/lib/env";
import { useSectionConfig, useStoreCustomizer } from "@/lib/storeCustomizer";
import { CustomizableSection } from "./CustomizableSection";
import { SouqLogo } from "./SouqLogo";
import { SocialLinks } from "./SocialLinks";

export function Footer({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const isAr = locale === "ar";
  const year = new Date().getFullYear();
  const installHref = onboardingUrl();
  const { section } = useSectionConfig("footer");
  const { config } = useStoreCustomizer();
  const sys = config.system;

  const waClean = (sys.whatsappNumber || "966500000000").replace(/[^0-9]/g, "");
  const waHref = `https://wa.me/${waClean}`;

  const nav = [
    { href: `/${locale}`, label: t.navHome },
    { href: `/${locale}/themes`, label: isAr ? "الثيمات والقطاعات" : "Themes & Categories" },
    { href: `/${locale}/pricing`, label: t.navPricing },
    { href: `/${locale}/blog`, label: isAr ? "المدونة والمقالات" : "Blog & Articles" },
    { href: `/${locale}/install-guide`, label: isAr ? "دليل التثبيت" : "Install Guide" },
    { href: `/${locale}/faq`, label: isAr ? "الأسئلة الشائعة" : "FAQ" },
    { href: `/${locale}/contact`, label: t.navContact },
  ];

  const policyLinks = [
    { href: `/${locale}/payment-terms`, label: isAr ? "شروط وأحكام الدفع" : "Payment Terms" },
    { href: `/${locale}/shipping-terms`, label: isAr ? "شروط وأحكام الشحن" : "Shipping Terms" },
    { href: `/${locale}/privacy-policy`, label: isAr ? "سياسة خصوصية العملاء" : "Privacy Policy" },
    {
      href: `/${locale}/return-refund-policy`,
      label: isAr ? "سياسة الإرجاع والاسترداد" : "Return & Refund Policy",
    },
    { href: `/${locale}/install-guide`, label: isAr ? "دليل التثبيت" : "Install Guide" },
    { href: `/${locale}/faq`, label: isAr ? "الأسئلة الشائعة" : "FAQ" },
  ];

  const isLightLayout = section.layout === "layout3";
  const isCenteredLayout = section.layout === "layout2";
  const footerHeading = section.customTitle || t.ctaOpenStore;
  const footerSub = section.customSubtitle || t.footerTagline;
  const copyrightText = isAr
    ? sys.footerCopyrightAr?.trim() || `© ${year} ${t.brand}. ${t.footerRights}`
    : sys.footerCopyrightEn?.trim() || `© ${year} ${t.brand}. ${t.footerRights}`;

  return (
    <CustomizableSection sectionId="footer" locale={locale}>
      <footer
        className={`site-footer ${isLightLayout ? "bg-[#F5F9FA] text-[#112E4D]" : "text-white"}`}
        style={
          section.bgColor
            ? { background: section.bgColor }
            : isLightLayout
              ? { background: "var(--souq-surface, #F5F9FA)" }
              : { background: "var(--souq-deep, #0B1F35)" }
        }
      >
        {isCenteredLayout ? (
          /* LAYOUT 2: Centered Editorial Footer */
          <div className="souq-container py-16 text-center">
            <div className="mx-auto flex max-w-2xl flex-col items-center">
              <Link href={`/${locale}`} className="inline-flex items-center">
                <SouqLogo size={44} withWordmark locale={locale} inverted />
              </Link>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80">
                {footerSub}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm font-bold text-white/85 transition hover:text-[color:var(--souq-accent-soft)]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={installHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold btn-shine inline-flex items-center gap-2"
                >
                  <span>{isAr ? "تثبيت متجرك الآن" : "Install Your Store"}</span>
                  <ArrowUpRight size={16} />
                </a>
                {sys.footerShowSocial ? <SocialLinks /> : null}
              </div>
            </div>
          </div>
        ) : (
          /* LAYOUT 1 (4-Col Luxury Navy) & LAYOUT 3 (4-Col Crisp Light Surface) */
          <div className="souq-container site-footer-main">
            <div className="site-footer-brand">
              <Link href={`/${locale}`} className="site-footer-logo">
                <SouqLogo
                  size={42}
                  withWordmark
                  locale={locale}
                  inverted={!isLightLayout}
                />
              </Link>
              <p
                className={`mt-3 text-sm leading-relaxed ${
                  isLightLayout ? "text-[#395570]" : "text-white/80"
                }`}
              >
                {footerSub}
              </p>
              {sys.footerShowSocial ? (
                <div className="site-footer-social">
                  <p
                    className="site-footer-label"
                    style={{
                      color: isLightLayout ? "var(--souq-gold)" : "var(--souq-gold-soft)",
                    }}
                  >
                    {t.footerSocial}
                  </p>
                  <SocialLinks />
                </div>
              ) : null}
            </div>

            <div className="site-footer-col">
              <h3
                className="site-footer-label"
                style={{
                  color: isLightLayout ? "var(--souq-gold)" : "var(--souq-gold-soft)",
                }}
              >
                {t.footerNav}
              </h3>
              <ul className="m-0 grid list-none gap-2.5 p-0">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1.5 text-[15px] font-bold transition-colors ${
                        isLightLayout
                          ? "text-[#112E4D] hover:text-[color:var(--souq-accent)]"
                          : "text-white/90 hover:text-[color:var(--souq-accent-soft)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {sys.footerShowStores ? (
              <div className="site-footer-col">
                <h3
                  className="site-footer-label"
                  style={{
                    color: isLightLayout ? "var(--souq-gold)" : "var(--souq-gold-soft)",
                  }}
                >
                  {isAr ? "السياسات والأدلة" : "Policies & Guides"}
                </h3>
                <ul className="m-0 grid list-none gap-2.5 p-0">
                  {policyLinks.map((p) => (
                    <li key={p.href}>
                      <Link
                        href={p.href}
                        prefetch
                        className={`inline-flex items-center gap-1.5 text-[14.5px] font-bold transition-colors ${
                          isLightLayout
                            ? "text-[#112E4D] hover:text-[color:var(--souq-accent)]"
                            : "text-white/90 hover:text-[color:var(--souq-accent-soft)]"
                        }`}
                      >
                        {p.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div
              className="rounded-3xl p-7 text-white shadow-xl"
              style={{
                background: isLightLayout
                  ? "var(--souq-primary, #112E4D)"
                  : "color-mix(in oklab, var(--souq-primary) 78%, white 10%)",
              }}
            >
              <p className="font-display text-xl font-extrabold text-white">
                {footerHeading}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                {t.contactPreviewBody}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <a
                  href={installHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold btn-shine inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span>{isAr ? "تثبيت متجرك الآن" : "Install Your Store"}</span>
                  <ArrowUpRight size={16} />
                </a>
                {waClean ? (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-extrabold text-white transition hover:brightness-105"
                    style={{ color: "#FFFFFF" }}
                  >
                    <MessageCircle size={14} />
                    <span>{isAr ? "واتساب" : "WhatsApp"}</span>
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        )}

        <div
          style={{
            background: isLightLayout
              ? "rgba(17, 46, 77, 0.05)"
              : "rgba(5, 16, 29, 0.55)",
          }}
        >
          <div className="souq-container flex flex-wrap items-center justify-between gap-4 py-5">
            <span
              className={`text-xs font-semibold ${
                isLightLayout ? "text-[#395570]" : "text-white/75"
              }`}
            >
              {copyrightText}
            </span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              {policyLinks.slice(0, 4).map((p) => (
                <Link
                  key={`bot-${p.href}`}
                  href={p.href}
                  className={`text-xs font-semibold transition-colors ${
                    isLightLayout
                      ? "text-[#395570] hover:text-[#0B1F35]"
                      : "text-white/75 hover:text-white"
                  }`}
                >
                  {p.label}
                </Link>
              ))}
              <a
                href={installHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 text-xs font-extrabold transition-colors ${
                  isLightLayout
                    ? "text-[#112E4D] hover:text-[color:var(--souq-gold)]"
                    : "text-[color:var(--souq-accent-soft)] hover:text-white"
                }`}
              >
                <span>{isAr ? "تثبيت المتجر" : "Install Store"}</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </CustomizableSection>
  );
}
