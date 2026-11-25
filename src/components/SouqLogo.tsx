import { SouqMark } from "@/components/brand/BrandLogos";

export function SouqLogo({
  className = "",
  size = 40,
  withWordmark = false,
  locale = "ar",
}: {
  className?: string;
  size?: number;
  withWordmark?: boolean;
  locale?: "ar" | "en";
}) {
  const isAr = locale === "ar";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <SouqMark size={size} showArabic={false} />
      {withWordmark ? (
        <span
          className={`${isAr ? "brand-wordmark-ar" : "brand-wordmark-en"} text-[color:var(--souq-deep)]`}
          style={{ fontSize: Math.max(18, size * 0.48) }}
        >
          {isAr ? "سوق" : "SOUQ"}
        </span>
      ) : null}
    </span>
  );
}
