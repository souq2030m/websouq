"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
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
  /* Triple loop = seamless marquee even on wide screens */
  const loop = [...items, ...items, ...items];
  const trackRef = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.style.animationPlayState = paused ? "paused" : "running";
  }, [paused]);

  return (
    <div className={`logo-carousel logo-carousel-${kind}`} data-kind={kind}>
      <p className="partners-rail-label">{label}</p>
      <div
        className="logo-carousel-viewport"
        aria-label={label}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <ul ref={trackRef} className="logo-carousel-track">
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
  const [failed, setFailed] = useState(false);

  return (
    <figure className="logo-carousel-card">
      <span className="logo-carousel-img">
        {failed ? (
          <span className="logo-carousel-fallback" aria-hidden>
            {name.slice(0, 2)}
          </span>
        ) : (
          <Image
            src={src}
            alt={alt}
            width={160}
            height={64}
            sizes="(max-width: 640px) 110px, 150px"
            loading="lazy"
            decoding="async"
            className="object-contain"
            onError={() => setFailed(true)}
          />
        )}
      </span>
      <figcaption className="logo-carousel-caption">{name}</figcaption>
    </figure>
  );
}
