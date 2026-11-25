import Link from "next/link";
import { ExternalLink } from "lucide-react";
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
    <footer className="border-t border-[color:var(--souq-border)] bg-white">
      <div className="souq-container grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="mb-3 flex items-center gap-2">
            <SouqLogo size={40} withWordmark locale={locale} />
          </div>
          <p className="max-w-sm font-medium text-[color:rgba(6,42,50,0.82)]">{t.footerTagline}</p>
          <div className="mt-4">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[color:var(--souq-mid)]">
              {t.footerSocial}
            </p>
            <SocialLinks />
          </div>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-[color:var(--souq-mid)]">
            {t.footerNav}
          </h3>
          <ul className="space-y-2 font-semibold text-[color:rgba(6,42,50,0.8)]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors duration-300 hover:text-[color:var(--souq-accent)]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-[color:var(--souq-mid)]">
            {t.footerLiveStores}
          </h3>
          <ul className="space-y-2 font-semibold text-[color:rgba(6,42,50,0.8)]">
            {stores.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors duration-300 hover:text-[color:var(--souq-accent)]"
                >
                  {s.label}
                  <ExternalLink size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="glass p-5">
          <p className="font-display text-lg font-bold text-[color:var(--souq-deep)]">{t.ctaOpenStore}</p>
          <p className="mt-2 text-sm font-medium text-[color:rgba(6,42,50,0.82)]">{t.contactPreviewBody}</p>
          <Link href={`/${locale}/contact`} className="btn btn-primary mt-4">
            {t.ctaRequestInvite}
          </Link>
        </div>
      </div>
      <div className="border-t border-[color:var(--souq-border)]">
        <div className="souq-container flex flex-wrap items-center justify-between gap-2 py-4 text-sm text-[color:var(--souq-text-muted)]">
          <span>
            © {year} {t.brand}. {t.footerRights}
          </span>
          <span className="text-[color:var(--souq-mid)]">{t.footerLegal}</span>
        </div>
      </div>
    </footer>
  );
}
