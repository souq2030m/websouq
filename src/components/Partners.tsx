"use client";

import { ExternalLink } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { clientBrands, clientLabel } from "@/lib/brandAssets";
import { siteConfig } from "@/lib/env";
import { ClientStoreLogo } from "@/components/brand/BrandLogos";
import { LogoCarousel } from "@/components/LogoCarousel";
import { SectionDecor } from "./SectionDecor";
import { Reveal } from "./Reveal";

const clientHrefs = {
  hadaya: () => siteConfig.liveStores.flowers,
  hibrew: () => siteConfig.liveStores.coffee,
  alsaeedi: () => siteConfig.liveStores.auto,
};

export function Partners({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section id="partners" className="souq-section partners-section !py-14">
      <SectionDecor tone="mist" />
      <div className="souq-container relative z-[1] space-y-12">
        <Reveal>
          <div className="section-head max-w-2xl">
            <p className="souq-eyebrow">{t.partnersEyebrow}</p>
            <h2 className="souq-title !mb-2 !text-[clamp(1.55rem,3.2vw,2.15rem)]">{t.partnersTitle}</h2>
            <p className="souq-lead !mt-0">{t.partnersSub}</p>
          </div>
        </Reveal>

        <div>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <h3 className="partners-block-title">{t.clientsLogosTitle}</h3>
            <p className="text-sm font-semibold text-[color:var(--souq-text-muted)]">{t.clientsLiveHint}</p>
          </div>

          <ul className="partners-merchant-grid">
            {clientBrands.map((c) => (
              <li key={c.key}>
                <a
                  href={clientHrefs[c.key]()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="partners-merchant-link"
                >
                  <ClientStoreLogo brandKey={c.key} locale={locale} size="md" showThumb={false} showWord={false} layout="row" />
                  <span className="partners-merchant-meta">
                    <span className="partners-merchant-name">{clientLabel(c.key, locale)}</span>
                    <span className="partners-merchant-status">
                      {t.heroLiveStatus}
                      <ExternalLink size={13} aria-hidden />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-7">
          <Reveal>
            <h3 className="partners-block-title">{t.partnersLogosTitle}</h3>
          </Reveal>
          <Reveal y={10}>
            <LogoCarousel locale={locale} kind="pay" label={t.partnersPayLabel} />
          </Reveal>
          <Reveal y={10} delay={0.05}>
            <LogoCarousel locale={locale} kind="ship" label={t.partnersShipLabel} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
