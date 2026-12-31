"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { easeOutExpo } from "@/lib/motion";
import { DEFAULT_HERO_VIDEO_URL, useStoreCustomizer } from "@/lib/storeCustomizer";

type ResolvedVideoSource =
  | { kind: "youtube"; embedUrl: string }
  | { kind: "drive-iframe"; embedUrl: string }
  | { kind: "direct"; src: string };

function resolveHeroVideoSource(rawUrl: string): ResolvedVideoSource {
  const url = (rawUrl || DEFAULT_HERO_VIDEO_URL).trim();

  // YouTube (watch?v=, youtu.be/, shorts/, embed/)
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
  );
  if (ytMatch?.[1]) {
    const id = ytMatch[1];
    return {
      kind: "youtube",
      embedUrl: `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3`,
    };
  }

  // Google Drive (drive.google.com/file/d/ID/... or ?id=ID)
  const gdMatch =
    url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/) ||
    url.match(/drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/) ||
    url.match(/drive\.google\.com\/uc\?.*id=([a-zA-Z0-9_-]+)/);
  if (gdMatch?.[1]) {
    return {
      kind: "drive-iframe",
      embedUrl: `https://drive.google.com/file/d/${gdMatch[1]}/preview`,
    };
  }

  return { kind: "direct", src: url };
}

