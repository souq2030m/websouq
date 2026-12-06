import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { siteConfig } from "@/lib/env";
import { SouqLogo } from "./SouqLogo";
import { SocialLinks } from "./SocialLinks";

export function Footer({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const year = new Date().getFullYear();
  const nav = [
    { href: `/${locale}`, label: t.navHome },
    { href: `/${locale}/about`, label: t.navAbout },
    { href: `/${locale}/services`, label: t.navServices },
    { href: `/${locale}/projects`, label: t.navProjects },
    { href: `/${locale}/pricing`, label: t.navPricing },
    { href: `/${locale}/contact`, label: t.navContact },
  ];
  const stores = [
    { href: siteConfig.liveStores.flowers, label: locale === "ar" ? "متجر هدايا" : "Hadaya Gifts" },
    { href: siteConfig.liveStores.coffee, label: locale === "ar" ? "متجر القهوة" : "HiBrew Coffee" },
    { href: siteConfig.liveStores.auto, label: locale === "ar" ? "تنجيد مكة" : "Al-Saeedi Auto" },
  ];

  return (
    <footer className="site-footer">
      <div className="souq-container site-footer-main">
        <div className="site-footer-brand">
          <Link href={`/${locale}`} className="site-footer-logo">
            <SouqLogo size={42} withWordmark locale={locale} />
          </Link>
          <p className="site-footer-tagline">{t.footerTagline}</p>
          <div className="site-footer-social">
            <p className="site-footer-label">{t.footerSocial}</p>
            <SocialLinks />
          </div>
        </div>

        <div className="site-footer-col">
          <h3 className="site-footer-label">{t.footerNav}</h3>
          <ul className="site-footer-links">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer-col">
          <h3 className="site-footer-label">{t.footerLiveStores}</h3>
          <ul className="site-footer-links">
            {stores.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                  <ExternalLink size={13} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer-cta">
          <p className="site-footer-cta-title">{t.ctaOpenStore}</p>
          <p className="site-footer-cta-body">{t.contactPreviewBody}</p>
          <Link href={`/${locale}/contact`} className="btn btn-footer">
            {t.ctaRequestInvite}
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <div className="site-footer-bottom">
        <div className="souq-container site-footer-bottom-inner">
          <span>
            © {year} {t.brand}. {t.footerRights}
          </span>
          <span className="site-footer-legal">{t.footerLegal}</span>
        </div>
      </div>
    </footer>
  );
}
