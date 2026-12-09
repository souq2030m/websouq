"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { onboardingUrl } from "@/lib/env";
import { easeOutExpo } from "@/lib/motion";
import { useSectionConfig, useStoreCustomizer } from "@/lib/storeCustomizer";
import { CustomizableSection } from "./CustomizableSection";
import { HeroCinemaVideoSlider } from "./HeroCinemaVideoSlider";
import { HeroModernShapesSlider } from "./HeroModernShapesSlider";

/* ==========================================================================
   DATA: SLIDER 01 (4-CHAPTER VERTICAL SCROLL PARALLAX)
   ========================================================================== */
type ParallaxChapter = {
  id: string;
  num: string;
  badgeAr: string;
  badgeEn: string;
  giantWordAr: string;
  giantWordEn: string;
  taglineAr: string;
  taglineEn: string;
  bodyAr: string;
  bodyEn: string;
  ctaAr: string;
  ctaEn: string;
  image: string;
  taglineColor: string;
  ctaBg: string;
  ctaText: string;
  glowColor: string;
  particles?: boolean;
};

const PARALLAX_CHAPTERS: ParallaxChapter[] = [
  {
    id: "chapter-launch",
    num: "01",
    badgeAr: "عمولة مبيعات 0% · جاهز بدقائق",
    badgeEn: "0% Sales Commission · Ready in Minutes",
    giantWordAr: "التأسيس",
    giantWordEn: "LAUNCH",
    taglineAr: "أطلق متجرك في السعودية بدقائق — بدون برمجة.",
    taglineEn: "Launch Your Saudi Store in Minutes — Zero Code.",
    bodyAr:
      "مدى، Apple Pay، تابي، تمارا وشركات الشحن (سمسا، أرامكس، DHL) مربوطة وجاهزة من أول يوم.",
    bodyEn:
      "Mada, Apple Pay, Tabby, Tamara & local shipping (SMSA, Aramex, DHL) pre-connected out of the box.",
    ctaAr: "أطلق متجرك الآن",
    ctaEn: "LAUNCH YOUR STORE",
    image: "/images/souq-parallax-launch.jpg",
    taglineColor: "#F2C96B",
    ctaBg: "#DFC388",
    ctaText: "#0B1F35",
    glowColor: "rgba(197, 168, 110, 0.30)",
  },
  {
    id: "chapter-aistudio",
    num: "02",
    badgeAr: "استوديو الذكاء الاصطناعي · تجارة اجتماعية",
    badgeEn: "AI Design Studio · Social Commerce",
    giantWordAr: "الذكاء",
    giantWordEn: "AI STUDIO",
    taglineAr: "ليس مجرد متجر — حوّل كل زيارة إلى مبيعة فعلية.",
    taglineEn: "Turn Every Click Into a Real Sale.",
    bodyAr:
      "تصاميم منتجات بالذكاء الاصطناعي، طلبات واتساب، روابط تيك توك وإنستغرام، وعروض رمضان والعيد بضغطة زر.",
    bodyEn:
      "Built-in AI product creatives, WhatsApp ordering, TikTok & Instagram links, and one-click Ramadan campaigns.",
    ctaAr: "جرّب استوديو الذكاء",
    ctaEn: "TRY AI STUDIO",
    image: "/images/souq-parallax-aistudio.jpg",
    taglineColor: "#8EE1E6",
    ctaBg: "#7CC8CE",
    ctaText: "#0B1F35",
    glowColor: "rgba(124, 200, 206, 0.32)",
  },
  {
    id: "chapter-growth",
    num: "03",
    badgeAr: "سحابة متعددة المتاجر · عربية أولاً",
    badgeEn: "Multi-Store Cloud · Arabic-First",
    giantWordAr: "التحكم",
    giantWordEn: "CONTROL",
    taglineAr: "لوحة تحكم واحدة. نمو بلا حدود.",
    taglineEn: "One Dashboard. Unlimited Growth.",
    bodyAr:
      "أدر متاجرك، المخزون، الكوبونات والتقارير من لوحة عربية وإنجليزية سريعة — مع دعم فني محلي من الرياض.",
    bodyEn:
      "Manage multiple stores, inventory, coupons & reports in Arabic + English — backed by local Riyadh support.",
    ctaAr: "افتح متجرك الآن",
    ctaEn: "OPEN YOUR STORE",
    image: "/images/souq-parallax-growth.jpg",
    taglineColor: "#F5D07A",
    ctaBg: "#DFC388",
    ctaText: "#0B1F35",
    glowColor: "rgba(223, 195, 136, 0.32)",
  },
  {
    id: "chapter-scale",
    num: "04",
    badgeAr: "سحابة مواسم الذروة · استقرار 99.9%",
    badgeEn: "Peak Season Cloud · 99.9% Uptime",
    giantWordAr: "التوسّع",
    giantWordEn: "SCALE",
    taglineAr: "جاهز لرمضان واليوم الوطني بدون توقف.",
    taglineEn: "Built for Ramadan & National Day Peaks.",
    bodyAr:
      "سرعة 0.4 ثانية، فوترة زكاة وضريبة ZATCA تلقائية، وإدارة مستودعات وفروع لآلاف الطلبات.",
    bodyEn:
      "0.4s page speed, automatic ZATCA e-invoicing, and multi-warehouse fulfillment at peak scale.",
    ctaAr: "أطلق متجرك الآن",
    ctaEn: "LAUNCH YOUR STORE",
    image: "/images/souq-parallax-scale.jpg",
    taglineColor: "#FFFFFF",
    ctaBg: "#7CC8CE",
    ctaText: "#0B1F35",
    glowColor: "rgba(124, 200, 206, 0.35)",
    particles: true,
  },
];

/* ==========================================================================
   DATA: SLIDER 02 (MINIMAL TYPOGRAPHY WEBSITE SLIDER)
   ========================================================================== */
type TypographySlide = {
  id: string;
  num: string;
  kickerAr: string;
  kickerEn: string;
  line1Ar: string;
  line2Ar: string;
  line3Ar: string;
  line1En: string;
  line2En: string;
  line3En: string;
  bodyAr: string;
  bodyEn: string;
  ctaAr: string;
  ctaEn: string;
  metaAr: string;
  metaEn: string;
  image: string;
};

const MINIMAL_TYPO_SLIDES: TypographySlide[] = [
  {
    id: "typo-01",
    num: "01",
    kickerAr: "عمولة مبيعات 0% · جاهز بدقائق",
    kickerEn: "0% COMMISSION · READY IN MINUTES",
    line1Ar: "أطلق متجرك",
    line2Ar: "في السعودية",
    line3Ar: "بدون برمجة.",
    line1En: "Launch Your",
    line2En: "Saudi Store",
    line3En: "Zero Code.",
    bodyAr:
      "مدى، Apple Pay، تابي، تمارا وشركات الشحن (سمسا، أرامكس، DHL) مربوطة وجاهزة من أول يوم.",
    bodyEn:
      "Mada, Apple Pay, Tabby, Tamara & local shipping (SMSA, Aramex, DHL) pre-connected out of the box.",
    ctaAr: "أطلق متجرك الآن",
    ctaEn: "Launch Your Store",
    metaAr: "0% عمولة مبيعات · استعرض المتاجر الحية",
    metaEn: "0% Commission · Live in Minutes",
    image: "/images/souq-parallax-launch.jpg",
  },
  {
    id: "typo-02",
    num: "02",
    kickerAr: "استوديو الذكاء الاصطناعي · تجارة اجتماعية",
    kickerEn: "AI DESIGN STUDIO · SOCIAL COMMERCE",
    line1Ar: "حوّل كل",
    line2Ar: "زيارة فوراً",
    line3Ar: "إلى مبيعة.",
    line1En: "Turn Every",
    line2En: "Single Click",
    line3En: "Into a Sale.",
    bodyAr:
      "استوديو تصميم بالذكاء الاصطناعي، طلبات واتساب، روابط تيك توك وإنستغرام، وعروض رمضان والعيد بضغطة زر.",
    bodyEn:
      "Built-in AI product creatives, WhatsApp ordering, TikTok & Instagram links, and one-click Ramadan campaigns.",
    ctaAr: "جرّب استوديو الذكاء",
    ctaEn: "Try AI Studio",
    metaAr: "تصاميم ذكية · طلبات واتساب مباشرة",
    metaEn: "AI Creatives · WhatsApp Ordering",
    image: "/images/souq-parallax-aistudio.jpg",
  },
  {
    id: "typo-03",
    num: "03",
    kickerAr: "سحابة متعددة المتاجر · عربية أولاً",
    kickerEn: "MULTI-STORE CLOUD · ARABIC-FIRST",
    line1Ar: "لوحة واحدة.",
    line2Ar: "نمو سريع",
    line3Ar: "بلا حدود.",
    line1En: "One Cockpit.",
    line2En: "Unlimited",
    line3En: "Growth.",
    bodyAr:
      "أدر متاجرك، المخزون، الكوبونات والتقارير من لوحة عربية وإنجليزية سريعة — مع دعم فني محلي من الرياض.",
    bodyEn:
      "Manage multiple stores, inventory, coupons & reports from one fast Arabic + English cockpit — with Riyadh support.",
    ctaAr: "افتح متجرك الآن",
    ctaEn: "Open Your Store",
    metaAr: "دعم فني من الرياض · فواتير ZATCA",
    metaEn: "Local Riyadh Support · ZATCA Ready",
    image: "/images/souq-parallax-growth.jpg",
  },
];

/* ==========================================================================
   DATA: SLIDER 03 (SPLIT-COLOR LAPTOP MOCKUP & ANIMATED CHARTS HERO)
   3 Distinct Color Themes · Center MacBook Mockup · 3 Unique Smooth In/Out Transitions
   ========================================================================== */
type ChartSlideId = "magenta-wave" | "ocean-bars" | "emerald-spline";

