"use client";

import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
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
    image: "/images/souq-parallax-launch.webp",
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
    image: "/images/souq-parallax-aistudio.webp",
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
    image: "/images/souq-parallax-growth.webp",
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
    image: "/images/souq-parallax-scale.webp",
    taglineColor: "#FFFFFF",
    ctaBg: "#7CC8CE",
    ctaText: "#0B1F35",
    glowColor: "rgba(124, 200, 206, 0.35)",
    particles: true,
  },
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
        className="sp-hero-scrim sp-hero-scrim--vignette pointer-events-none absolute inset-0 z-[1]"
      />
      <div
        aria-hidden
        className="sp-hero-scrim sp-hero-scrim--bottom pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[52%]"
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
                  section.image !== "/images/souq-hero-flagship.webp"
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
