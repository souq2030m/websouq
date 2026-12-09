"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import { easeOutExpo } from "@/lib/motion";
import { DEFAULT_HERO_SLIDES, useStoreCustomizer } from "@/lib/storeCustomizer";

type ShapeSlide = {
  id: string;
  num: string;
  shape: "arch" | "diagonal" | "organic";
  tagAr: string;
  tagEn: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  ctaAr: string;
  ctaEn: string;
  metricAr: string;
  metricEn: string;
  accent: string;
  glow: string;
  defaultImage: string;
};

const MODERN_SHAPE_SLIDES: ShapeSlide[] = [
  {
    id: "shape-arch",
    num: "01",
    shape: "arch",
    tagAr: "عمولة 0% · تصميم فاخر",
    tagEn: "0% COMMISSION · LUXURY DESIGN",
    titleAr: "أطلق متجرك / خلال دقائق.",
    titleEn: "Launch Your Store / In Minutes.",
    descAr:
      "مدى، Apple Pay، تابي، تمارا وشركات الشحن السعودية مربوطة وجاهزة من أول يوم.",
    descEn:
      "Mada, Apple Pay, Tabby, Tamara & local Saudi shipping pre-connected out of the box.",
    ctaAr: "أطلق متجرك الآن",
    ctaEn: "LAUNCH YOUR STORE",
    metricAr: "0.4 ثانية سرعة",
    metricEn: "0.4s Page Speed",
    accent: "#DFC388",
    glow: "rgba(223, 195, 136, 0.34)",
    defaultImage: DEFAULT_HERO_SLIDES.slider3[0],
  },
  {
    id: "shape-diagonal",
    num: "02",
    shape: "diagonal",
    tagAr: "استوديو ذكي · تجارة اجتماعية",
    tagEn: "AI STUDIO · SOCIAL COMMERCE",
    titleAr: "حوّل كل زيارة / إلى مبيعة.",
    titleEn: "Turn Every Click / Into a Sale.",
    descAr:
      "تصاميم منتجات ذكية، طلبات واتساب، روابط تيك توك وعروض رمضان بضغطة زر.",
    descEn:
      "AI product creatives, WhatsApp ordering, TikTok links & Ramadan campaigns in one click.",
    ctaAr: "جرّب استوديو الذكاء",
    ctaEn: "TRY AI STUDIO",
    metricAr: "ذكاء اصطناعي مدمج",
    metricEn: "Built-in AI Studio",
    accent: "#7CC8CE",
    glow: "rgba(124, 200, 206, 0.34)",
    defaultImage: DEFAULT_HERO_SLIDES.slider3[1],
  },
  {
    id: "shape-organic",
    num: "03",
    shape: "organic",
    tagAr: "سحابة متعددة المتاجر · دعم الرياض",
    tagEn: "MULTI-STORE CLOUD · RIYADH SUPPORT",
    titleAr: "لوحة واحدة. / نمو بلا حدود.",
    titleEn: "One Dashboard. / Unlimited Growth.",
    descAr:
      "أدر متاجرك، المخزون، الكوبونات وتقارير الزكاة من لوحة عربية وإنجليزية سريعة.",
    descEn:
      "Manage stores, stock, coupons & ZATCA reports from one fast Arabic + English cockpit.",
    ctaAr: "افتح متجرك الآن",
    ctaEn: "OPEN YOUR STORE",
    metricAr: "استقرار 99.9%",
    metricEn: "99.9% Cloud Uptime",
    accent: "#5EEAD4",
    glow: "rgba(94, 234, 212, 0.32)",
    defaultImage: DEFAULT_HERO_SLIDES.slider3[2],
  },
];

