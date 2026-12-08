"use client";

import Image from "next/image";
import Link from "next/link";
import { Home } from "lucide-react";
import { useState, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";

type InnerPageBannerProps = {
  locale: Locale;
  image: string;
  imageAlt?: string;
  breadcrumbLabel?: string;
  breadcrumbParent?: { label: string; href: string };
  eyebrow?: string;
  eyebrowIcon?: ReactNode;
  title: string;
  subtitle: string;
  meta?: ReactNode;
  rightSlot?: ReactNode;
  bottomSlot?: ReactNode;
};

export function InnerPageBanner({
  locale,
  image,
  imageAlt,
  breadcrumbLabel,
  breadcrumbParent,
  eyebrow,
  eyebrowIcon,
  title,
  subtitle,
  meta,
  rightSlot,
  bottomSlot,
}: InnerPageBannerProps) {
  const isAr = locale === "ar";
  const safeSrc = image?.trim() || "/images/souq-hero-flagship.jpg";
  const isDataOrExternal = safeSrc.startsWith("data:") || safeSrc.startsWith("http");
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const imgReady = loadedSrc === safeSrc;
  const imgFailed = failedSrc === safeSrc;

  return (
    <section className="relative flex min-h-[290px] w-full items-center overflow-hidden bg-[#08172B] text-white sm:min-h-[340px]">
      {/* Full-Bleed Background Banner Image Layer (strictly absolute behind text) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        {/* Instant Skeleton Shimmer while banner photo decodes */}
        <div
          className={`absolute inset-0 bg-gradient-to-r from-[#091A30] via-[#133256] to-[#091A30] transition-opacity duration-300 ${
            imgReady ? "opacity-0" : "animate-pulse opacity-100"
          }`}
        />

        {!imgFailed ? (
          isDataOrExternal ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={safeSrc}
              alt={imageAlt || title}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              onLoad={() => setLoadedSrc(safeSrc)}
              onError={() => setFailedSrc(safeSrc)}
              className={`h-full w-full object-cover object-center transition-opacity duration-300 ${
                imgReady ? "opacity-65" : "opacity-0"
              }`}
            />
          ) : (
            <Image
              src={safeSrc}
              alt={imageAlt || title}
              fill
              priority
              sizes="100vw"
              quality={82}
              referrerPolicy="no-referrer"
              onLoad={() => setLoadedSrc(safeSrc)}
              onError={() => setFailedSrc(safeSrc)}
              className={`object-cover object-center transition-opacity duration-300 ${
                imgReady ? "opacity-65" : "opacity-0"
              }`}
            />
          )
        ) : null}

        {/* Measured Directional Contrast Scrim: keeps banner photo clearly visible while guaranteeing 8:1+ text readability */}
        <div
          className="absolute inset-0"
          style={{
            background: isAr
              ? "linear-gradient(260deg, rgba(7,20,37,0.92) 0%, rgba(11,31,53,0.78) 54%, rgba(11,31,53,0.44) 100%)"
              : "linear-gradient(100deg, rgba(7,20,37,0.92) 0%, rgba(11,31,53,0.78) 54%, rgba(11,31,53,0.44) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(7,20,37,0.35) 0%, rgba(7,20,37,0.12) 45%, rgba(7,20,37,0.72) 100%)",
          }}
        />
      </div>

      {/* Foreground Page Heading, Subheading & Controls Directly Over Banner */}
      <div className="souq-container relative z-10 w-full py-12 sm:py-16 md:py-20">
        {breadcrumbLabel ? (
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-white/80"
          >
            <Link
              href={`/${locale}`}
              prefetch
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Home size={13} />
              <span>{isAr ? "الرئيسية" : "Home"}</span>
            </Link>
            {breadcrumbParent ? (
              <>
                <span aria-hidden="true">/</span>
                <Link
                  href={breadcrumbParent.href}
                  prefetch
                  className="transition hover:text-white"
                >
                  {breadcrumbParent.label}
                </Link>
              </>
            ) : null}
            <span aria-hidden="true">/</span>
            <span className="font-bold text-white">{breadcrumbLabel}</span>
          </nav>
        ) : null}

        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            {eyebrow ? (
              <div className="flex items-center gap-2 text-xs font-extrabold tracking-wide text-[#ECCF91] drop-shadow-sm">
                {eyebrowIcon}
                <span>{eyebrow}</span>
              </div>
            ) : null}

            <h1 className="font-display mt-2.5 text-[clamp(1.95rem,4vw,3.15rem)] font-black leading-[1.12] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)] [text-wrap:balance]">
              {title}
            </h1>

            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.35)] sm:text-base">
              {subtitle}
            </p>

            {meta ? (
              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-semibold text-white/80">
                {meta}
              </div>
            ) : null}
          </div>

          {rightSlot ? <div className="w-full max-w-sm shrink-0">{rightSlot}</div> : null}
        </div>

        {bottomSlot ? <div className="mt-7">{bottomSlot}</div> : null}
      </div>
    </section>
  );
}
