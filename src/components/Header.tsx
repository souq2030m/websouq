"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Headphones, Menu, Rocket, X } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { SouqLogo } from "./SouqLogo";

const links = [
  { key: "navPricing", href: "/pricing" },
  { key: "navFeatures", href: "/#advanced" },
  { key: "navTemplates", href: "/projects" },
  { key: "navClients", href: "/#partners" },
  { key: "navFaq", href: "/#faq" },
  { key: "navContact", href: "/contact" },
] as const;

export function Header({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="souq-container header-bar">
        <Link href={`/${locale}`} className="header-brand" onClick={() => setOpen(false)}>
          <SouqLogo size={40} withWordmark locale={locale} />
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
                className={`nav-link ${active ? "is-active" : ""}`}
              >
                {t[item.key]}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <Link href={`/${locale}/contact`} className="header-btn header-btn-ghost">
            <Headphones size={15} />
            {t.ctaContactUs}
          </Link>
          <Link href={`/${locale}/contact`} className="header-btn header-btn-solid btn-shine">
            <Rocket size={15} />
            {t.ctaStartNow}
          </Link>
        </div>

        <button
          type="button"
          className="header-menu-btn"
          aria-label={open ? (locale === "ar" ? "إغلاق" : "Close") : locale === "ar" ? "القائمة" : "Menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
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
                  {t[item.key]}
                </Link>
              );
            })}
            <Link href={`/${locale}/contact`} className="btn btn-ghost mt-2" onClick={() => setOpen(false)}>
              <Headphones size={16} />
              {t.ctaContactUs}
            </Link>
            <Link href={`/${locale}/contact`} className="btn btn-dark" onClick={() => setOpen(false)}>
              <Rocket size={16} />
              {t.ctaStartNow}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
