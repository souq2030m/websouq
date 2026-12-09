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
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import { easeOutExpo } from "@/lib/motion";
import {
  DEFAULT_HERO_SLIDES,
  useStoreCustomizer,
  type HeroShapeStyle,
} from "@/lib/storeCustomizer";

type ShapeSlide = {
  id: string;
  num: string;
  defaultShape: Exclude<HeroShapeStyle, "auto">;
  tagAr: string;
  tagEn: string;
  titleAr: string;
  titleEn: string;
  hookAr: string;
  hookEn: string;
  ctaAr: string;
  ctaEn: string;
  accent: string;
  defaultImage: string;
};

const MODERN_SHAPE_SLIDES: ShapeSlide[] = [
  {
    id: "shape-01",
    num: "01",
    defaultShape: "arch",
    tagAr: "عمولة 0% · تصميم فاخر",
    tagEn: "0% COMMISSION · LUXURY DESIGN",
    titleAr: "أطلق متجرك / خلال دقائق.",
    titleEn: "Launch Your Store / In Minutes.",
    hookAr: "مدى، Apple Pay وتمارا جاهزة من أول يوم.",
    hookEn: "Mada, Apple Pay & Tamara ready out of the box.",
    ctaAr: "أطلق متجرك الآن",
    ctaEn: "LAUNCH YOUR STORE",
    accent: "#DFC388",
    defaultImage: DEFAULT_HERO_SLIDES.slider3[0],
  },
  {
    id: "shape-02",
    num: "02",
    defaultShape: "diagonal",
    tagAr: "استوديو الذكاء · مبيعات أعلى",
    tagEn: "AI STUDIO · HIGHER SALES",
    titleAr: "حوّل كل زيارة / إلى مبيعة.",
    titleEn: "Turn Every Click / Into a Sale.",
    hookAr: "تصاميم ذكية وطلبات واتساب بضغطة زر.",
    hookEn: "AI creatives & WhatsApp ordering in one click.",
    ctaAr: "جرّب استوديو الذكاء",
    ctaEn: "TRY AI STUDIO",
    accent: "#7CC8CE",
    defaultImage: DEFAULT_HERO_SLIDES.slider3[1],
  },
  {
    id: "shape-03",
    num: "03",
    defaultShape: "organic",
    tagAr: "سحابة سريعة · دعم الرياض",
    tagEn: "FAST CLOUD · RIYADH SUPPORT",
    titleAr: "لوحة واحدة. / نمو بلا حدود.",
    titleEn: "One Dashboard. / Unlimited Growth.",
    hookAr: "سرعة 0.4 ثانية وفواتير ZATCA تلقائية.",
    hookEn: "0.4s speed & automatic ZATCA e-invoicing.",
    ctaAr: "افتح متجرك الآن",
    ctaEn: "OPEN YOUR STORE",
    accent: "#5EEAD4",
    defaultImage: DEFAULT_HERO_SLIDES.slider3[2],
  },
];

