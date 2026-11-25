"use client";



import Image from "next/image";

import { useId, type CSSProperties } from "react";

import type { Locale } from "@/i18n/config";

import {

  type ClientBrandKey,

  type PartnerBrandKey,

  clientBrands,

  partnerLabel,

  partnerLogoAlt,

  partnerLogoSrc,

  toneToCssVar,

  type BrandTone,

} from "@/lib/brandAssets";



type Size = "sm" | "md" | "lg";



const sizes: Record<Size, number> = { sm: 40, md: 52, lg: 64 };



export function SouqMark({

  size = 40,

  className = "",

  showArabic = false,

}: {

  size?: number;

  className?: string;

  showArabic?: boolean;

}) {

  const uid = useId().replace(/:/g, "");

  const bg = `souq-bg-${uid}`;

  const gold = `souq-gold-${uid}`;



  return (

    <span className={`brand-mark-wrap inline-flex items-center gap-2 ${className}`}>

      <svg

        width={size}

        height={size}

        viewBox="0 0 72 72"

        fill="none"

        xmlns="http://www.w3.org/2000/svg"

        role="img"

        aria-label="Souq"

        className="shrink-0"

      >

        <defs>

          <linearGradient id={bg} x1="10" y1="8" x2="62" y2="64" gradientUnits="userSpaceOnUse">

            <stop stopColor="var(--souq-primary)" />

            <stop offset="1" stopColor="var(--souq-accent)" />

          </linearGradient>

          <linearGradient id={gold} x1="18" y1="12" x2="54" y2="48" gradientUnits="userSpaceOnUse">

            <stop stopColor="var(--souq-gold-soft)" />

            <stop offset="1" stopColor="var(--souq-gold)" />

          </linearGradient>

        </defs>

        <rect x="4" y="4" width="64" height="64" rx="18" fill={`url(#${bg})`} />

        <path

          d="M20 48V26c0-4 3-8 8-8h16c5 0 8 3.5 8 8v22"

          stroke="var(--souq-mist)"

          strokeWidth="3"

          strokeLinecap="round"

        />

        <path d="M16 48h40" stroke={`url(#${gold})`} strokeWidth="3" strokeLinecap="round" />

        <path

          d="M28 34h16M28 40h12"

          stroke="var(--souq-gold-soft)"

          strokeWidth="2.2"

          strokeLinecap="round"

        />

        <circle cx="50" cy="22" r="6" fill={`url(#${gold})`} />

      </svg>

      {showArabic ? (

        <span className="brand-wordmark-ar text-[color:var(--souq-deep)]" style={{ fontSize: size * 0.42 }}>

          سوق

        </span>

      ) : null}

    </span>

  );

}



function toneStyle(tone: BrandTone): CSSProperties {

  return {

    ["--brand-tone" as string]: toneToCssVar[tone],

    ["--brand-tone-soft" as string]: `color-mix(in oklab, ${toneToCssVar[tone]} 18%, white)`,

  };

}



export function ClientStoreLogo({
  brandKey,
  locale,
  size = "md",
  showThumb = true,
  showWord = true,
  layout = "stack",
}: {
  brandKey: ClientBrandKey;
  locale: Locale;
  size?: Size;
  showThumb?: boolean;
  showWord?: boolean;
  layout?: "stack" | "row";
}) {
  const brand = clientBrands.find((c) => c.key === brandKey)!;
  const px = sizes[size];
  const word = locale === "ar" ? brand.wordAr : brand.wordEn;

  return (
    <div
      className={`client-brand-logo ${layout === "row" ? "client-brand-logo-row" : ""}`}
      style={toneStyle(brand.tone)}
    >
      {showThumb ? (
        <div className="client-brand-thumb">
          <Image src={brand.thumb} alt="" width={px * 2} height={px} className="h-full w-full object-cover" />
          <div className="client-brand-thumb-veil" />
        </div>
      ) : null}
      <div className="client-brand-mark" style={{ width: px, height: px }}>
        <ClientGlyph brandKey={brandKey} />
      </div>
      {showWord ? (
        <p className={`client-brand-word ${locale === "ar" ? "brand-wordmark-ar" : "brand-wordmark-en"}`}>{word}</p>
      ) : null}
    </div>
  );
}



function ClientGlyph({ brandKey }: { brandKey: ClientBrandKey }) {

  if (brandKey === "hadaya") {

    return (

      <svg viewBox="0 0 48 48" className="h-[55%] w-[55%]" aria-hidden>

        <circle cx="24" cy="28" r="10" fill="var(--brand-tone-soft)" stroke="var(--brand-tone)" strokeWidth="2" />

        <path

          d="M24 10c-4 6-10 10-10 16 0 5 4.5 8 10 8s10-3 10-8c0-6-6-10-10-16z"

          fill="var(--brand-tone)"

        />

      </svg>

    );

  }

  if (brandKey === "hibrew") {

    return (

      <svg viewBox="0 0 48 48" className="h-[55%] w-[55%]" aria-hidden>

        <ellipse cx="24" cy="28" rx="11" ry="7" fill="var(--brand-tone)" />

        <path d="M18 18c4-6 8-8 12-8s8 2 12 8" stroke="var(--brand-tone)" strokeWidth="2.5" fill="none" />

        <path d="M20 14c2-4 4-6 8-6" stroke="var(--souq-gold-soft)" strokeWidth="2" strokeLinecap="round" />

      </svg>

    );

  }

  return (

    <svg viewBox="0 0 48 48" className="h-[58%] w-[58%]" aria-hidden>

      <rect x="10" y="22" width="28" height="12" rx="4" fill="var(--brand-tone-soft)" stroke="var(--brand-tone)" strokeWidth="2" />

      <path d="M14 26h10M26 26h6" stroke="var(--brand-tone)" strokeWidth="2" strokeLinecap="round" />

      <circle cx="16" cy="38" r="4" fill="var(--brand-tone)" />

      <circle cx="34" cy="38" r="4" fill="var(--brand-tone)" />

    </svg>

  );

}



export function PartnerLogo({

  partnerKey,

  locale,

  size = "md",

}: {

  partnerKey: PartnerBrandKey;

  locale: Locale;

  size?: Size;

}) {

  const label = partnerLabel(partnerKey, locale);

  const px = size === "sm" ? 36 : size === "md" ? 44 : 52;

  const src = partnerLogoSrc(partnerKey);

  const alt = partnerLogoAlt(partnerKey, locale);



  return (

    <span className="partner-brand-logo inline-flex items-center gap-3">

      <span className="partner-brand-icon !bg-white" style={{ width: px, height: px, padding: 4 }}>

        <Image src={src} alt={alt} width={px} height={px} className="object-contain" loading="lazy" />

      </span>

      <span className={`partner-brand-label ${locale === "ar" ? "brand-wordmark-ar" : "brand-wordmark-en"}`}>

        {label}

      </span>

    </span>

  );

}
