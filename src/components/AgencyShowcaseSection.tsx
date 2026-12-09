"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Layers, Palette, Rocket, Sparkles } from "lucide-react";
import { useState } from "react";
import type { Locale } from "@/i18n/config";
import { onboardingUrl } from "@/lib/env";
import { easeOutExpo } from "@/lib/motion";
import { useSectionConfig } from "@/lib/storeCustomizer";
import { CustomizableSection } from "./CustomizableSection";
import { HoverRevealImageCard, ModernSweepCard } from "./MotionPrimitives";

const CAPABILITIES = [
  {
    id: "brand-system",
    num: "01",
    icon: Palette,
    kickerAr: "الهوية البصرية الفاخرة",
    kickerEn: "BESPOKE BRAND ARCHITECTURE",
    titleAr: "تصميم متجر بمستوى وكالات التصميم العالمية",
    titleEn: "Flagship Agency-Grade Storefronts",
    bodyAr:
      "هندسة واجهات متاجر سعودية تبرز قيمة منتجاتك وتمنح عميلك انطباعاً فاخراً من الثانية الأولى — بسرعة تحميل فائقة وبدون أي قوالب مكررة.",
    bodyEn:
      "Editorial-grade Saudi storefronts crafted to elevate perceived brand value from the very first scroll — ultra-fast, crisp, and built to convert.",
    image: "/images/souq-parallax-launch.jpg",
    metric: "0.4s",
    metricLabelAr: "زمن استجابة الصفحة",
    metricLabelEn: "First Paint Speed",
  },
  {
    id: "ai-visuals",
    num: "02",
    icon: Sparkles,
    kickerAr: "استوديو المحتوى والذكاء",
    kickerEn: "AI VISUAL & COPY ENGINE",
    titleAr: "توليد صور المنتجات والمحتوى الإعلاني فورياً",
    titleEn: "Studio Product Visuals On Demand",
    bodyAr:
      "استبدل جلسات التصوير المكلفة باستوديو ذكاء اصطناعي مدمج يصنع صوراً عصرية لمنتجاتك وبنرات عروض متناسقة مع ألوان علامتك.",
    bodyEn:
      "Replace expensive studio shoots with an integrated AI creative studio generating cohesive luxury product shots and seasonal campaign banners.",
    image: "/images/souq-parallax-aistudio.jpg",
    metric: "10×",
    metricLabelAr: "سرعة إطلاق الحملات",
    metricLabelEn: "Faster Campaign Launch",
  },
  {
    id: "conversion-ux",
    num: "03",
    icon: Layers,
    kickerAr: "تجربة شراء عالية التحويل",
    kickerEn: "HIGH-CONVERSION COMMERCE UX",
    titleAr: "سلة شراء ذكية بصفحة واحدة ودفع فوري",
    titleEn: "Frictionless Checkout Architecture",
    bodyAr:
      "تصميم رحلة العميل بعناية من صفحة المنتج حتى إتمام الدفع عبر أبل باي ومدى وتمارا وتابي بضغطتين فقط لرفع معدل إتمام الطلبات.",
    bodyEn:
      "Precision-engineered shopping flows from product discovery to two-tap Apple Pay, Mada, Tamara, and Tabby checkout that maximize order completion.",
    image: "/images/souq-parallax-growth.jpg",
    metric: "+42%",
    metricLabelAr: "نمو إتمام الطلبات",
    metricLabelEn: "Checkout Completion Lift",
  },
  {
    id: "cloud-scale",
    num: "04",
    icon: Rocket,
    kickerAr: "التشغيل والنمو السحابي",
    kickerEn: "CLOUD SCALE & OPERATIONS",
    titleAr: "بنية تحتية مستعدة لمواسم الذروة والعروض",
    titleEn: "Engineered For Peak Shopping Seasons",
    bodyAr:
      "ربط آلي مع المستودعات، شركات الشحن، والفوترة الإلكترونية للزكاة والضريبة لتدير آلاف الطلبات اليومية بسلاسة تامة.",
    bodyEn:
      "Automated courier dispatch, real-time multi-warehouse sync, and ZATCA e-invoicing built to handle thousands of concurrent peak orders smoothly.",
    image: "/images/souq-parallax-scale.jpg",
    metric: "99.9%",
    metricLabelAr: "استقرار المنصة",
    metricLabelEn: "Platform Reliability",
  },
];