function getShapeFrameStyle(shape: Exclude<HeroShapeStyle, "auto">): CSSProperties {
  switch (shape) {
    case "arch":
      return { borderRadius: "190px 190px 30px 30px" };
    case "diagonal":
      return { clipPath: "polygon(12% 0%, 100% 0%, 88% 100%, 0% 100%)", borderRadius: "20px" };
    case "organic":
      return { borderRadius: "42% 58% 60% 40% / 44% 46% 54% 56%" };
    case "circle":
      return { borderRadius: "9999px" };
    case "hexagon":
      return {
        clipPath: "polygon(25% 4%, 75% 4%, 98% 50%, 75% 96%, 25% 96%, 2% 50%)",
      };
  }
}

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
  const [localPaused, setLocalPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const autoPlay = config.carouselAutoPlay && !localPaused;
  const intervalSec = Math.max(3, Math.min(12, config.carouselIntervalSec || 6));
  const slide = MODERN_SHAPE_SLIDES[idx];

  const goNext = useCallback(() => {
    setIdx((p) => (p + 1) % MODERN_SHAPE_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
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

  const hookText =
    (isAr ? slideTextOverride?.subtitleAr : slideTextOverride?.subtitleEn)?.trim() ||
    (idx === 0 && overrideSubtitle ? overrideSubtitle : isAr ? slide.hookAr : slide.hookEn);

  const desktopImg = config.heroSlides?.slider3?.[idx] || slide.defaultImage;
  const mobileImg = config.heroSlidesMobile?.slider3?.[idx] || "";

  const activeShape: Exclude<HeroShapeStyle, "auto"> =
    config.heroShapeStyle && config.heroShapeStyle !== "auto"
      ? config.heroShapeStyle
      : slide.defaultShape;
  const shapeStyle = getShapeFrameStyle(activeShape);

  const showPrimary = config.heroShowPrimaryBtn ?? true;
  const primaryHref = config.heroPrimaryBtnUrl?.trim() || installHref;
  const showSecondary = config.heroShowSecondaryBtn ?? true;
  const secondaryHref = config.heroSecondaryBtnUrl?.trim() || `/${locale}/themes`;

  const heroAlign = config.sections.hero?.align ?? "inherit";
  const copyAlignClass =
    heroAlign === "center"
      ? "text-center flex flex-col items-center"
      : heroAlign === "end"
        ? "text-end flex flex-col items-end"
        : "text-start";
  const btnAlignClass =
    heroAlign === "center"
      ? "justify-center"
      : heroAlign === "end"
        ? "justify-end"
        : "justify-start";

  return (
    <section
      id="hero"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className="relative flex min-h-[90svh] w-full flex-col justify-between overflow-hidden bg-[#08192C] pt-24 pb-10 text-white sm:pt-28 sm:pb-12"
    >
      {/* LIGHTWEIGHT FULL-BLEED 3-BG IMAGE BACKDROP (Pure GPU opacity/scale) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={`modern-bg-${slide.id}-${desktopImg}-${mobileImg}`}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: easeOutExpo }}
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

        <div
          className="sp-hero-scrim absolute inset-0"
          style={{
            background:
              "linear-gradient(120deg, rgba(6,18,32,0.92) 0%, rgba(11,31,53,0.78) 55%, rgba(8,25,44,0.88) 100%)",
          }}
        />
      </div>

      {/* MAIN 2-COLUMN STAGE (Minimal Hook Text + Dynamic Geometric Shape) */}
      <div className="souq-container relative z-10 my-auto grid items-center gap-8 py-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={`shape-copy-${slide.id}-${locale}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: easeOutExpo }}
              className={copyAlignClass}
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 ring-1 ring-white/15">
                <Sparkles size={12} style={{ color: slide.accent }} />
                <span
                  className="text-[10.5px] font-black uppercase tracking-[0.18em]"
                  style={{ color: slide.accent }}
                >
                  {isAr ? slide.tagAr : slide.tagEn}
                </span>
              </div>

              <h1
                className="font-display font-black leading-[1.03] tracking-[-0.03em] text-white [text-wrap:balance]"
                style={{
                  fontSize: "calc(clamp(2.3rem, 5.2vw, 4.7rem) * var(--souq-hero-title-scale, 1))",
                  textShadow: "0 12px 34px rgba(4, 12, 24, 0.5)",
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

              <p className="mt-4 max-w-md text-sm font-medium text-white/85 sm:text-base">
                {hookText}
              </p>

              {showPrimary || showSecondary ? (
                <div className={`mt-7 flex flex-wrap items-center gap-3 ${btnAlignClass}`}>
                  {showPrimary ? (
                    <a
                      href={primaryHref}
                      target={primaryHref.startsWith("http") ? "_blank" : undefined}
                      rel={primaryHref.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="btn btn-gold btn-shine inline-flex items-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-xs font-black uppercase tracking-[0.14em] shadow-xl transition hover:-translate-y-0.5 sm:text-sm"
                      style={{ background: slide.accent, color: "#0B1F35" }}
                    >
                      <span>{isAr ? slide.ctaAr : slide.ctaEn}</span>
                      <ArrowUpRight size={16} />
                    </a>
                  ) : null}

                  {showSecondary ? (
                    <a
                      href={secondaryHref}
                      target={secondaryHref.startsWith("http") ? "_blank" : undefined}
                      rel={secondaryHref.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white/10 px-5 py-3.5 text-xs font-extrabold tracking-wide text-white ring-1 ring-white/20 transition hover:bg-white/20 sm:text-sm"
                    >
                      <span>{isAr ? "استعرض المتاجر" : "Explore Stores"}</span>
                    </a>
                  ) : null}
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT: CUSTOMIZABLE GEOMETRIC SHAPE SHOWCASE FRAME */}
        <div className="relative flex items-center justify-center lg:col-span-6">
          <div className="relative w-full max-w-[440px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`shape-frame-${slide.id}-${activeShape}-${desktopImg}-${mobileImg}`}
                initial={{ opacity: 0, scale: 0.93 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.55, ease: easeOutExpo }}
                style={shapeStyle}
                className="relative aspect-[4/4] w-full overflow-hidden bg-[#0E243B] shadow-2xl ring-2 ring-white/20 transition-[border-radius] duration-500"
              >
                <picture className="block h-full w-full">
                  {mobileImg ? <source media="(max-width: 767px)" srcSet={mobileImg} /> : null}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={desktopImg}
                    alt={titleLines.join(" ")}
                    className="h-full w-full object-cover object-center"
                  />
                </picture>
                <div
                  aria-hidden
                  className="sp-media-scrim pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(8,25,44,0.05) 0%, rgba(8,25,44,0.45) 100%)",
                  }}
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute end-4 top-4 z-20 rounded-full bg-[#0B1F35]/80 px-3 py-1 font-mono text-[11px] font-black text-white ring-1 ring-white/20">
              {slide.num} / 03
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM COMPACT CONTROLS */}
      <div className="souq-container relative z-10 mt-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-1 items-center gap-2 sm:gap-3">
            {MODERN_SHAPE_SLIDES.map((s, i) => {
              const active = i === idx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                    active
                      ? "bg-white text-[#0B1F35]"
                      : "bg-white/10 text-white/75 hover:bg-white/20 hover:text-white"
                  }`}
                >
                  <span className="font-mono text-[10px] font-black">{s.num}</span>
                  <span className="hidden sm:inline">
                    {(isAr
                      ? config.heroSlideTexts?.slider3?.[i]?.titleAr
                      : config.heroSlideTexts?.slider3?.[i]?.titleEn
                    )?.split("/")[0]?.trim() ||
                      (isAr ? s.titleAr : s.titleEn).split("/")[0].trim()}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLocalPaused((v) => !v)}
              aria-label={autoPlay ? "Pause" : "Play"}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-white/20"
            >
              {autoPlay ? <Pause size={13} /> : <Play size={13} />}
            </button>
            <button
              type="button"
              onClick={goPrev}
              aria-label={isAr ? "السابق" : "Previous"}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-white hover:text-[#0B1F35]"
            >
              {isAr ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={isAr ? "التالي" : "Next"}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0B1F35] transition hover:brightness-95"
            >
              {isAr ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
