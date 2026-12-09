"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { Headphones, Menu, Rocket, X } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { onboardingUrl } from "@/lib/env";
import { useStoreCustomizer } from "@/lib/storeCustomizer";
import { SouqLogo } from "./SouqLogo";
import { LanguageSwitcher } from "./LanguageSwitcher";

const links = [
  { key: "navTemplates", href: "/themes", labelAr: "الثيمات", labelEn: "Themes" },
  { key: "navPricing", href: "/pricing", labelAr: "", labelEn: "" },
  { key: "navInstallGuide", href: "/install-guide", labelAr: "دليل التثبيت", labelEn: "Install Guide" },
  { key: "navBlog", href: "/blog", labelAr: "المدونة", labelEn: "Blog" },
  { key: "navFaq", href: "/faq", labelAr: "", labelEn: "" },
  { key: "navContact", href: "/contact", labelAr: "", labelEn: "" },
] as const;

export function Header({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const isAr = locale === "ar";
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const installHref = onboardingUrl();
  const { config } = useStoreCustomizer();
  const nav = config.navbar;

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        setScrolled(window.scrollY > 18);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const getLabel = (item: (typeof links)[number]) => {
    if (item.labelAr && item.labelEn) return isAr ? item.labelAr : item.labelEn;
    if (item.key in t) return t[item.key as keyof typeof t];
    return "";
  };

  const isDarkNav = nav.surface === "navy" || config.sections.hero?.layout === "layout2";
  const ctaText = isAr
    ? nav.ctaLabelAr?.trim() || "تثبيت المتجر"
    : nav.ctaLabelEn?.trim() || "Install Store";

  const headerStyle: CSSProperties = {
    ...(nav.bgColor ? { background: nav.bgColor } : {}),
    ...(nav.textColor ? { color: nav.textColor } : {}),
    ...(nav.hoverColor ? ({ "--nav-hover-color": nav.hoverColor } as CSSProperties) : {}),
  };

  const linkStyle: CSSProperties | undefined = nav.textColor
    ? { color: nav.textColor }
    : undefined;

  return (
    <header
      className={`site-header ${scrolled ? "is-scrolled" : ""}`}
      data-nav-sticky={nav.sticky ? "true" : "false"}
      data-nav-surface={nav.surface}
      data-has-nav-hover={nav.hoverColor ? "true" : undefined}
      style={headerStyle}
    >
      <div className="souq-container header-bar">
        <Link href={`/${locale}`} className="header-brand" onClick={() => setOpen(false)}>
          <SouqLogo size={40} withWordmark locale={locale} inverted={isDarkNav} />
        </Link>

        <nav className="header-nav" aria-label={t.navHome}>
          {links.map((item) => {
            const href = item.href.startsWith("/#")
              ? `/${locale}${item.href.slice(1)}`
              : `/${locale}${item.href}`;
            const pathOnly = href.split("#")[0];
            const active = item.href.startsWith("/#")
              ? false
              : pathname === pathOnly || pathname.startsWith(`${pathOnly}/`);
            return (
              <Link
                key={item.key}
                href={href}
                prefetch
                className={`nav-link ${active ? "is-active" : ""}`}
                style={linkStyle}
              >
                {getLabel(item)}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <LanguageSwitcher locale={locale} variant={isDarkNav ? "topbar" : "header"} />
          {nav.showContactBtn ? (
            <Link
              href={`/${locale}/contact`}
              prefetch
              className="header-btn header-btn-ghost"
              style={linkStyle}
            >
              <Headphones size={15} />
              {t.ctaContactUs}
            </Link>
          ) : null}
          <a
            href={installHref}
            target="_blank"
            rel="noopener noreferrer"
            className="header-btn header-btn-solid btn-shine"
          >
            <Rocket size={15} />
            {ctaText}
          </a>
        </div>

        <div className="header-mobile-controls flex items-center gap-2">
          <LanguageSwitcher locale={locale} variant={isDarkNav ? "topbar" : "header"} />
          <button
            type="button"
            className="header-menu-btn"
            aria-label={open ? (isAr ? "إغلاق" : "Close") : isAr ? "القائمة" : "Menu"}
            onClick={() => setOpen((v) => !v)}
            style={linkStyle}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="header-drawer">
          <div className="souq-container flex flex-col gap-1 py-3">
            {links.map((item) => {
              const href = item.href.startsWith("/#")
                ? `/${locale}${item.href.slice(1)}`
                : `/${locale}${item.href}`;
              return (
                <Link
                  key={item.key}
                  href={href}
                  className="rounded-[var(--radius-md)] px-3 py-3 font-semibold text-[color:var(--souq-deep)]"
                  onClick={() => setOpen(false)}
                >
                  {getLabel(item)}
                </Link>
              );
            })}
            <div className="flex items-center justify-between rounded-[var(--radius-md)] bg-[#F4F8FA] px-3 py-2.5 my-1">
              <span className="text-xs font-extrabold text-[#0B1F35]">
                {isAr ? "اللغة / Language" : "Language / اللغة"}
              </span>
              <LanguageSwitcher locale={locale} variant="header" />
            </div>
            {nav.showContactBtn ? (
              <Link href={`/${locale}/contact`} className="btn btn-ghost mt-2" onClick={() => setOpen(false)}>
                <Headphones size={16} />
                {t.ctaContactUs}
              </Link>
            ) : null}
            <a
              href={installHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark"
              onClick={() => setOpen(false)}
            >
              <Rocket size={16} />
              {ctaText}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
