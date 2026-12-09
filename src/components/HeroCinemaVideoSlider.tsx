"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Film,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { easeOutExpo } from "@/lib/motion";
import { DEFAULT_HERO_SLIDES, DEFAULT_HERO_VIDEO_URL, useStoreCustomizer } from "@/lib/storeCustomizer";

type VideoSlide = {
  id: string;
  num: string;
  kickerAr: string;
  kickerEn: string;
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
  ctaAr: string;
  ctaEn: string;
  accent: string;
  fallbackImage: string;
};

const CINEMA_VIDEO_SLIDES: VideoSlide[] = [
  {
    id: "cinema-01",
    num: "01",
    kickerAr: "عمولة مبيعات 0% · جاهز بدقائق",
    kickerEn: "0% SALES COMMISSION · READY IN MINUTES",
    titleAr: "أطلق متجرك / في السعودية / بدون برمجة.",
    titleEn: "Launch Your / Saudi Store / Zero Code.",
    bodyAr:
      "مدى، Apple Pay، تابي، تمارا وشركات الشحن (سمسا، أرامكس، DHL) مربوطة وجاهزة من أول يوم.",
    bodyEn:
      "Mada, Apple Pay, Tabby, Tamara & local shipping (SMSA, Aramex, DHL) pre-connected out of the box.",
    ctaAr: "أطلق متجرك الآن",
    ctaEn: "LAUNCH YOUR STORE",
    accent: "#DFC388",
    fallbackImage: DEFAULT_HERO_SLIDES.slider2[0],
  },
  {
    id: "cinema-02",
    num: "02",
    kickerAr: "استوديو الذكاء الاصطناعي · تجارة اجتماعية",
    kickerEn: "AI DESIGN STUDIO · SOCIAL COMMERCE",
    titleAr: "حوّل كل زيارة / إلى مبيعة / بذكاء.",
    titleEn: "Turn Every / Single Click / Into a Sale.",
    bodyAr:
      "استوديو تصميم بالذكاء الاصطناعي، طلبات واتساب، روابط تيك توك وإنستغرام، وعروض رمضان والعيد بضغطة زر.",
    bodyEn:
      "Built-in AI product creatives, WhatsApp ordering, TikTok & Instagram links, and one-click Ramadan campaigns.",
    ctaAr: "جرّب استوديو الذكاء",
    ctaEn: "TRY AI STUDIO",
    accent: "#7CC8CE",
    fallbackImage: DEFAULT_HERO_SLIDES.slider2[1],
  },
  {
    id: "cinema-03",
    num: "03",
    kickerAr: "سحابة مواسم الذروة · استقرار 99.9%",
    kickerEn: "PEAK SEASON CLOUD · 99.9% UPTIME",
    titleAr: "لوحة واحدة. / نمو سريع / بلا حدود.",
    titleEn: "One Cockpit. / Unlimited / Growth.",
    bodyAr:
      "أدر متاجرك، المخزون، الكوبونات وفواتير الزكاة ZATCA من لوحة عربية وإنجليزية فائقة السرعة.",
    bodyEn:
      "Manage multiple stores, inventory, coupons & automatic ZATCA e-invoicing from one lightning-fast panel.",
    ctaAr: "افتح متجرك الآن",
    ctaEn: "OPEN YOUR STORE",
    accent: "#F2C96B",
    fallbackImage: DEFAULT_HERO_SLIDES.slider2[2],
  },
];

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
  const [idx, setIdx] = useState(0);
  const [localPaused, setLocalPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const autoPlay = config.carouselAutoPlay && !localPaused;
  const intervalSec = Math.max(3, Math.min(12, config.carouselIntervalSec || 6));
  const slide = CINEMA_VIDEO_SLIDES[idx];

  const goNext = useCallback(() => {
    setIdx((p) => (p + 1) % CINEMA_VIDEO_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setIdx((p) => (p - 1 + CINEMA_VIDEO_SLIDES.length) % CINEMA_VIDEO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (!autoPlay || hovered) return;
    const t = window.setInterval(goNext, intervalSec * 1000);
    return () => window.clearInterval(t);
  }, [autoPlay, hovered, goNext, intervalSec]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = muted;
    }
  }, [muted]);

  const slideTextOverride = config.heroSlideTexts?.slider2?.[idx];
  const rawTitle =
    (isAr ? slideTextOverride?.titleAr : slideTextOverride?.titleEn)?.trim() ||
    (idx === 0 && overrideTitle ? overrideTitle : isAr ? slide.titleAr : slide.titleEn);
  const titleLines = rawTitle
    .split(/\s*\/\s*|\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  const bodyText =
    (isAr ? slideTextOverride?.subtitleAr : slideTextOverride?.subtitleEn)?.trim() ||
    (idx === 0 && overrideSubtitle ? overrideSubtitle : isAr ? slide.bodyAr : slide.bodyEn);

  const videoUrl = config.heroVideoUrl || DEFAULT_HERO_VIDEO_URL;
  const desktopImg = config.heroSlides?.slider2?.[idx] || slide.fallbackImage;
  const mobileImg = config.heroSlidesMobile?.slider2?.[idx] || "";

  return (
    <section
      id="hero"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#061220] pt-28 pb-10 text-white sm:pt-32 sm:pb-12"
    >
      {/* FULL-BLEED TOP-TO-BOTTOM VIDEO + DESKTOP/MOBILE FALLBACK POSTER */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* Desktop & Mobile responsive backdrop image (visible immediately & if video doesn't load) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`cinema-bg-${slide.id}-${desktopImg}-${mobileImg}`}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.9, ease: easeOutExpo }}
            className="absolute inset-0"
          >
            <picture className="block h-full w-full">
              {mobileImg ? <source media="(max-width: 767px)" srcSet={mobileImg} /> : null}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={desktopImg}
                alt=""
                className="h-full w-full object-cover object-center opacity-55"
              />
            </picture>
          </motion.div>
        </AnimatePresence>

        {/* Continuous Ambient Cinema Video Layer (Desktop + Mobile if no mobile-only photo override) */}
        <video
          ref={videoRef}
          key={videoUrl}
          src={videoUrl}
          poster={desktopImg}
          autoPlay
          loop
          muted={muted}
          playsInline
          preload="metadata"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
            mobileImg ? "hidden md:block opacity-75" : "opacity-75"
          }`}
        />

        {/* Cinema Top & Bottom Scrims for Transparent Navbar & Crisp Typography */}
        <div
          className="sp-hero-scrim absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,18,32,0.62) 0%, rgba(6,18,32,0.34) 42%, rgba(6,18,32,0.86) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(58% 58% at 50% 45%, ${slide.accent}22 0%, transparent 72%)`,
          }}
        />
      </div>

      {/* TOP CINEMA HUD BAR (Below Transparent Navbar) */}
      <div className="souq-container relative z-10 flex items-center justify-between gap-3 pt-2">
        <div className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-3.5 py-1.5 backdrop-blur-md ring-1 ring-white/15">
          <Film size={13} style={{ color: slide.accent }} />
          <span className="font-mono text-[11px] font-black tracking-[0.2em] text-white">
            {slide.num} / 03
          </span>
          <span className="hidden h-3 w-px bg-white/25 sm:inline-block" aria-hidden />
          <span className="hidden text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-white/85 sm:inline-block">
            {isAr ? slide.kickerAr : slide.kickerEn}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Unmute Video" : "Mute Video"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-md ring-1 ring-white/15 transition hover:bg-white/24"
          >
            {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
          <button
            type="button"
            onClick={() => setLocalPaused((v) => !v)}
            aria-label={autoPlay ? "Pause" : "Play"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-md ring-1 ring-white/15 transition hover:bg-white/24"
          >
            {autoPlay ? <Pause size={14} /> : <Play size={14} />}
          </button>
        </div>
      </div>

      {/* CENTER CINEMA STAGE */}
      <div className="souq-container relative z-10 my-auto flex flex-col items-center py-8 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={`cinema-content-${slide.id}-${locale}`}
            initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -22, filter: "blur(6px)" }}
            transition={{ duration: 0.62, ease: easeOutExpo }}
            className="flex max-w-4xl flex-col items-center"
          >
            <span
              className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] backdrop-blur-md ring-1 ring-white/15 sm:hidden"
              style={{ color: slide.accent }}
            >
              {isAr ? slide.kickerAr : slide.kickerEn}
            </span>

            <h1
              className="font-display font-black leading-[1.02] tracking-[-0.03em] text-white [text-wrap:balance]"
              style={{
                fontSize: "calc(clamp(2.4rem, 6.2vw, 5.5rem) * var(--souq-hero-title-scale, 1))",
                textShadow: "0 18px 48px rgba(4, 12, 24, 0.65)",
              }}
            >
              {titleLines.map((line, i) => (
                <span
                  key={`${slide.id}-cl-${i}`}
                  className="block"
                  style={i === 1 ? { color: slide.accent } : undefined}
                >
                  {line}
                </span>
              ))}
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/88 sm:text-base md:text-lg">
              {bodyText}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={installHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold btn-shine inline-flex items-center gap-2.5 whitespace-nowrap rounded-full px-8 py-3.5 text-xs font-black uppercase tracking-[0.14em] shadow-2xl transition hover:-translate-y-0.5 sm:text-sm"
                style={{ background: slide.accent, color: "#0B1F35" }}
              >
                <span>{isAr ? slide.ctaAr : slide.ctaEn}</span>
                <ArrowUpRight size={17} />
              </a>

              <a
                href={`/${locale}/themes`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white/12 px-6 py-3.5 text-xs font-extrabold tracking-wide text-white backdrop-blur-md ring-1 ring-white/20 transition hover:bg-white/22 sm:text-sm"
              >
                <span>{isAr ? "استعرض المتاجر الحية" : "Explore Live Stores"}</span>
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* BOTTOM SLIDE PROGRESS & NAVIGATION */}
      <div className="souq-container relative z-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="grid flex-1 grid-cols-3 gap-3 sm:gap-5">
            {CINEMA_VIDEO_SLIDES.map((s, i) => {
              const active = i === idx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIdx(i)}
                  className="group flex flex-col gap-2 text-start"
                >
                  <div className="h-[2.5px] w-full overflow-hidden rounded-full bg-white/20">
                    <motion.div
                      key={`${s.id}-${active ? "on" : "off"}`}
                      initial={{ width: "0%" }}
                      animate={{ width: active ? "100%" : "0%" }}
                      transition={{
                        duration: active && autoPlay && !hovered ? intervalSec : 0.3,
                        ease: "linear",
                      }}
                      className="h-full rounded-full"
                      style={{ background: s.accent }}
                    />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span
                      className="font-mono text-[10px] font-black"
                      style={{ color: active ? s.accent : "rgba(255,255,255,0.45)" }}
                    >
                      {s.num}
                    </span>
                    <span
                      className={`truncate text-xs font-bold transition ${
                        active ? "text-white" : "text-white/55 group-hover:text-white"
                      }`}
                    >
                      {(isAr
                        ? config.heroSlideTexts?.slider2?.[i]?.titleAr
                        : config.heroSlideTexts?.slider2?.[i]?.titleEn
                      )?.split("/")[0]?.trim() ||
                        (isAr ? s.titleAr : s.titleEn).split("/")[0].trim()}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            <button
              type="button"
              onClick={goPrev}
              aria-label={isAr ? "السابق" : "Previous"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-md ring-1 ring-white/18 transition hover:bg-white hover:text-[#0B1F35]"
            >
              {isAr ? <ArrowRight size={17} /> : <ArrowLeft size={17} />}
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={isAr ? "التالي" : "Next"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0B1F35] transition hover:brightness-95"
            >
              {isAr ? <ArrowLeft size={17} /> : <ArrowRight size={17} />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
