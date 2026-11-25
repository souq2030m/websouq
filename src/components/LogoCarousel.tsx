"use client";

import Image from "next/image";
import type { Locale } from "@/i18n/config";
import {
  partnerBrands,
  partnerLabel,
  partnerLogoAlt,
  type PartnerBrandKey,
} from "@/lib/brandAssets";

type Kind = "pay" | "ship";

export function LogoCarousel({
  locale,
  kind,
  label,
}: {
  locale: Locale;
  kind: Kind;
  label: string;
}) {
  const items = partnerBrands.filter((p) => p.kind === kind);
  /* Duplicate for seamless infinite marquee */
  const loop = [...items, ...items];

  return (
    <div className="logo-carousel" data-kind={kind}>
      <p className="partners-rail-label">{label}</p>
      <div className="logo-carousel-viewport" aria-label={label}>
        <ul className="logo-carousel-track">
          {loop.map((p, i) => (
            <li
              key={`${p.key}-${i}`}
              className="logo-carousel-slide"
              aria-hidden={i >= items.length ? true : undefined}
            >
              <LogoSlide partnerKey={p.key} locale={locale} src={p.logo} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function LogoSlide({
  partnerKey,
  locale,
  src,
}: {
  partnerKey: PartnerBrandKey;
  locale: Locale;
  src: string;
}) {
  const name = partnerLabel(partnerKey, locale);
  const alt = partnerLogoAlt(partnerKey, locale);

  return (
    <figure className="logo-carousel-card">
      <span className="logo-carousel-img">
        <Image
          src={src}
          alt={alt}
          width={160}
          height={64}
          sizes="(max-width: 640px) 120px, 160px"
          loading="lazy"
          decoding="async"
          className="object-contain"
        />
      </span>
      <figcaption className="logo-carousel-caption">{name}</figcaption>
    </figure>
  );
}