type ChartSlideMeta = {
  id: ChartSlideId;
  num: string;
  tagAr: string;
  tagEn: string;
  titleLine1Ar: string;
  titleLine2Ar: string;
  titleLine1En: string;
  titleLine2En: string;
  descAr: string;
  descEn: string;
  ctaAr: string;
  ctaEn: string;
  leftBg: string;
  rightBg: string;
  accent: string;
  accentBright: string;
  glowRgba: string;
};

const CHART_SLIDES: ChartSlideMeta[] = [
  {
    id: "magenta-wave",
    num: "01",
    tagAr: "عمولة 0% · بدون برمجة",
    tagEn: "0% COMMISSION · ZERO CODE",
    titleLine1Ar: "أطلق متجرك",
    titleLine2Ar: "خلال دقائق.",
    titleLine1En: "Launch Your Store",
    titleLine2En: "In Minutes.",
    descAr:
      "مدى، Apple Pay، تابي، تمارا وشركات الشحن السعودية مربوطة وجاهزة من أول يوم.",
    descEn:
      "Mada, Apple Pay, Tabby, Tamara & local Saudi shipping ready out of the box.",
    ctaAr: "أطلق متجرك الآن",
    ctaEn: "LAUNCH YOUR STORE",
    leftBg: "#050108",
    rightBg: "#5E0042",
    accent: "#9E126D",
    accentBright: "#E337A9",
    glowRgba: "rgba(214, 31, 150, 0.34)",
  },
  {
    id: "ocean-bars",
    num: "02",
    tagAr: "استوديو ذكي · تجارة اجتماعية",
    tagEn: "AI STUDIO · SOCIAL COMMERCE",
    titleLine1Ar: "حوّل كل زيارة",
    titleLine2Ar: "إلى مبيعة.",
    titleLine1En: "Turn Every Click",
    titleLine2En: "Into a Sale.",
    descAr:
      "تصاميم منتجات ذكية، طلبات واتساب، روابط تيك توك وعروض رمضان بضغطة زر.",
    descEn:
      "AI product creatives, WhatsApp ordering, TikTok links & Ramadan campaigns in one click.",
    ctaAr: "جرّب استوديو الذكاء",
    ctaEn: "TRY AI STUDIO",
    leftBg: "#02090F",
    rightBg: "#00749B",
    accent: "#00AEEB",
    accentBright: "#18CCFF",
    glowRgba: "rgba(0, 184, 255, 0.32)",
  },
  {
    id: "emerald-spline",
    num: "03",
    tagAr: "سحابة متعددة المتاجر · دعم الرياض",
    tagEn: "MULTI-STORE CLOUD · RIYADH SUPPORT",
    titleLine1Ar: "لوحة واحدة.",
    titleLine2Ar: "نمو بلا حدود.",
    titleLine1En: "One Dashboard.",
    titleLine2En: "Unlimited Growth.",
    descAr:
      "أدر متاجرك، المخزون، الكوبونات وتقارير الزكاة من لوحة عربية وإنجليزية سريعة.",
    descEn:
      "Manage stores, stock, coupons & ZATCA reports from one fast Arabic + English panel.",
    ctaAr: "افتح متجرك الآن",
    ctaEn: "OPEN YOUR STORE",
    leftBg: "#020A09",
    rightBg: "#006B5E",
    accent: "#00B894",
    accentBright: "#2CE5B8",
    glowRgba: "rgba(44, 229, 184, 0.3)",
  },
];

// Slide 1: Overlapping Dual Wave Area Graph (0-800 Y, 10-80 X)
const WAVE_POINTS = [
  { x: 46, yTop: 158, yBot: 176, label: "10", metric: "145K SAR" },
  { x: 108, yTop: 120, yBot: 150, label: "20", metric: "290K SAR" },
  { x: 170, yTop: 94, yBot: 144, label: "30", metric: "485K SAR" },
  { x: 232, yTop: 64, yBot: 162, label: "40", metric: "690K SAR" },
  { x: 294, yTop: 92, yBot: 192, label: "50", metric: "580K SAR" },
  { x: 356, yTop: 146, yBot: 138, label: "60", metric: "640K SAR" },
  { x: 418, yTop: 96, yBot: 194, label: "70", metric: "730K SAR" },
  { x: 478, yTop: 112, yBot: 184, label: "80", metric: "795K SAR" },
];

const CONSTELLATION_NODES = [
  { cx: 88, cy: 52, r: 3.2 },
  { cx: 156, cy: 108, r: 4 },
  { cx: 214, cy: 48, r: 2.8 },
  { cx: 292, cy: 146, r: 3.6 },
  { cx: 368, cy: 64, r: 3.8 },
  { cx: 444, cy: 118, r: 3 },
  { cx: 132, cy: 218, r: 3.4 },
  { cx: 274, cy: 224, r: 4.2 },
  { cx: 412, cy: 228, r: 3.4 },
];

// Slide 2: Grouped Twin Vertical Bar Chart (0-78 Y, 7 Years)
const OCEAN_BAR_GROUPS = [
  { year: "2020", souq: 50, market: 44 },
  { year: "2021", souq: 70, market: 52 },
  { year: "2022", souq: 60, market: 56 },
  { year: "2023", souq: 50, market: 34 },
  { year: "2024", souq: 58, market: 33 },
  { year: "2025", souq: 46, market: 41 },
  { year: "2026", souq: 74, market: 58 },
];

const OCEAN_BOKEH = [
  { left: "12%", top: "24%", size: 10, delay: 0 },
  { left: "26%", top: "68%", size: 16, delay: 0.7 },
  { left: "38%", top: "18%", size: 8, delay: 1.4 },
  { left: "44%", top: "78%", size: 14, delay: 0.3 },
  { left: "62%", top: "22%", size: 12, delay: 1.1 },
  { left: "78%", top: "72%", size: 18, delay: 0.5 },
  { left: "88%", top: "30%", size: 9, delay: 1.6 },
];

// Slide 3: Multi-Peak Dual Spline Area Graph (0-12 Y, live throughput X)
const EMERALD_X_TICKS = [
  { x: 48, label: "142", peakVal: "9.8×" },
  { x: 118, label: "232", peakVal: "7.9×" },
  { x: 188, label: "271", peakVal: "10.1×" },
  { x: 258, label: "234", peakVal: "8.2×" },
  { x: 328, label: "166", peakVal: "9.1×" },
  { x: 398, label: "180", peakVal: "8.9×" },
  { x: 468, label: "135", peakVal: "11.2×" },
];