export function HeroCinemaVideoSlider({
  locale,
  installHref,
  overrideTitle,
  overrideSubtitle,
}: {
  locale: Locale;
  installHref: string;
  overrideTitle?: string;
  overrideSubtitle?: string;
}) {
  const isAr = locale === "ar";
  const { config } = useStoreCustomizer();
  const [muted, setMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const videoUrl = config.heroVideoUrl || DEFAULT_HERO_VIDEO_URL;
  const resolved = useMemo(() => resolveHeroVideoSource(videoUrl), [videoUrl]);
  const posterSrc = "/images/souq-hero-flagship.webp";

  useEffect(() => {
    setVideoFailed(false);
    setVideoReady(false);
  }, [videoUrl]);

  const effectiveDirectSrc =
    resolved.kind === "direct"
      ? videoFailed && resolved.src !== DEFAULT_HERO_VIDEO_URL
        ? DEFAULT_HERO_VIDEO_URL
        : resolved.src
      : DEFAULT_HERO_VIDEO_URL;

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = muted;
    }
  }, [muted]);

  // Warm local MP4 early without blocking first paint
  useEffect(() => {
    if (resolved.kind !== "direct") return;
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "video";
    link.href = effectiveDirectSrc;
    link.type = "video/mp4";
    document.head.appendChild(link);
    return () => {
      link.remove();
    };
  }, [resolved.kind, effectiveDirectSrc]);

  const slideTextOverride = config.heroSlideTexts?.slider2?.[0];
  const rawTitle =
    (isAr ? slideTextOverride?.titleAr : slideTextOverride?.titleEn)?.trim() ||
    overrideTitle ||
    (isAr ? "أطلق متجرك / بدون برمجة." : "Launch Your Store / Zero Code.");
  const titleLines = rawTitle
    .split(/\s*\/\s*|\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  const hookSub =
    (isAr ? slideTextOverride?.subtitleAr : slideTextOverride?.subtitleEn)?.trim() ||
    overrideSubtitle ||
    (isAr
      ? "عمولة مبيعات 0% · مدى وأبل باي وتمارا جاهزة من أول يوم."
      : "0% Sales Commission · Mada, Apple Pay & Tamara ready day one.");

  const showPrimary = config.heroShowPrimaryBtn ?? true;
  const primaryHref = config.heroPrimaryBtnUrl?.trim() || installHref;
  const showSecondary = config.heroShowSecondaryBtn ?? true;
  const secondaryHref = config.heroSecondaryBtnUrl?.trim() || `/${locale}/themes`;

  const heroAlign = config.sections.hero?.align ?? "inherit";
  const alignWrapperClass =
    heroAlign === "start"
      ? "items-start text-start"
      : heroAlign === "end"
        ? "items-end text-end"
        : "items-center text-center";
  const alignBtnClass =
    heroAlign === "start"
      ? "justify-start"
      : heroAlign === "end"
        ? "justify-end"
        : "justify-center";

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#061220] px-5 pt-28 pb-16 text-white sm:px-8"
    >
      {/* PURE FULL-BLEED CINEMATIC VIDEO ONLY (Local MP4/WebM, YouTube, or Google Drive — NO static image!) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#061220]">
        {resolved.kind === "youtube" || resolved.kind === "drive-iframe" ? (
          <div className="absolute inset-0 overflow-hidden">
            <iframe
              key={resolved.embedUrl}
              src={resolved.embedUrl}
              title="Hero Cinema Video"
              allow="autoplay; encrypted-media; picture-in-picture"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[135%] w-[135%] min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 border-0 object-cover"
            />
          </div>
        ) : (
          <>
            {/* Poster paints instantly while video buffers */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={posterSrc}
              alt=""
              aria-hidden
              fetchPriority="high"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
                videoReady ? "opacity-0" : "opacity-100"
              }`}
            />
            <video
              ref={videoRef}
              key={effectiveDirectSrc}
              src={effectiveDirectSrc}
              autoPlay
              loop
              muted={muted}
              playsInline
              preload="metadata"
              poster={posterSrc}
              onLoadedData={() => {
                setVideoReady(true);
                void videoRef.current?.play().catch(() => undefined);
              }}
              onCanPlay={() => {
                setVideoReady(true);
                void videoRef.current?.play().catch(() => undefined);
              }}
              onError={() => {
                if (!videoFailed) setVideoFailed(true);
              }}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
                videoReady ? "opacity-100" : "opacity-0"
              }`}
            />
          </>
        )}

        {/* Lightweight Top + Bottom Cinema Gradient Scrim */}
        <div className="sp-hero-scrim sp-hero-scrim--cinema absolute inset-0" />
      </div>

      {/* Mute/Unmute Button for Direct Video */}
      {resolved.kind === "direct" ? (
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? "Unmute Video" : "Mute Video"}
          className="absolute bottom-6 end-6 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white ring-1 ring-white/20 transition hover:bg-black/70"
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      ) : null}

      {/* SINGLE-SLIDE MINIMAL HOOK CONTENT */}
      <div className={`souq-container relative z-10 mx-auto flex max-w-4xl flex-col ${alignWrapperClass}`}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOutExpo }}
          className={`flex w-full flex-col ${alignWrapperClass}`}
        >
          <h1
            className="font-display font-black leading-[1.02] tracking-[-0.03em] text-white [text-wrap:balance]"
            style={{
              fontSize: "calc(clamp(2.5rem, 6.5vw, 5.75rem) * var(--souq-hero-title-scale, 1))",
              textShadow: "0 16px 44px rgba(4, 12, 24, 0.65)",
            }}
          >
            {titleLines.map((line, i) => (
              <span
                key={`vid-hl-${i}`}
                className="block"
                style={i === 1 ? { color: "#DFC388" } : undefined}
              >
                {line}
              </span>
            ))}
          </h1>

          <p className="mt-5 max-w-xl text-sm font-medium leading-relaxed text-white/90 sm:text-base md:text-lg">
            {hookSub}
          </p>

          {showPrimary || showSecondary ? (
            <div className={`mt-8 flex flex-wrap items-center gap-3.5 ${alignBtnClass}`}>
              {showPrimary ? (
                <a
                  href={primaryHref}
                  target={primaryHref.startsWith("http") ? "_blank" : undefined}
                  rel={primaryHref.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="btn btn-gold btn-shine inline-flex items-center gap-2.5 whitespace-nowrap rounded-full px-8 py-3.5 text-xs font-black uppercase tracking-[0.14em] shadow-2xl transition hover:-translate-y-0.5 sm:text-sm"
                  style={{ background: "#DFC388", color: "#0B1F35" }}
                >
                  <span>{isAr ? "أطلق متجرك الآن" : "LAUNCH YOUR STORE"}</span>
                  <ArrowUpRight size={17} />
                </a>
              ) : null}

              {showSecondary ? (
                <a
                  href={secondaryHref}
                  target={secondaryHref.startsWith("http") ? "_blank" : undefined}
                  rel={secondaryHref.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white/14 px-6 py-3.5 text-xs font-extrabold tracking-wide text-white ring-1 ring-white/25 transition hover:bg-white/24 sm:text-sm"
                >
                  <span>{isAr ? "استعرض المتاجر الحية" : "Explore Live Stores"}</span>
                </a>
              ) : null}
            </div>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