export function AgencyShowcaseSection({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const installHref = onboardingUrl();
  const { section } = useSectionConfig("agencyShowcase");
  const capabilities = CAPABILITIES.map((c, idx) => ({
    ...c,
    image:
      section.galleryImages?.[idx] ||
      (idx === 0 && section.image && section.image !== "/images/souq-ai-studio.jpg"
        ? section.image
        : c.image),
  }));
  const [activeId, setActiveId] = useState(CAPABILITIES[0].id);

  const activeCap = capabilities.find((c) => c.id === activeId) ?? capabilities[0];
  const heading =
    section.customTitle ||
    (isAr
      ? "استوديو وكالة رقمية متكامل داخل متجرك"
      : "A Modern Commerce Agency Built Into Your Store");
  const subtitle =
    section.customSubtitle ||
    (isAr
      ? "نجمع بين جماليات التصميم التحريري الفاخر وهندسة المبيعات الحديثة لنصنع لك متجراً ينافس أكبر العلامات."
      : "We combine editorial design direction with modern conversion engineering so your brand launches like a flagship label.");

  return (
    <CustomizableSection sectionId="agencyShowcase" locale={locale}>
      <section className="souq-section relative overflow-hidden">
        <div className="souq-container">
          {/* Editorial Section Header */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span
                className="text-xs font-extrabold uppercase tracking-[0.22em]"
                style={{ color: "var(--souq-gold)" }}
              >
                {isAr ? "استوديو سوق بوينت الإبداعي" : "SOUQ POINT CREATIVE STUDIO"}
              </span>
              <h2 className="font-display mt-3 text-[clamp(1.9rem,3.6vw,3.1rem)] font-black leading-[1.12] tracking-tight text-[color:var(--souq-primary)] [text-wrap:balance]">
                {heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[color:var(--souq-text-muted)]">
                {subtitle}
              </p>
            </div>
            <a
              href={installHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-shine inline-flex shrink-0 items-center gap-2 self-start lg:self-end"
            >
              <span>{isAr ? "تثبيت متجرك الآن" : "Install Your Store"}</span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* LAYOUT 1: Interactive 3D Agency Stage with Live Image Swap */}
          {section.layout === "layout1" ? (
            <div className="mt-12 grid items-stretch gap-7 lg:grid-cols-12">
              <div className="flex flex-col gap-3 lg:col-span-5">
                {capabilities.map((cap) => {
                  const Icon = cap.icon;
                  const isActive = cap.id === activeCap.id;
                  return (
                    <button
                      key={cap.id}
                      type="button"
                      onMouseEnter={() => setActiveId(cap.id)}
                      onClick={() => setActiveId(cap.id)}
                      className={`group flex w-full items-start gap-4 rounded-3xl p-5 text-start transition-all duration-300 ${
                        isActive
                          ? "bg-[var(--souq-primary)] text-white shadow-xl"
                          : "bg-white text-[color:var(--souq-primary)] shadow-sm hover:bg-[var(--souq-mist)]"
                      }`}
                    >
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition ${
                          isActive
                            ? "bg-white/12 text-[color:var(--souq-gold-soft)]"
                            : "bg-[var(--souq-mist)] text-[color:var(--souq-primary)]"
                        }`}
                      >
                        <Icon size={20} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-[10px] font-extrabold uppercase tracking-[0.18em]"
                            style={{
                              color: isActive ? "var(--souq-accent-soft)" : "var(--souq-gold)",
                            }}
                          >
                            {cap.num} · {isAr ? cap.kickerAr : cap.kickerEn}
                          </span>
                        </div>
                        <h3
                          className={`font-display mt-1 text-base font-extrabold leading-snug ${
                            isActive ? "text-white" : "text-[color:var(--souq-primary)]"
                          }`}
                        >
                          {isAr ? cap.titleAr : cap.titleEn}
                        </h3>
                        <p
                          className={`mt-1.5 text-xs leading-relaxed ${
                            isActive ? "text-white/80" : "text-[color:var(--souq-text-muted)]"
                          }`}
                        >
                          {isAr ? cap.bodyAr : cap.bodyEn}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="relative overflow-hidden rounded-[2rem] bg-[#0B1F35] shadow-2xl lg:col-span-7 min-h-[420px] lg:min-h-[520px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCap.id}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: easeOutExpo }}
                    className="relative flex h-full w-full flex-col justify-between p-7 sm:p-9"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeCap.image}
                      alt={isAr ? activeCap.titleAr : activeCap.titleEn}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div
                      aria-hidden
                      className="sp-media-scrim absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(11,31,53,0.28) 0%, rgba(11,31,53,0.45) 45%, rgba(8,21,37,0.92) 100%)",
                      }}
                    />

                    {/* Top Metric Pill (flex-column guarantees zero overlap!) */}
                    <div className="relative z-10 flex items-center justify-between gap-4">
                      <span className="rounded-full bg-[#0B1F35]/70 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[color:var(--souq-accent-soft)] backdrop-blur-md">
                        {activeCap.num} / 04
                      </span>
                      <div className="rounded-2xl bg-[#0B1F35]/75 px-4 py-2 text-end backdrop-blur-md">
                        <p
                          className="font-display text-2xl font-black leading-none"
                          style={{ color: "var(--souq-gold-soft)" }}
                        >
                          {activeCap.metric}
                        </p>
                        <p className="mt-0.5 text-[10px] font-bold text-white/75">
                          {isAr ? activeCap.metricLabelAr : activeCap.metricLabelEn}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Editorial Caption */}
                    <div className="relative z-10 mt-auto pt-24">
                      <p
                        className="text-xs font-extrabold uppercase tracking-[0.2em]"
                        style={{ color: "var(--souq-gold-soft)" }}
                      >
                        {isAr ? activeCap.kickerAr : activeCap.kickerEn}
                      </p>
                      <h3 className="font-display mt-2 max-w-xl text-2xl font-black leading-tight text-white sm:text-3xl">
                        {isAr ? activeCap.titleAr : activeCap.titleEn}
                      </h3>
                      <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-white/85">
                        {isAr ? activeCap.bodyAr : activeCap.bodyEn}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          ) : null}

          {/* LAYOUT 2: Editorial Numbered Capabilities Rows */}
          {section.layout === "layout2" ? (
            <div className="mt-12 space-y-4">
              {capabilities.map((cap) => {
                const Icon = cap.icon;
                return (
                  <ModernSweepCard
                    key={cap.id}
                    variant="white"
                    className="grid items-center gap-6 p-6 sm:grid-cols-12 sm:p-8"
                  >
                    <div className="flex items-center gap-4 sm:col-span-5">
                      <span
                        className="font-display text-3xl font-black"
                        style={{ color: "var(--souq-gold)" }}
                      >
                        {cap.num}
                      </span>
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--souq-mist)] text-[color:var(--souq-primary)]">
                        <Icon size={22} />
                      </span>
                      <div>
                        <p className="text-[10px] font-extrabold uppercase tracking-widest text-[color:var(--souq-mid)]">
                          {isAr ? cap.kickerAr : cap.kickerEn}
                        </p>
                        <h3 className="font-display mt-1 text-lg font-extrabold text-[color:var(--souq-primary)]">
                          {isAr ? cap.titleAr : cap.titleEn}
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-[color:var(--souq-text-muted)] sm:col-span-5">
                      {isAr ? cap.bodyAr : cap.bodyEn}
                    </p>
                    <div className="flex flex-col items-start sm:col-span-2 sm:items-end">
                      <span className="font-display text-2xl font-black text-[color:var(--souq-primary)]">
                        {cap.metric}
                      </span>
                      <span className="text-[11px] font-bold text-[color:var(--souq-text-muted)]">
                        {isAr ? cap.metricLabelAr : cap.metricLabelEn}
                      </span>
                    </div>
                  </ModernSweepCard>
                );
              })}
            </div>
          ) : null}

          {/* LAYOUT 3: Creative Bento Hover Gallery */}
          {section.layout === "layout3" ? (
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {capabilities.map((cap) => (
                <HoverRevealImageCard
                  key={cap.id}
                  src={cap.image}
                  alt={isAr ? cap.titleAr : cap.titleEn}
                  kicker={`${cap.num} · ${isAr ? cap.kickerAr : cap.kickerEn}`}
                  title={isAr ? cap.titleAr : cap.titleEn}
                  body={isAr ? cap.bodyAr : cap.bodyEn}
                  actionLabel={isAr ? "تثبيت المتجر" : "Install Store"}
                  href={installHref}
                  external
                  aspectClass="min-h-[340px]"
                  badge={
                    <span className="rounded-full bg-[#0B1F35]/80 px-3.5 py-1.5 text-xs font-black text-[color:var(--souq-gold-soft)] backdrop-blur-md">
                      {cap.metric}
                    </span>
                  }
                />
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </CustomizableSection>
  );
}