const SNOW_PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 6) % 94}%`,
  size: 2.5 + (i % 3) * 1.4,
  duration: 8 + (i % 4) * 2.2,
  delay: (i % 6) * 0.9,
  opacity: 0.34 + (i % 3) * 0.14,
}));

/* ==========================================================================
   SLIDER 03: SPLIT-COLOR LAPTOP MOCKUP & ANIMATED CHARTS HERO
   ========================================================================== */
function ChartsGraphsHero({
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
  const { config: customizerConfig } = useStoreCustomizer();
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [localPaused, setLocalPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [activeWaveNode, setActiveWaveNode] = useState(3);
  const [activeBarIdx, setActiveBarIdx] = useState(6);
  const [activePeakIdx, setActivePeakIdx] = useState(6);

  const autoPlay = customizerConfig.carouselAutoPlay && !localPaused;

  const slide = CHART_SLIDES[activeIdx];

  const goTo = useCallback(
    (nextIdx: number) => {
      setDirection(nextIdx >= activeIdx ? 1 : -1);
      setActiveIdx(nextIdx);
    },
    [activeIdx],
  );

  const goNext = useCallback(() => {
    setDirection(1);
    setActiveIdx((p) => (p + 1) % CHART_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActiveIdx((p) => (p - 1 + CHART_SLIDES.length) % CHART_SLIDES.length);
  }, []);

  useEffect(() => {
    if (!autoPlay || hovered) return;
    const ms = Math.max(3, Math.min(12, customizerConfig.carouselIntervalSec || 6)) * 1000;
    const t = window.setInterval(goNext, ms);
    return () => window.clearInterval(t);
  }, [autoPlay, hovered, goNext, customizerConfig.carouselIntervalSec]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        if (isAr) goPrev();
        else goNext();
      } else if (e.key === "ArrowLeft") {
        if (isAr) goNext();
        else goPrev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, isAr]);

  // 3 DISTINCT SMOOTH IN/OUT TRANSITION PRESETS (one unique choreography per slide!)
  const leftTextMotion =
    slide.id === "magenta-wave"
      ? {
          initial: { opacity: 0, x: direction * 44 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: -direction * 36 },
          transition: { duration: 0.62, ease: easeOutExpo },
        }
      : slide.id === "ocean-bars"
        ? {
            initial: { opacity: 0, y: 36 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -28 },
            transition: { duration: 0.58, ease: easeOutExpo },
          }
        : {
            initial: { opacity: 0, scale: 0.94, filter: "blur(8px)" },
            animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
            exit: { opacity: 0, scale: 1.04, filter: "blur(6px)" },
            transition: { duration: 0.64, ease: easeOutExpo },
          };

  const rightTextMotion =
    slide.id === "magenta-wave"
      ? {
          initial: { opacity: 0, x: -direction * 36 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: direction * 30 },
          transition: { duration: 0.62, delay: 0.06, ease: easeOutExpo },
        }
      : slide.id === "ocean-bars"
        ? {
            initial: { opacity: 0, y: -28 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: 26 },
            transition: { duration: 0.58, delay: 0.06, ease: easeOutExpo },
          }
        : {
            initial: { opacity: 0, scale: 0.95, filter: "blur(8px)" },
            animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
            exit: { opacity: 0, scale: 1.03, filter: "blur(6px)" },
            transition: { duration: 0.64, delay: 0.06, ease: easeOutExpo },
          };

  const screenMotion =
    slide.id === "magenta-wave"
      ? {
          initial: { opacity: 0, clipPath: "inset(0% 100% 0% 0%)" },
          animate: { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" },
          exit: { opacity: 0, clipPath: "inset(0% 0% 0% 100%)" },
          transition: { duration: 0.68, ease: easeOutExpo },
        }
      : slide.id === "ocean-bars"
        ? {
            initial: { opacity: 0, y: 26, scale: 0.94 },
            animate: { opacity: 1, y: 0, scale: 1 },
            exit: { opacity: 0, y: -22, scale: 0.96 },
            transition: { duration: 0.56, ease: easeOutExpo },
          }
        : {
            initial: { opacity: 0, scale: 1.07, filter: "blur(5px)" },
            animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
            exit: { opacity: 0, scale: 0.95, filter: "blur(5px)" },
            transition: { duration: 0.62, ease: easeOutExpo },
          };

  // Slide 1 smooth wave paths
  const magentaTopLine =
    "M 46 158 C 92 126, 134 102, 170 94 C 204 86, 214 66, 244 64 C 276 62, 312 124, 344 146 C 378 164, 404 98, 434 96 C 454 95, 466 106, 478 112";
  const magentaTopArea = `${magentaTopLine} L 478 242 L 46 242 Z`;
  const magentaBotLine =
    "M 46 176 C 84 156, 128 140, 170 144 C 210 148, 250 186, 294 192 C 328 196, 338 140, 366 138 C 394 136, 412 192, 444 192 C 458 192, 468 187, 478 184";
  const magentaBotArea = `${magentaBotLine} L 478 242 L 46 242 Z`;

  // Slide 3 multi-peak spline paths (exact reference wave rhythm!)
  const emeraldTopLine =
    "M 48 64 C 66 108, 76 152, 92 146 C 106 140, 114 96, 130 98 C 144 100, 152 122, 164 114 C 176 106, 182 54, 194 56 C 206 58, 212 164, 224 162 C 236 160, 240 98, 252 102 C 264 106, 270 128, 286 116 C 302 104, 314 108, 326 108 C 338 108, 348 80, 360 84 C 372 88, 380 130, 394 128 C 408 126, 416 84, 430 86 C 444 88, 452 134, 462 124 C 468 116, 472 78, 478 58";
  const emeraldTopArea = `${emeraldTopLine} L 478 238 L 48 238 Z`;
  const emeraldBotLine =
    "M 48 164 C 72 186, 86 206, 104 202 C 122 198, 134 182, 154 186 C 174 190, 184 152, 198 156 C 212 160, 220 206, 238 202 C 256 198, 266 184, 294 186 C 322 188, 336 182, 354 194 C 372 206, 386 202, 404 186 C 422 170, 444 184, 478 184";
  const emeraldBotArea = `${emeraldBotLine} L 478 238 L 48 238 Z`;

  const slide3TextOverride = customizerConfig.heroSlideTexts?.slider3?.[activeIdx];
  const customSlide3Title = (
    isAr ? slide3TextOverride?.titleAr : slide3TextOverride?.titleEn
  )?.trim();
  const customSlide3Parts = customSlide3Title
    ? customSlide3Title
        .split(/\s*\/\s*|\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean)
    : null;
  const customSlide3Sub = (
    isAr ? slide3TextOverride?.subtitleAr : slide3TextOverride?.subtitleEn
  )?.trim();

  const titleLine1 = customSlide3Parts
    ? customSlide3Parts[0]
    : activeIdx === 0 && overrideTitle
      ? overrideTitle
      : isAr
        ? slide.titleLine1Ar
        : slide.titleLine1En;
  const titleLine2 = customSlide3Parts
    ? customSlide3Parts.slice(1).join(" ")
    : activeIdx === 0 && overrideTitle
      ? ""
      : isAr
        ? slide.titleLine2Ar
        : slide.titleLine2En;
  const desc = customSlide3Sub
    ? customSlide3Sub
    : activeIdx === 0 && overrideSubtitle
      ? overrideSubtitle
      : isAr
        ? slide.descAr
        : slide.descEn;

  return (
    <section
      id="hero"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className="relative flex min-h-[88svh] w-full flex-col justify-between overflow-hidden pt-24 pb-10 text-white sm:pt-28 sm:pb-12"
    >
      {/* 50 / 50 SPLIT COLOR-MORPHING BACKDROP (Smooth animated color shift across all 3 slides!) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 flex flex-col lg:flex-row">
        {/* Optional per-slide custom background photo for Slider 03 (Desktop + Mobile) */}
        {customizerConfig.heroSlides?.slider3?.[activeIdx] ||
        customizerConfig.heroSlidesMobile?.slider3?.[activeIdx] ? (
          <div className="absolute inset-0 z-[1] overflow-hidden">
            <picture>
              {customizerConfig.heroSlidesMobile?.slider3?.[activeIdx] ? (
                <source
                  media="(max-width: 767px)"
                  srcSet={customizerConfig.heroSlidesMobile.slider3[activeIdx]}
                />
              ) : null}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={
                  customizerConfig.heroSlides?.slider3?.[activeIdx] ||
                  customizerConfig.heroSlidesMobile?.slider3?.[activeIdx] ||
                  ""
                }
                alt=""
                className="h-full w-full object-cover opacity-35 mix-blend-luminosity transition-all duration-700"
              />
            </picture>
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(110deg, ${slide.leftBg}CC 0%, ${slide.rightBg}A8 100%)`,
              }}
            />
          </div>
        ) : null}

        {/* DARK ATMOSPHERIC HALF */}
        <motion.div
          animate={{ backgroundColor: slide.leftBg }}
          transition={{ duration: 0.85, ease: easeOutExpo }}
          className="relative h-1/2 w-full overflow-hidden lg:h-full lg:w-1/2"
        >
          <motion.div
            animate={{
              background: `radial-gradient(68% 68% at 62% 50%, ${slide.glowRgba}, transparent 72%)`,
            }}
            transition={{ duration: 0.85 }}
            className="absolute inset-0"
          />
        </motion.div>

        {/* RICH SATURATED COLOR HALF (Magenta -> Ocean Blue -> Emerald Teal) */}
        <motion.div
          animate={{ backgroundColor: slide.rightBg }}
          transition={{ duration: 0.85, ease: easeOutExpo }}
          className="relative h-1/2 w-full overflow-hidden lg:h-full lg:w-1/2"
        >
          <div
            className="absolute inset-0 opacity-35"
            style={{
              background:
                "radial-gradient(80% 75% at 25% 40%, rgba(255,255,255,0.16), transparent 68%)",
            }}
          />
        </motion.div>
      </div>

      {/* SLIDE-SPECIFIC ATMOSPHERIC BACKGROUND MOTIF (Constellation / Bokeh / Circuit) */}
      <AnimatePresence mode="wait">
        {slide.id === "magenta-wave" ? (
          <motion.svg
            key="bg-constellation"
            aria-hidden
            viewBox="0 0 1200 640"
            preserveAspectRatio="xMidYMid slice"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.34 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
          >
            <g stroke="#E337A9" strokeOpacity="0.35" strokeWidth="1">
              <line x1="120" y1="120" x2="340" y2="210" />
              <line x1="340" y1="210" x2="210" y2="410" />
              <line x1="340" y1="210" x2="540" y2="140" />
              <line x1="540" y1="140" x2="780" y2="260" />
              <line x1="780" y1="260" x2="1020" y2="160" />
              <line x1="780" y1="260" x2="920" y2="490" />
              <line x1="210" y1="410" x2="500" y2="520" />
            </g>
            {[
              [120, 120, 4],
              [340, 210, 6],
              [210, 410, 5],
              [540, 140, 4],
              [780, 260, 5],
              [1020, 160, 4],
              [920, 490, 5],
              [500, 520, 4],
            ].map(([cx, cy, r], i) => (
              <motion.circle
                key={`bg-node-${i}`}
                cx={cx}
                cy={cy}
                r={r}
                fill="#F062C2"
                animate={{ opacity: [0.35, 0.95, 0.35], scale: [0.9, 1.25, 0.9] }}
                transition={{ duration: 3.4 + i * 0.4, repeat: Infinity }}
              />
            ))}
          </motion.svg>
        ) : slide.id === "ocean-bars" ? (
          <motion.div
            key="bg-bokeh"
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
          >
            {OCEAN_BOKEH.map((b, i) => (
              <motion.span
                key={`bokeh-${i}`}
                animate={{ y: [-14, 16, -14], opacity: [0.16, 0.44, 0.16] }}
                transition={{
                  duration: 5.5 + i * 0.6,
                  delay: b.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute rounded-full bg-[#4AD8FF] blur-[3px]"
                style={{ left: b.left, top: b.top, width: b.size, height: b.size }}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="bg-circuit"
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.16 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="pointer-events-none absolute inset-0 z-[1]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(44,229,184,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(44,229,184,0.45) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        )}
      </AnimatePresence>

      {/* EDGE-DOCKED NAVIGATION ARROWS (Desktop edges; mobile uses clean bottom pill controls so text never overlaps!) */}
      <button
        type="button"
        onClick={isAr ? goNext : goPrev}
        aria-label={isAr ? "التالي" : "Previous Slide"}
        className="absolute left-3 top-1/2 z-30 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-white md:flex sm:left-5"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        type="button"
        onClick={isAr ? goPrev : goNext}
        aria-label={isAr ? "السابق" : "Next Slide"}
        className="absolute right-0 top-1/2 z-30 hidden h-14 w-14 -translate-y-1/2 items-center justify-center bg-black/85 text-white shadow-xl transition hover:bg-black md:flex"
      >
        <ChevronRight size={22} />
      </button>

      {/* MAIN 3-COLUMN STAGE: Left Hook · Center MacBook Mockup · Right Hook Info */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1380px] items-center gap-6 px-5 py-6 sm:px-10 md:px-14 lg:grid-cols-12 lg:gap-6 lg:px-16">
        {/* LEFT COLUMN: Minimal High-Hook Accent Tag + Bold 2-Line Title */}
        <div className="flex flex-col justify-center lg:col-span-3 lg:pe-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={`left-hook-${slide.id}-${locale}`}
              initial={leftTextMotion.initial}
              animate={leftTextMotion.animate}
              exit={leftTextMotion.exit}
              transition={leftTextMotion.transition}
            >
              <motion.span
                animate={{ backgroundColor: slide.accent }}
                transition={{ duration: 0.65 }}
                className="inline-block whitespace-nowrap rounded-full px-3.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-white shadow-lg"
              >
                {isAr ? slide.tagAr : slide.tagEn}
              </motion.span>

              <h1
                className="font-display mt-5 font-black leading-[1.06] tracking-tight text-white [text-wrap:balance]"
                style={{
                  fontSize: "calc(clamp(2rem, 3.4vw, 3.25rem) * var(--souq-hero-title-scale, 1))",
                }}
              >
                <span className="block">{titleLine1}</span>
                {titleLine2 ? <span className="block">{titleLine2}</span> : null}
              </h1>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* CENTER DOMINANT FOCAL ANCHOR: PHOTOREALISTIC MACBOOK PRO LAPTOP MOCKUP */}
        <div className="flex flex-col items-center justify-center lg:col-span-6">
          <div className="relative w-full max-w-[540px] lg:max-w-[580px]">
            {/* Laptop Lid & Anodized Aluminum Bezel */}
            <div
              className="relative mx-auto w-[89%] rounded-t-[1.25rem] p-[2px] shadow-[0_34px_80px_-18px_rgba(0,0,0,0.82)]"
              style={{
                background:
                  "linear-gradient(180deg, #6A717B 0%, #262A30 18%, #101216 100%)",
              }}
            >
              <div className="relative rounded-t-[1.12rem] bg-[#06080B] px-2.5 pt-2.5 pb-3.5 sm:px-3.5 sm:pt-3 sm:pb-4">
                {/* Centered Webcam Lens Dot */}
                <div className="mx-auto mb-1.5 flex items-center justify-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#242B35] ring-1 ring-white/10" />
                </div>

                {/* 16:10 DARK GLASS DISPLAY SCREEN */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#04060A]">
                  {/* Subtle glass sheen reflection */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 z-20"
                    style={{
                      background:
                        "linear-gradient(128deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 36%, transparent 38%)",
                    }}
                  />

                  <AnimatePresence mode="wait">
                    {/* GRAPH 01: MAGENTA OVERLAPPING DUAL WAVE AREA + CONSTELLATION */}
                    {slide.id === "magenta-wave" ? (
                      <motion.div
                        key="laptop-screen-magenta"
                        initial={screenMotion.initial}
                        animate={screenMotion.animate}
                        exit={screenMotion.exit}
                        transition={screenMotion.transition}
                        className="relative h-full w-full"
                        style={{
                          background:
                            "radial-gradient(90% 80% at 62% 35%, rgba(164,18,112,0.34), #06020A 78%)",
                        }}
                      >
                        <svg
                          viewBox="0 0 510 276"
                          className="h-full w-full select-none"
                          preserveAspectRatio="xMidYMid meet"
                        >
                          <defs>
                            <linearGradient id="magWaveTop" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#D61F96" stopOpacity="0.82" />
                              <stop offset="100%" stopColor="#5E0042" stopOpacity="0.16" />
                            </linearGradient>
                            <linearGradient id="magWaveBot" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#8E7999" stopOpacity="0.62" />
                              <stop offset="100%" stopColor="#1B1224" stopOpacity="0.12" />
                            </linearGradient>
                          </defs>

                          {/* Subtle Constellation Lines inside Laptop */}
                          <g stroke="#E337A9" strokeOpacity="0.24" strokeWidth="0.9">
                            <line x1="88" y1="52" x2="156" y2="108" />
                            <line x1="156" y1="108" x2="214" y2="48" />
                            <line x1="214" y1="48" x2="368" y2="64" />
                            <line x1="292" y1="146" x2="368" y2="64" />
                            <line x1="368" y1="64" x2="444" y2="118" />
                            <line x1="132" y1="218" x2="292" y2="146" />
                            <line x1="274" y1="224" x2="412" y2="228" />
                          </g>

                          {/* Horizontal Grid Lines + Y-Axis (0 to 800) */}
                          {[
                            { y: 50, v: "800" },
                            { y: 98, v: "600" },
                            { y: 146, v: "400" },
                            { y: 194, v: "200" },
                            { y: 242, v: "00" },
                          ].map((row) => (
                            <g key={row.v}>
                              <line
                                x1="46"
                                x2="482"
                                y1={row.y}
                                y2={row.y}
                                stroke="rgba(255,255,255,0.09)"
                                strokeWidth="0.9"
                              />
                              <text
                                x="36"
                                y={row.y + 4}
                                textAnchor="end"
                                fill="rgba(255,255,255,0.52)"
                                fontSize="10"
                                className="font-mono tabular-nums"
                              >
                                {row.v}
                              </text>
                            </g>
                          ))}

                          {/* Animated Top Magenta Wave Area */}
                          <motion.path
                            d={magentaTopArea}
                            fill="url(#magWaveTop)"
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: 0.14, ease: easeOutExpo }}
                          />
                          <motion.path
                            d={magentaTopLine}
                            fill="none"
                            stroke="#F45CC2"
                            strokeWidth="2.2"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.15, delay: 0.1, ease: easeOutExpo }}
                          />

                          {/* Animated Secondary Translucent Slate Wave */}
                          <motion.path
                            d={magentaBotArea}
                            fill="url(#magWaveBot)"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.95, delay: 0.24, ease: easeOutExpo }}
                          />
                          <motion.path
                            d={magentaBotLine}
                            fill="none"
                            stroke="rgba(225,210,235,0.55)"
                            strokeWidth="1.4"
                            strokeDasharray="3 3"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.1, delay: 0.22, ease: easeOutExpo }}
                          />

                          {/* Floating Luminous Constellation Dots */}
                          {CONSTELLATION_NODES.map((n, i) => (
                            <motion.circle
                              key={`c-node-${i}`}
                              cx={n.cx}
                              cy={n.cy}
                              r={n.r}
                              fill="#FF7AD5"
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: [0.85, 1.2, 0.85], opacity: [0.45, 0.95, 0.45] }}
                              transition={{
                                duration: 2.6 + i * 0.25,
                                delay: 0.25 + i * 0.05,
                                repeat: Infinity,
                              }}
                            />
                          ))}

                          {/* Interactive Wave Points + X-Axis (10..80) */}
                          {WAVE_POINTS.map((pt, i) => {
                            const sel = activeWaveNode === i;
                            return (
                              <g
                                key={pt.label}
                                className="cursor-pointer"
                                onMouseEnter={() => setActiveWaveNode(i)}
                                onClick={() => setActiveWaveNode(i)}
                              >
                                <circle
                                  cx={pt.x}
                                  cy={pt.yTop}
                                  r={sel ? 6 : 3.5}
                                  fill={sel ? "#FFFFFF" : "#F45CC2"}
                                  stroke="#5E0042"
                                  strokeWidth="2"
                                />
                                <text
                                  x={pt.x}
                                  y="262"
                                  textAnchor="middle"
                                  fill={sel ? "#FFFFFF" : "rgba(255,255,255,0.52)"}
                                  fontSize="10"
                                  fontWeight={sel ? "700" : "500"}
                                  className="font-mono tabular-nums"
                                >
                                  {pt.label}
                                </text>
                              </g>
                            );
                          })}
                        </svg>

                        {/* Crisp Live Hover Readout Chip inside Screen Top-Right */}
                        <div className="pointer-events-none absolute right-3 top-2.5 z-10 rounded-md bg-black/55 px-2.5 py-1 font-mono text-[10px] font-bold tabular-nums text-[#FF8AD8] backdrop-blur-sm">
                          {WAVE_POINTS[activeWaveNode].metric}
                        </div>
                      </motion.div>
                    ) : null}

                    {/* GRAPH 02: OCEAN CYAN GROUPED TWIN VERTICAL BAR CHART */}
                    {slide.id === "ocean-bars" ? (
                      <motion.div
                        key="laptop-screen-ocean"
                        initial={screenMotion.initial}
                        animate={screenMotion.animate}
                        exit={screenMotion.exit}
                        transition={screenMotion.transition}
                        className="relative h-full w-full"
                        style={{
                          background:
                            "radial-gradient(85% 75% at 50% 32%, rgba(0,174,235,0.22), #030A10 78%)",
                        }}
                      >
                        <svg
                          viewBox="0 0 510 276"
                          className="h-full w-full select-none"
                          preserveAspectRatio="xMidYMid meet"
                        >
                          {/* Y-Axis Scale (0 to 78 in steps of 13) */}
                          {[78, 65, 52, 39, 26, 13, 0].map((val, idx) => {
                            const y = 36 + idx * 34;
                            return (
                              <g key={val}>
                                <line
                                  x1="46"
                                  x2="484"
                                  y1={y}
                                  y2={y}
                                  stroke="rgba(255,255,255,0.08)"
                                  strokeWidth="0.9"
                                />
                                <text
                                  x="36"
                                  y={y + 3.5}
                                  textAnchor="end"
                                  fill="rgba(255,255,255,0.52)"
                                  fontSize="9.5"
                                  className="font-mono tabular-nums"
                                >
                                  {val}
                                </text>
                              </g>
                            );
                          })}

                          {/* 7 Animated Paired Columns (Electric Cyan + Dark Slate Glass) */}
                          {OCEAN_BAR_GROUPS.map((grp, i) => {
                            const baseX = 62 + i * 60;
                            const baseY = 240;
                            const maxH = 204;
                            const hPrimary = (grp.souq / 78) * maxH;
                            const hSecondary = (grp.market / 78) * maxH;
                            const sel = activeBarIdx === i;

                            return (
                              <g
                                key={grp.year}
                                className="cursor-pointer"
                                onMouseEnter={() => setActiveBarIdx(i)}
                                onClick={() => setActiveBarIdx(i)}
                              >
                                {/* Electric Cyan Primary Bar */}
                                <motion.rect
                                  x={baseX}
                                  width={21}
                                  rx={1.5}
                                  fill={sel ? "#33D6FF" : "#00B8F5"}
                                  initial={{ y: baseY, height: 0 }}
                                  animate={{ y: baseY - hPrimary, height: hPrimary }}
                                  transition={{
                                    duration: 0.78,
                                    delay: 0.08 + i * 0.07,
                                    ease: easeOutExpo,
                                  }}
                                />
                                {/* Translucent Charcoal-Slate Comparison Bar */}
                                <motion.rect
                                  x={baseX + 23}
                                  width={21}
                                  rx={1.5}
                                  fill={sel ? "rgba(124,200,206,0.36)" : "rgba(130,152,168,0.28)"}
                                  initial={{ y: baseY, height: 0 }}
                                  animate={{ y: baseY - hSecondary, height: hSecondary }}
                                  transition={{
                                    duration: 0.78,
                                    delay: 0.14 + i * 0.07,
                                    ease: easeOutExpo,
                                  }}
                                />
                                <text
                                  x={baseX + 22}
                                  y="258"
                                  textAnchor="middle"
                                  fill={sel ? "#FFFFFF" : "rgba(255,255,255,0.52)"}
                                  fontSize="9.5"
                                  fontWeight={sel ? "700" : "500"}
                                  className="font-mono tabular-nums"
                                >
                                  {grp.year}
                                </text>
                              </g>
                            );
                          })}
                        </svg>

                        <div className="pointer-events-none absolute right-3 top-2.5 z-10 rounded-md bg-black/55 px-2.5 py-1 font-mono text-[10px] font-bold tabular-nums text-[#33D6FF] backdrop-blur-sm">
                          {OCEAN_BAR_GROUPS[activeBarIdx].year} · {OCEAN_BAR_GROUPS[activeBarIdx].souq}%
                        </div>
                      </motion.div>
                    ) : null}

                    {/* GRAPH 03: EMERALD TEAL MULTI-PEAK DUAL SPLINE AREA */}
                    {slide.id === "emerald-spline" ? (
                      <motion.div
                        key="laptop-screen-emerald"
                        initial={screenMotion.initial}
                        animate={screenMotion.animate}
                        exit={screenMotion.exit}
                        transition={screenMotion.transition}
                        className="relative h-full w-full"
                        style={{
                          background:
                            "radial-gradient(85% 75% at 54% 34%, rgba(0,184,148,0.22), #030A09 78%)",
                        }}
                      >
                        <svg
                          viewBox="0 0 510 276"
                          className="h-full w-full select-none"
                          preserveAspectRatio="xMidYMid meet"
                        >
                          <defs>
                            <linearGradient id="emTopFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#2CE5B8" stopOpacity="0.6" />
                              <stop offset="100%" stopColor="#006B5E" stopOpacity="0.06" />
                            </linearGradient>
                            <linearGradient id="emBotFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#E5F4F1" stopOpacity="0.46" />
                              <stop offset="100%" stopColor="#091917" stopOpacity="0.06" />
                            </linearGradient>
                          </defs>

                          {/* Y-Axis Scale (0 to 12 in steps of 2) */}
                          {[12, 10, 8, 6, 4, 2, 0].map((val, idx) => {
                            const y = 36 + idx * 33.6;
                            return (
                              <g key={val}>
                                <line
                                  x1="46"
                                  x2="482"
                                  y1={y}
                                  y2={y}
                                  stroke="rgba(255,255,255,0.09)"
                                  strokeWidth="0.9"
                                />
                                <text
                                  x="36"
                                  y={y + 3.5}
                                  textAnchor="end"
                                  fill="rgba(255,255,255,0.52)"
                                  fontSize="9.5"
                                  className="font-mono tabular-nums"
                                >
                                  {val}
                                </text>
                              </g>
                            );
                          })}

                          {/* Top Emerald-Mint Spline Wave */}
                          <motion.path
                            d={emeraldTopArea}
                            fill="url(#emTopFill)"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.9, delay: 0.25 }}
                          />
                          <motion.path
                            d={emeraldTopLine}
                            fill="none"
                            stroke="#3BF2C6"
                            strokeWidth="2.1"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.25, delay: 0.08, ease: easeOutExpo }}
                          />

                          {/* Bottom Frosted Silver-White Spline Wave */}
                          <motion.path
                            d={emeraldBotArea}
                            fill="url(#emBotFill)"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.9, delay: 0.35 }}
                          />
                          <motion.path
                            d={emeraldBotLine}
                            fill="none"
                            stroke="rgba(240,255,251,0.82)"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.15, delay: 0.2, ease: easeOutExpo }}
                          />

                          {/* Interactive X-Axis Throughput Ticks */}
                          {EMERALD_X_TICKS.map((tk, i) => {
                            const sel = activePeakIdx === i;
                            return (
                              <g
                                key={tk.label}
                                className="cursor-pointer"
                                onMouseEnter={() => setActivePeakIdx(i)}
                                onClick={() => setActivePeakIdx(i)}
                              >
                                <rect x={tk.x - 24} y={36} width={48} height={224} fill="transparent" />
                                {sel ? (
                                  <line
                                    x1={tk.x}
                                    x2={tk.x}
                                    y1={42}
                                    y2={238}
                                    stroke="rgba(59,242,198,0.35)"
                                    strokeDasharray="3 4"
                                  />
                                ) : null}
                                <text
                                  x={tk.x}
                                  y="258"
                                  textAnchor="middle"
                                  fill={sel ? "#3BF2C6" : "rgba(255,255,255,0.52)"}
                                  fontSize="9.5"
                                  fontWeight={sel ? "700" : "500"}
                                  className="font-mono tabular-nums"
                                >
                                  {tk.label}
                                </text>
                              </g>
                            );
                          })}
                        </svg>

                        <div className="pointer-events-none absolute right-3 top-2.5 z-10 rounded-md bg-black/55 px-2.5 py-1 font-mono text-[10px] font-bold tabular-nums text-[#3BF2C6] backdrop-blur-sm">
                          {EMERALD_X_TICKS[activePeakIdx].peakVal} · SLA 99.9%
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Photorealistic Brushed Silver Aluminum MacBook Base Deck */}
            <div className="relative mx-auto w-full">
              <div
                className="relative h-[13px] w-full rounded-t-[2px] rounded-b-[14px] shadow-[0_24px_44px_-8px_rgba(0,0,0,0.85)] sm:h-[16px]"
                style={{
                  background:
                    "linear-gradient(90deg, #8F96A0 0%, #E7EBF0 11%, #D5DAE1 30%, #ECEFF4 50%, #D5DAE1 70%, #E7EBF0 89%, #858C96 100%)",
                }}
              >
                {/* Center Aluminum Thumb Notch */}
                <div
                  className="mx-auto h-[5px] w-16 rounded-b-md sm:h-[6px] sm:w-20"
                  style={{
                    background: "linear-gradient(180deg, #7D848E 0%, #B7BEC7 100%)",
                  }}
                />
                {/* Bottom Metallic Lip */}
                <div
                  className="absolute inset-x-3 bottom-0 h-[3px] rounded-b-full"
                  style={{
                    background: "linear-gradient(180deg, rgba(0,0,0,0.18), rgba(0,0,0,0.48))",
                  }}
                />
              </div>
              {/* Ground Contact Shadow */}
              <div
                aria-hidden
                className="mx-auto -mt-1 h-4 w-[94%] rounded-full blur-md"
                style={{ background: "rgba(0, 0, 0, 0.62)" }}
              />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Concise Hook Info + Clean Underlined CTA (Matches Reference Right Column) */}
        <div className="flex flex-col justify-center lg:col-span-3 lg:ps-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`right-hook-${slide.id}-${locale}`}
              initial={rightTextMotion.initial}
              animate={rightTextMotion.animate}
              exit={rightTextMotion.exit}
              transition={rightTextMotion.transition}
              className="max-w-[300px]"
            >
              <p className="text-[15px] font-medium leading-[1.7] text-white/90 sm:text-base">
                {desc}
              </p>

              <a
                href={installHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-7 inline-flex flex-col gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-white transition hover:text-white/90"
              >
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <span>{isAr ? slide.ctaAr : slide.ctaEn}</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
                <span className="h-[1.5px] w-14 bg-white/60 transition-all duration-300 group-hover:w-full group-hover:bg-white" />
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* MINIMAL BOTTOM SLIDE SWITCHER (Color Dots + Mobile Prev/Next + AutoPlay Toggle) */}
      <div className="relative z-20 mx-auto mt-2 flex items-center justify-center gap-3 px-4">
        <div className="flex items-center gap-2 rounded-full bg-black/40 px-3 py-2 backdrop-blur-md">
          <button
            type="button"
            onClick={isAr ? goNext : goPrev}
            aria-label={isAr ? "التالي" : "Previous"}
            className="flex h-7 w-7 items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white md:hidden"
          >
            <ChevronLeft size={16} />
          </button>
          {CHART_SLIDES.map((s, i) => {
            const isAct = i === activeIdx;
            return (
              <button
                key={`chart-dot-${s.id}`}
                type="button"
                onClick={() => goTo(i)}
                aria-label={isAr ? s.tagAr : s.tagEn}
                className="group flex items-center gap-2 rounded-full px-1.5 py-0.5 transition"
              >
                <span
                  className="block h-2 rounded-full transition-all duration-400"
                  style={{
                    width: isAct ? 28 : 8,
                    backgroundColor: isAct ? s.accentBright : "rgba(255,255,255,0.38)",
                  }}
                />
              </button>
            );
          })}
          <button
            type="button"
            onClick={isAr ? goPrev : goNext}
            aria-label={isAr ? "السابق" : "Next"}
            className="flex h-7 w-7 items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white md:hidden"
          >
            <ChevronRight size={16} />
          </button>
          <span className="mx-1 h-3 w-[1px] bg-white/20" aria-hidden />
          <button
            type="button"
            onClick={() => setLocalPaused((v) => !v)}
            aria-label={autoPlay ? (isAr ? "إيقاف" : "Pause") : isAr ? "تشغيل" : "Play"}
            className="flex h-6 w-6 items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white"
          >
            {autoPlay ? <Pause size={11} /> : <Play size={11} />}
          </button>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   SLIDER 02: MINIMAL TYPOGRAPHY WEBSITE SLIDER (Slider Revolution Faithful)
   ========================================================================== */