export function HeroModernShapesSlider({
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
  const [direction, setDirection] = useState(1);
  const [localPaused, setLocalPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const autoPlay = config.carouselAutoPlay && !localPaused;
  const intervalSec = Math.max(3, Math.min(12, config.carouselIntervalSec || 6));
  const slide = MODERN_SHAPE_SLIDES[idx];

  const goTo = useCallback(
    (next: number) => {
      setDirection(next >= idx ? 1 : -1);
      setIdx(next);
    },
    [idx],
  );

  const goNext = useCallback(() => {
    setDirection(1);
    setIdx((p) => (p + 1) % MODERN_SHAPE_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setIdx((p) => (p - 1 + MODERN_SHAPE_SLIDES.length) % MODERN_SHAPE_SLIDES.length);
  }, []);

  useEffect(() => {
    if (!autoPlay || hovered) return;
    const t = window.setInterval(goNext, intervalSec * 1000);
    return () => window.clearInterval(t);
  }, [autoPlay, hovered, goNext, intervalSec]);

  const slideTextOverride = config.heroSlideTexts?.slider3?.[idx];
  const rawTitle =
    (isAr ? slideTextOverride?.titleAr : slideTextOverride?.titleEn)?.trim() ||
    (idx === 0 && overrideTitle ? overrideTitle : isAr ? slide.titleAr : slide.titleEn);
  const titleLines = rawTitle
    .split(/\s*\/\s*|\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  const desc =
    (isAr ? slideTextOverride?.subtitleAr : slideTextOverride?.subtitleEn)?.trim() ||
    (idx === 0 && overrideSubtitle ? overrideSubtitle : isAr ? slide.descAr : slide.descEn);

  const desktopImg = config.heroSlides?.slider3?.[idx] || slide.defaultImage;
  const mobileImg = config.heroSlidesMobile?.slider3?.[idx] || "";

  // Unique shape geometry + motion choreography per slide
  const shapeStyle: React.CSSProperties =
    slide.shape === "arch"
      ? {
          borderRadius: "180px 180px 32px 32px",
        }
      : slide.shape === "diagonal"
        ? {
            clipPath: "polygon(12% 0%, 100% 0%, 88% 100%, 0% 100%)",
            borderRadius: "24px",
          }
        : {
            borderRadius: "42% 58% 60% 40% / 44% 46% 54% 56%",
          };

  const shapeMotion =
    slide.shape === "arch"
      ? {
          initial: { opacity: 0, clipPath: "inset(100% 0% 0% 0%)", scale: 1.08 },
          animate: { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 },
          exit: { opacity: 0, clipPath: "inset(0% 0% 100% 0%)", scale: 0.96 },
          transition: { duration: 0.72, ease: easeOutExpo },
        }
      : slide.shape === "diagonal"
        ? {
            initial: { opacity: 0, x: direction * 64, rotate: direction * 4, scale: 0.94 },
            animate: { opacity: 1, x: 0, rotate: 0, scale: 1 },
            exit: { opacity: 0, x: -direction * 54, rotate: -direction * 3, scale: 0.96 },
            transition: { duration: 0.68, ease: easeOutExpo },
          }
        : {
            initial: { opacity: 0, scale: 0.84, filter: "blur(8px)" },
            animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
            exit: { opacity: 0, scale: 1.08, filter: "blur(8px)" },
            transition: { duration: 0.7, ease: easeOutExpo },
          };

  return (
    <section
      id="hero"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className="relative flex min-h-[92svh] w-full flex-col justify-between overflow-hidden bg-[#08192C] pt-24 pb-10 text-white sm:pt-28 sm:pb-12"
    >
      {/* FULL-BLEED ANIMATED 3-BG IMAGE STAGE (Desktop + Dedicated Mobile Image) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={`modern-bg-${slide.id}-${desktopImg}-${mobileImg}`}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0, scale: 1.06 }}
            transition={{ duration: 0.95, ease: easeOutExpo }}
            className="absolute inset-0"
          >
            <picture className="block h-full w-full">
              {mobileImg ? <source media="(max-width: 767px)" srcSet={mobileImg} /> : null}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={desktopImg}
                alt=""
                className="h-full w-full object-cover object-center opacity-35"
              />
            </picture>
          </motion.div>
        </AnimatePresence>

        {/* Rich Glass Gradient Scrim + Animated Accent Aura */}
        <div
          className="sp-hero-scrim absolute inset-0"
          style={{
            background:
              "linear-gradient(120deg, rgba(6,18,32,0.92) 0%, rgba(11,31,53,0.78) 52%, rgba(8,25,44,0.88) 100%)",
          }}
        />
        <motion.div
          animate={{
            background: `radial-gradient(56% 56% at 72% 48%, ${slide.glow}, transparent 72%)`,
          }}
          transition={{ duration: 0.85 }}
          className="absolute inset-0"
        />
      </div>

      {/* MAIN 2-COLUMN MODERN SHAPES STAGE */}
      <div className="souq-container relative z-10 my-auto grid items-center gap-10 py-6 lg:grid-cols-12 lg:gap-12">
        {/* LEFT: EDITORIAL COPY & CTA */}
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={`shape-copy-${slide.id}-${locale}`}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.58, ease: easeOutExpo }}
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 backdrop-blur-md ring-1 ring-white/15">
                <Sparkles size={13} style={{ color: slide.accent }} />
                <span
                  className="text-[11px] font-black uppercase tracking-[0.18em]"
                  style={{ color: slide.accent }}
                >
                  {isAr ? slide.tagAr : slide.tagEn}
                </span>
              </div>

              <h1
                className="font-display font-black leading-[1.03] tracking-[-0.03em] text-white [text-wrap:balance]"
                style={{
                  fontSize: "calc(clamp(2.25rem, 5vw, 4.5rem) * var(--souq-hero-title-scale, 1))",
                  textShadow: "0 14px 40px rgba(4, 12, 24, 0.55)",
                }}
              >
                {titleLines.map((line, i) => (
                  <span
                    key={`${slide.id}-sl-${i}`}
                    className="block"
                    style={i === 1 ? { color: slide.accent } : undefined}
                  >
                    {line}
                  </span>
                ))}
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/84 sm:text-base">
                {desc}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={installHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold btn-shine inline-flex items-center gap-2.5 whitespace-nowrap rounded-full px-7 py-3.5 text-xs font-black uppercase tracking-[0.14em] shadow-2xl transition hover:-translate-y-0.5 sm:text-sm"
                  style={{ background: slide.accent, color: "#0B1F35" }}
                >
                  <span>{isAr ? slide.ctaAr : slide.ctaEn}</span>
                  <ArrowUpRight size={17} />
                </a>

                <a
                  href={`/${locale}/themes`}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white/10 px-6 py-3.5 text-xs font-extrabold tracking-wide text-white backdrop-blur-md ring-1 ring-white/18 transition hover:bg-white/20 sm:text-sm"
                >
                  <span>{isAr ? "استعرض المتاجر الحية" : "Explore Live Stores"}</span>
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT: MORPHING MODERN GEOMETRIC SHAPE SHOWCASE FRAME */}
        <div className="relative flex items-center justify-center lg:col-span-6">
          {/* Animated Orbiting Geometric Ring Behind Shape */}
          <motion.div
            aria-hidden
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute h-[310px] w-[310px] rounded-full border border-dashed sm:h-[420px] sm:w-[420px]"
            style={{ borderColor: `${slide.accent}55` }}
          />
          <motion.div
            aria-hidden
            animate={{ rotate: -360 }}
            transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute h-[260px] w-[260px] rounded-[36%] border sm:h-[360px] sm:w-[360px]"
            style={{ borderColor: "rgba(255,255,255,0.14)" }}
          />

          <div className="relative w-full max-w-[460px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`shape-frame-${slide.id}-${desktopImg}-${mobileImg}`}
                initial={shapeMotion.initial}
                animate={shapeMotion.animate}
                exit={shapeMotion.exit}
                transition={shapeMotion.transition}
                style={shapeStyle}
                className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#0E243B] shadow-[0_34px_90px_-18px_rgba(0,0,0,0.75)] ring-2 ring-white/20"
              >
                <picture className="block h-full w-full">
                  {mobileImg ? <source media="(max-width: 767px)" srcSet={mobileImg} /> : null}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={desktopImg}
                    alt={titleLines.join(" ")}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                </picture>
                <div
                  aria-hidden
                  className="sp-media-scrim pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(8,25,44,0.06) 0%, rgba(8,25,44,0.52) 100%)",
                  }}
                />
              </motion.div>
            </AnimatePresence>

            {/* Floating Glass Metric Badge */}
            <motion.div
              key={`metric-${slide.id}`}
              initial={{ opacity: 0, y: 16, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.15, ease: easeOutExpo }}
              className="absolute -bottom-3 start-4 z-20 flex items-center gap-2.5 rounded-2xl bg-[#0B1F35]/85 px-4 py-2.5 backdrop-blur-xl ring-1 ring-white/20 shadow-2xl"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: slide.accent, boxShadow: `0 0 12px ${slide.accent}` }}
              />
              <span className="text-xs font-black tracking-wide text-white">
                {isAr ? slide.metricAr : slide.metricEn}
              </span>
            </motion.div>

            {/* Top-Right Slide Number Pill */}
            <div className="absolute end-4 top-4 z-20 rounded-full bg-[#0B1F35]/80 px-3.5 py-1.5 font-mono text-[11px] font-black text-white backdrop-blur-md ring-1 ring-white/20">
              {slide.num} / 03
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM 3-SLIDE INTERACTIVE THUMBNAIL STRIP & CONTROLS */}
      <div className="souq-container relative z-10 mt-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="grid flex-1 grid-cols-3 gap-2.5 sm:gap-4">
            {MODERN_SHAPE_SLIDES.map((s, i) => {
              const active = i === idx;
              const thumbImg = config.heroSlides?.slider3?.[i] || s.defaultImage;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goTo(i)}
                  className={`group flex items-center gap-2.5 rounded-2xl p-2 text-start backdrop-blur-md transition ${
                    active
                      ? "bg-white/15 ring-1 ring-white/35"
                      : "bg-white/5 ring-1 ring-white/10 hover:bg-white/10"
                  }`}
                >
                  <div className="hidden h-10 w-12 shrink-0 overflow-hidden rounded-xl sm:block">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={thumbImg} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center gap-1.5">
                      <span
                        className="font-mono text-[10px] font-black"
                        style={{ color: active ? s.accent : "rgba(255,255,255,0.45)" }}
                      >
                        {s.num}
                      </span>
                      <span className="truncate text-[11px] font-extrabold text-white">
                        {(isAr
                          ? config.heroSlideTexts?.slider3?.[i]?.titleAr
                          : config.heroSlideTexts?.slider3?.[i]?.titleEn
                        )?.split("/")[0]?.trim() ||
                          (isAr ? s.titleAr : s.titleEn).split("/")[0].trim()}
                      </span>
                    </div>
                    <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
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
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            <button
              type="button"
              onClick={() => setLocalPaused((v) => !v)}
              aria-label={autoPlay ? "Pause" : "Play"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md ring-1 ring-white/18 transition hover:bg-white/20"
            >
              {autoPlay ? <Pause size={14} /> : <Play size={14} />}
            </button>
            <button
              type="button"
              onClick={goPrev}
              aria-label={isAr ? "السابق" : "Previous"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md ring-1 ring-white/18 transition hover:bg-white hover:text-[#0B1F35]"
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
