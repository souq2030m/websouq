"use client";

import {
  OFFICIAL_LOGO_LIGHT_PATH,
  OFFICIAL_LOGO_PATH,
  useStoreCustomizer,
} from "@/lib/storeCustomizer";

function SouqPointMark({
  size,
  inverted = false,
}: {
  size: number;
  inverted?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Souq Point"
      className="shrink-0"
    >
      <path
        d="M65.8 46.2A27 27 0 1 0 43.2 66.8"
        stroke={inverted ? "#FFFFFF" : "var(--souq-primary)"}
        strokeWidth="9.5"
        strokeLinecap="round"
      />
      <circle cx="40" cy="40" r="14.5" fill="var(--souq-accent-soft)" />
      <path
        d="M52.5 53.5L68.5 58.8C70.1 59.3 70.1 61.5 68.5 62.1L61.9 64.5L59.4 71.1C58.8 72.7 56.6 72.7 56.1 71.1L50.8 55.2C50.4 53.9 51.4 53.1 52.5 53.5Z"
        fill={inverted ? "var(--souq-gold-soft)" : "var(--souq-gold)"}
      />
    </svg>
  );
}

export function SouqLogo({
  className = "",
  size = 42,
  withWordmark = false,
  locale = "ar",
  inverted = false,
}: {
  className?: string;
  size?: number;
  withWordmark?: boolean;
  locale?: "ar" | "en";
  inverted?: boolean;
}) {
  const { config } = useStoreCustomizer();
  const isAr = locale === "ar";
  const logo = config.logo;
  const effectiveHeight = Math.max(30, Math.min(72, logo.height || size));
  const brandTitle = isAr ? logo.brandNameAr || "سوق بوينت" : logo.brandNameEn || "Souq Point";

  // Custom uploaded logo image
  if (logo.mode === "custom" && logo.customUrl) {
    const customFrame = logo.showFrame
      ? "rounded-xl bg-white/95 px-2.5 py-1 shadow-sm"
      : "";
    return (
      <span className={`inline-flex items-center gap-2 ${customFrame} ${className}`.trim()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logo.customUrl}
          alt={brandTitle}
          referrerPolicy="no-referrer"
          style={{ height: effectiveHeight, width: "auto" }}
          className="block max-w-[200px] object-contain transition-transform duration-300 hover:scale-[1.02]"
        />
      </span>
    );
  }

  // Official full transparent PNG logo — crisp on BOTH light & dark backgrounds with ZERO white box!
  if (logo.mode === "official") {
    const useLightPng = inverted && !logo.showFrame;
    const frameClass = logo.showFrame
      ? "rounded-2xl bg-white/95 px-3 py-1.5 shadow-md"
      : "";
    return (
      <span className={`inline-flex items-center gap-2 ${frameClass} ${className}`.trim()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={useLightPng ? OFFICIAL_LOGO_LIGHT_PATH : OFFICIAL_LOGO_PATH}
          alt={brandTitle}
          referrerPolicy="no-referrer"
          style={{ height: effectiveHeight, width: "auto" }}
          className="block max-w-[210px] object-contain transition-transform duration-300 hover:scale-[1.02]"
        />
      </span>
    );
  }

  // Optional monogram mode
  const monogramFrame = logo.showFrame
    ? "rounded-2xl bg-white/95 px-3 py-1.5 shadow-sm"
    : "";
  const isDarkText = !inverted || logo.showFrame;

  return (
    <span className={`inline-flex items-center gap-2.5 ${monogramFrame} ${className}`.trim()}>
      <SouqPointMark size={Math.round(effectiveHeight * 0.92)} inverted={!isDarkText} />
      {withWordmark || inverted ? (
        <span className="flex flex-col leading-none">
          <span
            className="font-display font-extrabold tracking-tight"
            style={{
              fontSize: Math.max(17, Math.round(effectiveHeight * 0.45)),
              color: isDarkText ? "var(--souq-primary)" : "#FFFFFF",
            }}
          >
            {brandTitle}
          </span>
          <span
            className="mt-1 inline-block text-[10px] font-bold tracking-[0.18em]"
            style={{ color: isDarkText ? "var(--souq-accent)" : "var(--souq-accent-soft)" }}
          >
            {isAr ? "SOUQ POINT" : "سوق بوينت"}
          </span>
        </span>
      ) : null}
    </span>
  );
}