function MinimalTypographyHero({
  locale,
  installHref,
  overrideTitle,
  overrideSubtitle,
  overrideImage,
}: {
  locale: Locale;
  installHref: string;
  overrideTitle?: string;
  overrideSubtitle?: string;
  overrideImage?: string;
}) {
  const isAr = locale === "ar";
  const { config: customizerConfig } = useStoreCustomizer();
  const [idx, setIdx] = useState(0);
  const [localPaused, setLocalPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const autoPlay = customizerConfig.carouselAutoPlay && !localPaused;

  const slide = MINIMAL_TYPO_SLIDES[idx];

  const goNext = useCallback(() => {
    setIdx((prev) => (prev + 1) % MINIMAL_TYPO_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setIdx((prev) => (prev - 1 + MINIMAL_TYPO_SLIDES.length) % MINIMAL_TYPO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (!autoPlay || hovered) return;
    const ms = Math.max(3, Math.min(12, customizerConfig.carouselIntervalSec || 6)) * 1000;
    const t = window.setInterval(goNext, ms);
    return () => window.clearInterval(t);
  }, [autoPlay, hovered, goNext, customizerConfig.carouselIntervalSec]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        if (isAr) goPrev();
        else goNext();
      } else if (e.key === "ArrowLeft") {
        if (isAr) goNext();
        else goPrev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, isAr]);

  const rawMx = useMotionValue(0);
  const rawMy = useMotionValue(0);
  const imgX = useSpring(useTransform(rawMx, [-1, 1], [12, -12]), { stiffness: 90, damping: 24 });
  const imgY = useSpring(useTransform(rawMy, [-1, 1], [10, -10]), { stiffness: 90, damping: 24 });

  function handleMove(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    rawMx.set(Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)));
    rawMy.set(Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)));
  }

  function handleLeave() {
    rawMx.set(0);
    rawMy.set(0);
    setHovered(false);
  }

  const slide2TextOverride = customizerConfig.heroSlideTexts?.slider2?.[idx];
  const customSlide2Title = (
    isAr ? slide2TextOverride?.titleAr : slide2TextOverride?.titleEn
  )?.trim();
  const customSlide2Sub = (
    isAr ? slide2TextOverride?.subtitleAr : slide2TextOverride?.subtitleEn
  )?.trim();

  const lines = customSlide2Title
    ? customSlide2Title
        .split(/\s*\/\s*|\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean)
    : idx === 0 && overrideTitle
      ? [overrideTitle]
      : isAr
        ? [slide.line1Ar, slide.line2Ar, slide.line3Ar]
        : [slide.line1En, slide.line2En, slide.line3En];

  const bodyText = customSlide2Sub
    ? customSlide2Sub
    : idx === 0 && overrideSubtitle
      ? overrideSubtitle
      : isAr
        ? slide.bodyAr
        : slide.bodyEn;

  const customSlide2Img = customizerConfig.heroSlides?.slider2?.[idx];
  const imgSrc =
    customSlide2Img ||
    (idx === 0 && overrideImage && overrideImage !== "/images/souq-hero-flagship.jpg"
      ? overrideImage
      : slide.image);

  return (
    <section
      id="hero"
      onPointerMove={handleMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={handleLeave}
      className="relative flex min-h-[92svh] w-full flex-col justify-between overflow-hidden bg-[#F5F9FA] pt-28 pb-10 text-[#112E4D] sm:pt-32 sm:pb-12"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(circle at 82% 18%, rgba(124,200,206,0.24), transparent 48%), radial-gradient(circle at 10% 88%, rgba(197,168,110,0.16), transparent 46%)",
        }}
      />

      <div className="souq-container relative z-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            className="font-mono text-xs font-black tracking-[0.22em]"
            style={{ color: "var(--souq-gold)" }}
          >
            {slide.num} / 03
          </span>
          <span className="h-px w-10 bg-[#112E4D]/20" aria-hidden />
          <AnimatePresence mode="wait">
            <motion.span
              key={`kicker-${slide.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: easeOutExpo }}
              className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#395570]"
            >
              {isAr ? slide.kickerAr : slide.kickerEn}
            </motion.span>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => setLocalPaused((v) => !v)}
          aria-label={autoPlay ? (isAr ? "إيقاف" : "Pause") : isAr ? "تشغيل" : "Play"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#112E4D] shadow-sm transition hover:bg-[#E8F3F5]"
        >
          {autoPlay ? <Pause size={14} /> : <Play size={14} />}
        </button>
      </div>

      <div className="souq-container relative z-10 my-auto grid items-center gap-8 py-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div key={`type-${slide.id}-${locale}`} className="space-y-1">
              <h1
                className="font-display font-black leading-[1.02] tracking-[-0.03em] text-[#112E4D]"
                style={{
                  fontSize: "calc(clamp(2.35rem, 5.4vw, 5rem) * var(--souq-hero-title-scale, 1))",
                }}
              >
                {lines.map((line, i) => (
                  <span key={`${slide.id}-l-${i}`} className="block overflow-hidden pb-1">
                    <motion.span
                      initial={{ y: "110%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "-105%", opacity: 0 }}
                      transition={{
                        duration: 0.65,
                        delay: i * 0.08,
                        ease: easeOutExpo,
                      }}
                      className={`block ${i === 1 ? "italic font-extrabold" : ""}`}
                      style={
                        i === 1
                          ? { color: "var(--souq-gold)" }
                          : i === 2
                            ? { color: "var(--souq-primary)" }
                            : undefined
                      }
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, delay: 0.2, ease: easeOutExpo }}
                className="mt-5 max-w-lg text-sm leading-relaxed text-[#395570] sm:text-base"
              >
                {bodyText}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, delay: 0.28, ease: easeOutExpo }}
                className="mt-7 flex flex-wrap items-center gap-4"
              >
                <a
                  href={installHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-[#112E4D] px-7 py-3.5 text-sm font-black tracking-wide text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-[#193F68]"
                  style={{ color: "#FFFFFF" }}
                >
                  <span>{isAr ? slide.ctaAr : slide.ctaEn}</span>
                  <ArrowUpRight size={17} />
                </a>

                <a
                  href={`/${locale}/themes`}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-3.5 text-xs font-extrabold tracking-wide text-[#112E4D] shadow-sm transition hover:bg-[#E8F3F5]"
                  style={{ color: "#112E4D" }}
                >
                  <span>{isAr ? "استعرض المتاجر الحية" : "Explore Live Stores"}</span>
                </a>
              </motion.div>

              <p className="mt-4 text-xs font-bold tracking-wide text-[#506B84]">
                {isAr ? slide.metaAr : slide.metaEn}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="lg:col-span-6">
          <motion.div
            style={{ x: imgX, y: imgY }}
            className="relative mx-auto aspect-[16/10] w-full max-w-[580px] overflow-hidden rounded-[1.75rem] bg-[#0B1F35] shadow-2xl"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`img-${slide.id}`}
                initial={{ clipPath: "inset(0 100% 0 0)", scale: 1.08 }}
                animate={{ clipPath: "inset(0 0% 0 0)", scale: 1 }}
                exit={{ clipPath: "inset(0 0 0 100%)", scale: 1.03 }}
                transition={{ duration: 0.72, ease: easeOutExpo }}
                className="relative h-full w-full"
              >
                <picture>
                  {customizerConfig.heroSlidesMobile?.slider2?.[idx] ? (
                    <source
                      media="(max-width: 767px)"
                      srcSet={customizerConfig.heroSlidesMobile.slider2[idx]}
                    />
                  ) : null}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imgSrc}
                    alt={lines.join(" ")}
                    referrerPolicy="no-referrer"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                </picture>
                <div
                  aria-hidden
                  className="sp-media-scrim pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(11,31,53,0.04) 0%, rgba(11,31,53,0.42) 100%)",
                  }}
                />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <span className="rounded-full bg-[#0B1F35]/80 px-3.5 py-1.5 font-mono text-[11px] font-bold text-[#DFC388] backdrop-blur-md">
                    {slide.num} · SOUQ POINT
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <div className="souq-container relative z-10 mt-4">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="grid flex-1 grid-cols-3 gap-3 sm:gap-5">
            {MINIMAL_TYPO_SLIDES.map((s, i) => {
              const active = i === idx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIdx(i)}
                  className="group flex flex-col gap-2 text-start"
                >
                  <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#112E4D]/12">
                    <motion.div
                      key={`${s.id}-${active ? "on" : "off"}`}
                      initial={{ width: "0%" }}
                      animate={{ width: active ? "100%" : "0%" }}
                      transition={{
                        duration:
                          active && autoPlay && !hovered
                            ? Math.max(3, Math.min(12, customizerConfig.carouselIntervalSec || 6))
                            : 0.35,
                        ease: "linear",
                      }}
                      className="h-full rounded-full bg-[var(--souq-primary)]"
                    />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span
                      className="font-mono text-[10px] font-black"
                      style={{
                        color: active ? "var(--souq-gold)" : "rgba(17,46,77,0.4)",
                      }}
                    >
                      {s.num}
                    </span>
                    <span
                      className={`truncate text-xs font-bold transition ${
                        active
                          ? "text-[#112E4D]"
                          : "text-[#506B84]/70 group-hover:text-[#112E4D]"
                      }`}
                    >
                      {isAr ? s.line1Ar : s.line1En}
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
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#112E4D] shadow-sm transition hover:bg-[#112E4D] hover:text-white"
            >
              {isAr ? <ArrowRight size={17} /> : <ArrowLeft size={17} />}
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={isAr ? "التالي" : "Next"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#112E4D] text-white transition hover:bg-[#1E4466]"
            >
              {isAr ? <ArrowLeft size={17} /> : <ArrowRight size={17} />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   SLIDER 01: 4-CHAPTER VERTICAL SCROLL PARALLAX (Pure Image OR Pure Video!)
   ========================================================================== */
function ParallaxChapterSlide({
  chapter,
  index,
  locale,
  installHref,
  overrideImage,
  overrideMobileImage,
  overrideGiantWord,
  nextGiantWord,
  overrideTitle,
  overrideSubtitle,
  usePureVideo,
  videoUrl,
  onEnterView,
}: {
  chapter: ParallaxChapter;
  index: number;
  locale: Locale;
  installHref: string;
  overrideImage?: string;
  overrideMobileImage?: string;
  overrideGiantWord?: string;
  nextGiantWord?: string;
  overrideTitle?: string;
  overrideSubtitle?: string;
  usePureVideo: boolean;
  videoUrl: string;
  onEnterView: (idx: number) => void;
}) {
  const isAr = locale === "ar";
  const slideRef = useRef<HTMLDivElement>(null);

  // Unmistakable 3-plane vertical scroll parallax per full-viewport chapter!
  const { scrollYProgress } = useScroll({
    target: slideRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.32,
  });

  const bgY = useTransform(smoothProgress, [0, 1], ["-15%", "15%"]);
  const bgScale = useTransform(smoothProgress, [0, 0.5, 1], [1.16, 1.04, 1.14]);
  const wordY = useTransform(smoothProgress, [0, 0.5, 1], [90, 0, -90]);
  const wordOpacity = useTransform(
    smoothProgress,
    [0.05, 0.28, 0.72, 0.95],
    [0.2, 0.94, 0.94, 0.2],
  );
  const contentY = useTransform(smoothProgress, [0, 0.5, 1], [54, 0, -34]);
  const glowY = useTransform(smoothProgress, [0, 1], [55, -55]);

  const rawMx = useMotionValue(0);
  const rawMy = useMotionValue(0);
  const mx = useSpring(rawMx, { stiffness: 70, damping: 22, mass: 0.6 });
  const my = useSpring(rawMy, { stiffness: 70, damping: 22, mass: 0.6 });

  const bgMouseX = useTransform(mx, [-1, 1], [16, -16]);
  const bgMouseY = useTransform(my, [-1, 1], [12, -12]);
  const wordMouseX = useTransform(mx, [-1, 1], [-24, 24]);
  const wordMouseY = useTransform(my, [-1, 1], [-14, 14]);

  useEffect(() => {
    const el = slideRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          onEnterView(index);
        }
      },
      { threshold: 0.52 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [index, onEnterView]);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawMx.set(Math.max(-1, Math.min(1, nx)));
    rawMy.set(Math.max(-1, Math.min(1, ny)));
  }

  function handlePointerLeave() {
    rawMx.set(0);
    rawMy.set(0);
  }

  const { config: heroCfg } = useStoreCustomizer();
  const showPrimaryBtn = heroCfg.heroShowPrimaryBtn ?? true;
  const primaryBtnHref = heroCfg.heroPrimaryBtnUrl?.trim() || installHref;
  const showSecondaryBtn = heroCfg.heroShowSecondaryBtn ?? true;
  const secondaryBtnHref = heroCfg.heroSecondaryBtnUrl?.trim() || `/${locale}/themes`;
  const heroAlign = heroCfg.sections.hero?.align ?? "inherit";
  const heroWordAlignClass =
    heroAlign === "start" ? "text-start" : heroAlign === "end" ? "text-end" : "text-center";
  const heroStoryAlignClass =
    heroAlign === "start"
      ? "items-start text-start"
      : heroAlign === "end"
        ? "items-end text-end"
        : "items-center text-center";

  const imageSrc = overrideImage || chapter.image;
  const tagline = overrideTitle || (isAr ? chapter.taglineAr : chapter.taglineEn);
  const body = overrideSubtitle || (isAr ? chapter.bodyAr : chapter.bodyEn);
  const giantWord = overrideGiantWord || (isAr ? chapter.giantWordAr : chapter.giantWordEn);
  const ctaLabel = isAr ? chapter.ctaAr : chapter.ctaEn;

  return (
    <div
      id={chapter.id}
      ref={slideRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ contain: "layout paint style" }}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0B1F35] px-5 pt-24 pb-12 text-white sm:px-8 sm:pt-28 sm:pb-16"
    >
      {/* PLANE 1: EITHER Pure Video (when enabled on slide 1) OR Pure Crisp Photo — NEVER overlaid together! */}
      <motion.div
        aria-hidden
        style={{ x: bgMouseX, y: bgMouseY }}
        className="pointer-events-none absolute -inset-x-8 -inset-y-20 z-0 overflow-hidden"
      >
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="relative h-full w-full will-change-transform"
        >
          {usePureVideo && index === 0 ? (
            <video
              key={videoUrl}
              src={videoUrl}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <picture className="block h-full w-full">
              {overrideMobileImage ? (
                <source media="(max-width: 767px)" srcSet={overrideMobileImage} />
              ) : null}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageSrc}
                alt={tagline}
                referrerPolicy="no-referrer"
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "low"}
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
            </picture>
          )}
        </motion.div>
      </motion.div>

      {/* Atmospheric Vignette & Bottom Scrim (controllable via Customizer Image Dark Overlay) */}
      <div
        aria-hidden
        className="sp-hero-scrim pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 38%, rgba(11,31,53,0.14) 0%, rgba(11,31,53,0.44) 64%, rgba(6,18,32,0.86) 100%)",
        }}
      />
      <div
        aria-hidden
        className="sp-hero-scrim pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[52%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,21,37,0) 0%, rgba(8,21,37,0.62) 52%, rgba(6,18,32,0.95) 100%)",
        }}
      />

      {/* Lightweight GPU Depth Glow (pure radial-gradient, zero blur-3xl repaint penalty) */}
      <motion.div
        aria-hidden
        style={{ y: glowY }}
        className="pointer-events-none absolute -bottom-24 inset-x-0 z-[2] h-56 will-change-transform"
      >
        <div
          className="h-full w-full"
          style={{
            background: `radial-gradient(ellipse at 50% 60%, ${chapter.glowColor} 0%, rgba(11,31,53,0) 68%)`,
          }}
        />
      </motion.div>

      {/* Pure CSS GPU-Composited Drifting Light Particles on Chapter 4 (0% JS main-thread cost) */}
      {chapter.particles ? (
        <div aria-hidden className="pointer-events-none absolute inset-0 z-[3] overflow-hidden">
          {SNOW_PARTICLES.map((p) => (
            <span
              key={p.id}
              className="sp-drift-particle absolute top-0 rounded-full bg-white"
              style={{
                left: p.left,
                width: p.size,
                height: p.size,
                opacity: p.opacity,
                animationDuration: `${p.duration}s`,
                animationDelay: `${p.delay}s`,
              }}
            />
          ))}
        </div>
      ) : null}

      <div className="h-8 sm:h-12" aria-hidden />

      {/* PLANE 2: DEDICATED GIANT DISPLAY TYPOGRAPHY ROW — Zero overlap with bottom story! */}
      <motion.div
        style={{ x: wordMouseX, y: wordMouseY }}
        className="relative z-10 flex flex-1 items-center justify-center py-3 sm:py-5"
      >
        <motion.div
          style={{ y: wordY, opacity: wordOpacity }}
          className={`w-full will-change-transform ${heroWordAlignClass}`}
        >
          <span
            className="font-display inline-block font-black uppercase leading-[0.9] tracking-[-0.03em] text-white"
            style={{
              fontSize: "calc(clamp(3rem, 13.5vw, 12.5rem) * var(--souq-hero-title-scale, 1))",
              textShadow: "0 20px 60px rgba(6, 18, 32, 0.55)",
            }}
          >
            {giantWord}
          </span>
        </motion.div>
      </motion.div>

      {/* PLANE 4: DEDICATED BOTTOM-CENTER EDITORIAL STORY BLOCK — Strictly below giant word! */}
      <motion.div
        style={{ y: contentY }}
        className={`relative z-20 mx-auto flex w-full max-w-2xl flex-col pt-5 will-change-transform ${heroStoryAlignClass}`}
      >
        <span className="mb-2.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#7CC8CE]">
          {isAr ? chapter.badgeAr : chapter.badgeEn}
        </span>

        {index === 0 ? (
          <h1
            className="font-display text-[clamp(1.5rem,3.2vw,2.6rem)] font-black leading-tight tracking-tight [text-wrap:balance]"
            style={{
              color: chapter.taglineColor,
              textShadow: "0 8px 28px rgba(6, 18, 32, 0.7)",
            }}
          >
            {tagline}
          </h1>
        ) : (
          <h2
            className="font-display text-[clamp(1.5rem,3.2vw,2.6rem)] font-black leading-tight tracking-tight [text-wrap:balance]"
            style={{
              color: chapter.taglineColor,
              textShadow: "0 8px 28px rgba(6, 18, 32, 0.7)",
            }}
          >
            {tagline}
          </h2>
        )}

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
          {body}
        </p>

        {showPrimaryBtn || showSecondaryBtn ? (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {showPrimaryBtn ? (
              <a
                href={primaryBtnHref}
                target={primaryBtnHref.startsWith("http") ? "_blank" : undefined}
                rel={primaryBtnHref.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-7 py-3.5 text-xs font-black uppercase tracking-[0.14em] shadow-2xl transition duration-200 hover:-translate-y-0.5 hover:brightness-105 sm:text-sm"
                style={{
                  background: chapter.ctaBg,
                  color: chapter.ctaText,
                }}
              >
                <span>{ctaLabel}</span>
                <ArrowUpRight size={16} />
              </a>
            ) : null}

            {showSecondaryBtn ? (
              <a
                href={secondaryBtnHref}
                target={secondaryBtnHref.startsWith("http") ? "_blank" : undefined}
                rel={secondaryBtnHref.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-white/12 px-5 py-3.5 text-xs font-extrabold tracking-wide text-white backdrop-blur-md transition hover:bg-white/22 sm:text-sm"
                style={{ color: "#FFFFFF" }}
              >
                <span>{isAr ? "استعرض المتاجر الحية" : "Explore Live Stores"}</span>
              </a>
            ) : null}
          </div>
        ) : null}

        {index < PARALLAX_CHAPTERS.length - 1 ? (
          <button
            type="button"
            onClick={() => {
              const nextEl = document.getElementById(PARALLAX_CHAPTERS[index + 1].id);
              nextEl?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            aria-label={isAr ? "انتقل للفصل التالي" : "Scroll to next chapter"}
            className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/65 transition hover:text-white"
          >
            <span>
              {isAr
                ? `مرّر إلى ${nextGiantWord || PARALLAX_CHAPTERS[index + 1].giantWordAr}`
                : `Scroll to ${nextGiantWord || PARALLAX_CHAPTERS[index + 1].giantWordEn}`}
            </span>
            <ArrowDown size={13} className="animate-bounce" />
          </button>
        ) : null}
      </motion.div>
    </div>
  );
}

export function Hero({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const installHref = onboardingUrl();
  const { section } = useSectionConfig("hero");
  const { config } = useStoreCustomizer();

  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const usePureVideo = config.heroVideoEnabled && Boolean(config.heroVideoUrl);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function scrollToChapter(chapterId: string) {
    setMenuOpen(false);
    const el = document.getElementById(chapterId);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // SLIDER 02: Fullscreen Cinema Video Hero (with Transparent Top Navbar)
  if (section.layout === "layout2") {
    return (
      <CustomizableSection sectionId="hero" locale={locale}>
        <HeroCinemaVideoSlider
          locale={locale}
          installHref={installHref}
          overrideTitle={section.customTitle || undefined}
          overrideSubtitle={section.customSubtitle || undefined}
        />
      </CustomizableSection>
    );
  }

  // SLIDER 03: Modern Geometric Shapes & 3 Full-Bleed BG Images Slider
  if (section.layout === "layout3") {
    return (
      <CustomizableSection sectionId="hero" locale={locale}>
        <HeroModernShapesSlider
          locale={locale}
          installHref={installHref}
          overrideTitle={section.customTitle || undefined}
          overrideSubtitle={section.customSubtitle || undefined}
        />
      </CustomizableSection>
    );
  }

  // SLIDER 01 (Default): 4-Chapter Vertical Scroll Parallax Showcase
  return (
    <CustomizableSection sectionId="hero" locale={locale}>
      <section id="hero" className="relative w-full bg-[#0B1F35]">
        {/* STICKY FLOATING 4-SEASONS STYLE HUD */}
        <div className="pointer-events-none sticky top-[76px] z-30 h-0 w-full">
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 pt-4 sm:px-9 sm:pt-5">
            <button
              type="button"
              onClick={() => scrollToChapter(PARALLAX_CHAPTERS[0].id)}
              className="pointer-events-auto inline-flex items-center gap-2 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] transition hover:opacity-90"
            >
              <span className="font-display text-3xl font-black leading-none sm:text-4xl">
                {isAr ? "٤" : "4"}
              </span>
              <span className="flex flex-col text-start leading-tight">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-white">
                  {isAr ? "فصول سوق" : "CHAPTERS"}
                </span>
                <span className="text-[10px] font-bold tracking-[0.14em] text-white/75">
                  {PARALLAX_CHAPTERS[activeChapterIdx]?.num} / 04
                </span>
              </span>
            </button>

            <div className="pointer-events-auto flex items-center gap-4">
              <div className="hidden items-center gap-2 rounded-full bg-[#0B1F35]/45 px-3 py-1.5 backdrop-blur-md sm:flex">
                {PARALLAX_CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => scrollToChapter(ch.id)}
                    aria-label={isAr ? ch.giantWordAr : ch.giantWordEn}
                    title={isAr ? ch.giantWordAr : ch.giantWordEn}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeChapterIdx === idx
                        ? "w-7 bg-[var(--souq-gold-soft)]"
                        : "w-2 bg-white/50 hover:bg-white/85"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label={isAr ? "قائمة الفصول الأربعة" : "Open 4 Chapters Menu"}
                className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full bg-[#0B1F35]/40 backdrop-blur-md transition hover:bg-[#0B1F35]/70"
              >
                <span className="block h-[2px] w-5 rounded-full bg-white" />
                <span className="block h-[2px] w-5 rounded-full bg-white" />
                <span className="block h-[2px] w-5 rounded-full bg-white" />
              </button>
            </div>
          </div>
        </div>

        {/* 4 FULL-VIEWPORT VERTICAL SCROLL PARALLAX CHAPTERS */}
        <div className="relative w-full">
          {PARALLAX_CHAPTERS.map((chapter, idx) => {
            const slideText = config.heroSlideTexts?.slider1?.[idx];
            const nextSlideText = config.heroSlideTexts?.slider1?.[idx + 1];
            const customGiant = (isAr ? slideText?.titleAr : slideText?.titleEn)?.trim();
            const customTagline = (isAr ? slideText?.subtitleAr : slideText?.subtitleEn)?.trim();
            const nextCustomGiant = (
              isAr ? nextSlideText?.titleAr : nextSlideText?.titleEn
            )?.trim();

            return (
              <ParallaxChapterSlide
                key={chapter.id}
                chapter={chapter}
                index={idx}
                locale={locale}
                installHref={installHref}
                overrideImage={
                  config.heroSlides?.slider1?.[idx] ||
                  (idx === 0 &&
                  section.image &&
                  section.image !== "/images/souq-hero-flagship.jpg"
                    ? section.image
                    : undefined)
                }
                overrideMobileImage={config.heroSlidesMobile?.slider1?.[idx] || undefined}
                overrideGiantWord={customGiant || undefined}
                nextGiantWord={nextCustomGiant || undefined}
                overrideTitle={
                  customTagline ||
                  (idx === 0 && section.customTitle ? section.customTitle : undefined)
                }
                overrideSubtitle={
                  idx === 0 && section.customSubtitle ? section.customSubtitle : undefined
                }
                usePureVideo={usePureVideo}
                videoUrl={config.heroVideoUrl}
                onEnterView={setActiveChapterIdx}
              />
            );
          })}
        </div>

        {/* FULLSCREEN FROSTED 4-CHAPTER OVERLAY MENU */}
        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              key="parallax-4-chapters-menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: easeOutExpo }}
              className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-[#0B1F35]/90 px-6 backdrop-blur-2xl"
              role="dialog"
              aria-modal="true"
              aria-label={isAr ? "قائمة الفصول الأربعة" : "4 Chapters Menu"}
            >
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label={isAr ? "إغلاق" : "Close Menu"}
                className="absolute end-6 top-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/12 text-white transition hover:bg-white/24"
              >
                <X size={22} />
              </button>

              <p
                className="mb-8 text-xs font-extrabold uppercase tracking-[0.28em]"
                style={{ color: "var(--souq-accent-soft)" }}
              >
                {isAr ? "انتقل مباشرة لأي فصل" : "JUMP TO CHAPTER"}
              </p>

              <nav className="flex flex-col items-center gap-4 sm:gap-5">
                {PARALLAX_CHAPTERS.map((ch, idx) => {
                  const isCurrent = idx === activeChapterIdx;
                  return (
                    <motion.button
                      key={`jump-${ch.id}`}
                      type="button"
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.06, duration: 0.42, ease: easeOutExpo }}
                      onClick={() => scrollToChapter(ch.id)}
                      className="group flex items-baseline gap-4 text-center transition"
                    >
                      <span
                        className="text-sm font-black tracking-widest"
                        style={{ color: "var(--souq-gold-soft)" }}
                      >
                        {ch.num}
                      </span>
                      <span
                        className={`font-display text-[clamp(2.2rem,6vw,4.6rem)] font-black tracking-tight transition ${
                          isCurrent
                            ? "text-[color:var(--souq-gold-soft)]"
                            : "text-white/80 group-hover:text-white"
                        }`}
                      >
                        {(isAr
                          ? config.heroSlideTexts?.slider1?.[idx]?.titleAr
                          : config.heroSlideTexts?.slider1?.[idx]?.titleEn
                        )?.trim() || (isAr ? ch.giantWordAr : ch.giantWordEn)}
                      </span>
                    </motion.button>
                  );
                })}
              </nav>

              <div className="mt-10">
                <a
                  href={installHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold btn-shine inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-black"
                >
                  <span>{isAr ? "تثبيت متجرك الآن" : "Install Your Store Now"}</span>
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </section>
    </CustomizableSection>
  );
}
