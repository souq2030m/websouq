"use client";

import { ArrowUpRight, Gift, Sparkles } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { Reveal } from "./Reveal";
import { SuccessLink } from "./landing/SuccessLink";

export function OfferBanner({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section className="souq-section !py-10 offer-banner-section">
      <div className="souq-container">
        <Reveal y={16}>
          <div className="offer-banner">
            <div className="offer-banner-glow" aria-hidden />
            <div className="offer-banner-copy">
              <span className="offer-banner-pill">
                <Gift size={14} />
                {t.offerBadge}
              </span>
              <h2 className="offer-banner-title">{t.offerTitle}</h2>
              <p className="offer-banner-body">{t.offerBody}</p>
              <ul className="offer-banner-perks">
                <li>
                  <Sparkles size={14} />
                  {t.offerPerk1}
                </li>
                <li>
                  <Sparkles size={14} />
                  {t.offerPerk2}
                </li>
                <li>
                  <Sparkles size={14} />
                  {t.offerPerk3}
                </li>
              </ul>
            </div>
            <div className="offer-banner-actions btn-row">
              <SuccessLink href={`/${locale}/contact`} className="btn btn-primary btn-shine" successLabel={t.clickSuccess}>
                {t.offerCta}
                <ArrowUpRight size={16} />
              </SuccessLink>
              <SuccessLink href={`/${locale}/pricing`} className="btn btn-ghost offer-banner-ghost" successLabel={t.clickSuccess}>
                {t.offerSecondary}
              </SuccessLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
