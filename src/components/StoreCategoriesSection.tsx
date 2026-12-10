"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpLeft, ArrowUpRight, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/i18n/config";
import { STORE_CATEGORY_THEMES, type StoreCategoryTheme } from "@/lib/catalogData";
import { onboardingUrl } from "@/lib/env";
import { easeOutExpo } from "@/lib/motion";
import {
  CURATED_IMAGES,
  SectionIconView,
  useSectionConfig,
  useStoreCustomizer,
  type IconKey,
} from "@/lib/storeCustomizer";
import { CustomizableSection } from "./CustomizableSection";
import { InnerSelectable } from "./InnerSelectable";
import { HoverRevealImageCard, ModernSweepCard } from "./MotionPrimitives";
import { SectionDecor } from "./SectionDecor";

const PICKABLE_ICONS: IconKey[] = [
  "shirt",
  "sparkles",
  "coffee",
  "gift",
  "smartphone",
  "gem",
  "sofa",
  "car",
  "food",
  "flower",
  "store",
  "bag",
  "cpu",
  "globe",
  "palette",
  "award",
];

export function StoreCategoriesSection({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const reduce = useReducedMotion();
  const {
    config,
    addCustomCategory,
    removeCustomCategory,
    selectedInnerCardId,
    selectInnerCard,
    editOverlay,
    adminMode,
  } = useStoreCustomizer();
  const { section, motionStyle } = useSectionConfig("categories");
  const noMotion = Boolean(reduce) || motionStyle === "minimal";
  const installHref = onboardingUrl();
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;
  const canSelectCards = adminMode && editOverlay;

  const [addOpen, setAddOpen] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const [descInput, setDescInput] = useState("");
  const [countInput, setCountInput] = useState("8");
  const [iconInput, setIconInput] = useState<IconKey>("store");
  const [imageInput, setImageInput] = useState<string>(CURATED_IMAGES[0].src);
  const [tagInput, setTagInput] = useState<"retail" | "luxury" | "food" | "services">("retail");

  const builtInTen = STORE_CATEGORY_THEMES.slice(0, 10);
  const allShown: Array<StoreCategoryTheme & { isCustom?: boolean }> = [
    ...config.customCategories.map((c) => ({ ...c, isCustom: true })),
    ...builtInTen,
  ];

  const title =
    section.customTitle ||
    (isAr
      ? "ثيمات ومواقع جاهزة لكل القطاعات التجارية"
      : "Ready-to-Launch Themes for Every Store Category");
  const subtitle =
    section.customSubtitle ||
    (isAr
      ? "اختر قطاع مشروعك من بين أكثر من ١٠ قطاعات متخصصة بأيقونات وهوية احترافية، أو أضف قطاعك الجديد مباشرة خلال ثوانٍ."
      : "Launch an e-commerce store or brand website across 10+ specialized industries—fully customizable with icons, layouts, and instant setup.");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = nameInput.trim();
    if (!cleanName) return;
    addCustomCategory({
      nameAr: cleanName,
      nameEn: cleanName,
      descAr:
        descInput.trim() ||
        (isAr
          ? "قالب متجر متكامل مخصص لهذا القطاع مع دفع إلكتروني وشحن فوري."
          : "Custom industry storefront with instant Saudi payments and shipping."),
      descEn:
        descInput.trim() ||
        "Custom industry storefront with instant Saudi payments and shipping.",
      templatesCount: Math.max(1, Number(countInput) || 6),
      icon: iconInput,
      image: imageInput,
      tag: tagInput,
    });
    setNameInput("");
    setDescInput("");
    setCountInput("8");
    setAddOpen(false);
  };

  return (
    <CustomizableSection sectionId="categories" locale={locale}>
      <section
        id="categories"
        className="souq-section relative"
        style={{ background: "var(--souq-surface)" }}
      >
        <SectionDecor tone="gold" />
        <div className="souq-container relative z-[1]">
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="section-head max-w-2xl">
              <InnerSelectable
                sectionId="categories"
                elId="eyebrow"
                as="p"
                className="souq-eyebrow flex items-center gap-2"
              >
                <span className="sp-inner-icon inline-flex">
                  <SectionIconView
                    name={section.icon}
                    size={15}
                    style={{ color: "var(--el-eyebrow-icon, var(--souq-gold))" }}
                  />
                </span>
                <span>
                  {isAr ? "قطاعات وثيمات سوق بوينت" : "INDUSTRY THEMES & CATEGORIES"}
                </span>
              </InnerSelectable>
              <InnerSelectable sectionId="categories" elId="title" as="h2" className="souq-title">
                {title}
              </InnerSelectable>
              <InnerSelectable sectionId="categories" elId="subtitle" as="p" className="souq-lead">
                {subtitle}
              </InnerSelectable>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <InnerSelectable
                sectionId="categories"
                elId="btnAdd"
                as="button"
                type="button"
                onClick={() => setAddOpen(true)}
                className="inline-flex items-center gap-2 rounded-2xl bg-[var(--souq-mist)] px-4 py-3 text-xs font-extrabold text-[color:var(--souq-primary)] shadow-[0_12px_28px_-14px_rgba(17,46,77,0.16)] transition hover:-translate-y-0.5 hover:bg-[color:var(--souq-gold)]"
              >
                <Plus size={15} />
                <span>{isAr ? "إضافة قطاع / ثيم جديد" : "Add Category / Theme"}</span>
              </InnerSelectable>

              <InnerSelectable
                sectionId="categories"
                elId="btnExplore"
                as="a"
                href={`/${locale}/themes`}
                className="btn btn-dark"
              >
                <span>
                  {isAr
                    ? `عرض جميع القطاعات (${STORE_CATEGORY_THEMES.length + config.customCategories.length}+)`
                    : `Explore All Categories (${STORE_CATEGORY_THEMES.length + config.customCategories.length}+)`}
                </span>
                <ArrowIcon size={15} />
              </InnerSelectable>
            </div>
          </div>

          {/* Layout 2: Compact 5x2 Icon Matrix */}
          {section.layout === "layout2" ? (
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {allShown.map((cat, idx) => {
                const isCardSelected = selectedInnerCardId === cat.id;
                return (
                <div
                  key={cat.id}
                  data-inner-card={cat.id}
                  data-inner-el="card"
                  className={`relative ${isCardSelected ? "is-inner-selected" : ""}`}
                  onClick={(e) => {
                    if (!canSelectCards) return;
                    e.preventDefault();
                    e.stopPropagation();
                    selectInnerCard("categories", cat.id);
                  }}
                >
                <ModernSweepCard
                  variant={idx % 5 === 0 ? "navy" : "white"}
                  delay={idx * 0.035}
                  disabled={noMotion}
                  className="relative flex h-full flex-col justify-between p-5"
                >
                  {cat.isCustom && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeCustomCategory(cat.id);
                      }}
                      aria-label={isAr ? "حذف" : "Remove"}
                      className="absolute end-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-rose-500/90 text-white transition hover:bg-rose-600"
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                  <div>
                    <div
                      data-inner-el="cardIcon"
                      className="sp-inner-icon mb-4 flex h-12 w-12 items-center justify-center rounded-2xl"
                      style={{
                        background:
                          idx % 5 === 0
                            ? "rgba(124,200,206,0.18)"
                            : "var(--souq-mist)",
                        color:
                          idx % 5 === 0
                            ? "var(--souq-gold-soft)"
                            : "var(--souq-primary)",
                      }}
                    >
                      <SectionIconView name={cat.icon} size={22} />
                    </div>
                    <h3
                      data-inner-el="cardTitle"
                      className={`sp-inner-text font-display text-base font-black leading-snug ${
                        idx % 5 === 0 ? "text-white" : "text-[color:var(--souq-primary)]"
                      }`}
                    >
                      {isAr ? cat.nameAr : cat.nameEn}
                    </h3>
                    <p
                      data-inner-el="cardBody"
                      className={`sp-inner-text mt-1.5 text-xs leading-relaxed ${
                        idx % 5 === 0 ? "text-white/75" : "text-[color:var(--souq-text-muted)]"
                      }`}
                    >
                      {isAr ? cat.descAr : cat.descEn}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between pt-2">
                    <span
                      className="text-[11px] font-extrabold"
                      style={{
                        color:
                          idx % 5 === 0 ? "var(--souq-gold-soft)" : "var(--souq-gold)",
                      }}
                    >
                      {cat.templatesCount} {isAr ? "قالب جاهز" : "themes"}
                    </span>
                    <a
                      href={installHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-inner-el="cardBtn"
                      onClick={(e) => e.stopPropagation()}
                      className={`sp-inner-btn inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-extrabold ${
                        idx % 5 === 0 ? "text-[color:var(--souq-accent-soft)]" : "text-[color:var(--souq-primary)]"
                      }`}
                    >
                      <span>{isAr ? "تثبيت" : "Install"}</span>
                      <ArrowIcon size={12} />
                    </a>
                  </div>
                </ModernSweepCard>
                </div>
              );
              })}
            </div>
          ) : section.layout === "layout3" ? (
            /* Layout 3: Editorial Split Showcase */
            <div className="grid gap-5 md:grid-cols-2">
              {allShown.map((cat, idx) => {
                const isCardSelected = selectedInnerCardId === cat.id;
                return (
                <div
                  key={cat.id}
                  data-inner-card={cat.id}
                  data-inner-el="card"
                  className={`relative ${isCardSelected ? "is-inner-selected" : ""}`}
                  onClick={(e) => {
                    if (!canSelectCards) return;
                    e.preventDefault();
                    e.stopPropagation();
                    selectInnerCard("categories", cat.id);
                  }}
                >
                <ModernSweepCard
                  variant={idx % 3 === 0 ? "navy" : "white"}
                  delay={idx * 0.04}
                  disabled={noMotion}
                  className="relative grid items-center gap-5 p-5 sm:grid-cols-[140px_1fr]"
                >
                  {cat.isCustom && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeCustomCategory(cat.id);
                      }}
                      aria-label={isAr ? "حذف" : "Remove"}
                      className="absolute end-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-rose-500/90 text-white transition hover:bg-rose-600"
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                  <div className="h-32 overflow-hidden rounded-2xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cat.image}
                      alt={isAr ? cat.nameAr : cat.nameEn}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition duration-700 hover:scale-105"
                    />
                  </div>
                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      <span
                        className="sp-inner-icon flex h-8 w-8 items-center justify-center rounded-xl"
                        style={{
                          background:
                            idx % 3 === 0 ? "rgba(124,200,206,0.18)" : "var(--souq-mist)",
                          color:
                            idx % 3 === 0 ? "var(--souq-gold-soft)" : "var(--souq-primary)",
                        }}
                      >
                        <SectionIconView name={cat.icon} size={16} />
                      </span>
                      <span
                        className="text-[11px] font-extrabold"
                        style={{
                          color:
                            idx % 3 === 0 ? "var(--souq-accent-soft)" : "var(--souq-gold)",
                        }}
                      >
                        {cat.templatesCount} {isAr ? "قالب جاهز" : "themes ready"}
                      </span>
                    </div>
                    <h3
                      className={`sp-inner-text font-display text-lg font-black ${
                        idx % 3 === 0 ? "text-white" : "text-[color:var(--souq-primary)]"
                      }`}
                    >
                      {isAr ? cat.nameAr : cat.nameEn}
                    </h3>
                    <p
                      className={`sp-inner-text mt-1 text-xs leading-relaxed ${
                        idx % 3 === 0 ? "text-white/75" : "text-[color:var(--souq-text-muted)]"
                      }`}
                    >
                      {isAr ? cat.descAr : cat.descEn}
                    </p>
                  </div>
                </ModernSweepCard>
                </div>
              );
              })}
            </div>
          ) : (
            /* Layout 1 (Default): 10-Category Icon + Hover-Reveal Full-Image Grid */
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {allShown.map((cat) => {
                const isCardSelected = selectedInnerCardId === cat.id;
                return (
                <div
                  key={cat.id}
                  data-inner-card={cat.id}
                  data-inner-el="card"
                  className={`relative ${isCardSelected ? "is-inner-selected" : ""}`}
                  onClick={(e) => {
                    if (!canSelectCards) return;
                    e.preventDefault();
                    e.stopPropagation();
                    selectInnerCard("categories", cat.id);
                  }}
                >
                  {cat.isCustom && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeCustomCategory(cat.id);
                      }}
                      aria-label={isAr ? "حذف" : "Remove"}
                      className="absolute end-3 top-3 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-rose-500/95 text-white shadow-md transition hover:bg-rose-600"
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                  <HoverRevealImageCard
                    src={cat.image}
                    alt={isAr ? cat.nameAr : cat.nameEn}
                    kicker={`${cat.templatesCount} ${isAr ? "قالب جاهز" : "THEMES"}`}
                    title={isAr ? cat.nameAr : cat.nameEn}
                    body={isAr ? cat.descAr : cat.descEn}
                    badge={
                      <span
                        data-inner-el="cardIcon"
                        className="sp-inner-icon flex h-10 w-10 items-center justify-center rounded-2xl bg-[color:var(--souq-primary)]/85 text-[color:var(--souq-gold-soft)] backdrop-blur-md"
                      >
                        <SectionIconView name={cat.icon} size={18} />
                      </span>
                    }
                    actionLabel={isAr ? "ابدأ هذا المتجر الآن" : "Install This Theme"}
                    href={installHref}
                    external
                    aspectClass="min-h-[270px]"
                  />
                </div>
              );
              })}
            </div>
          )}

          {/* Bottom See More Banner */}
          <InnerSelectable
            sectionId="categories"
            elId="banner"
            className="mt-10 flex flex-col items-center justify-between gap-4 rounded-[var(--radius-xl)] bg-[color:var(--souq-primary)] p-6 text-white shadow-[0_24px_60px_-24px_rgba(17,46,77,0.45)] sm:flex-row sm:px-8"
          >
            <InnerSelectable sectionId="categories" elId="bannerText" className="min-w-0">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[color:var(--souq-gold-soft)]">
                {isAr ? "مكتبة الثيمات الكاملة" : "FULL THEME CATALOG"}
              </p>
              <h3 className="font-display mt-1 text-xl font-black text-white">
                {isAr
                  ? "هل تبحث عن قطاع آخر؟ استعرض أكثر من ١٨ قطاعاً وموقعاً جاهزاً"
                  : "Need another industry? Browse all 18+ store & website categories"}
              </h3>
            </InnerSelectable>
            <div className="flex flex-wrap items-center gap-3">
              <Link href={`/${locale}/themes`} className="btn btn-gold btn-shine">
                <span>{isAr ? "استعرض المزيد من القطاعات" : "See All Categories"}</span>
                <ArrowIcon size={15} />
              </Link>
            </div>
          </InnerSelectable>
        </div>

        {/* Runtime "+ Add Category / Theme" Modal (Portaled to document.body so it sits above navbar & scrolls cleanly on mobile) */}
        {typeof document !== "undefined"
          ? createPortal(
              <AnimatePresence>
                {addOpen && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    role="dialog"
                    aria-modal="true"
                    className="fixed inset-0 z-[220] flex items-center justify-center overflow-y-auto bg-[#081526]/75 p-3 sm:p-5 backdrop-blur-sm"
                    onClick={() => setAddOpen(false)}
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.94, y: 18 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.94, y: 16 }}
                      transition={{ duration: 0.3, ease: easeOutExpo }}
                      onClick={(e) => e.stopPropagation()}
                      className="my-auto max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-5 sm:p-6 text-[color:var(--souq-primary)] shadow-[0_32px_90px_-20px_rgba(8,21,38,0.65)]"
                    >
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[color:var(--souq-gold)]">
                      {isAr ? "إضافة فورية" : "RUNTIME BUILDER"}
                    </p>
                    <h3 className="font-display text-xl font-black">
                      {isAr ? "إضافة قطاع أو ثيم متجر جديد" : "Add New Store Category / Theme"}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAddOpen(false)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--souq-mist)] text-[color:var(--souq-primary)]"
                    aria-label="Close"
                  >
                    <X size={16} />
                  </button>
                </div>

                <form onSubmit={handleAdd} className="space-y-4">
                  <div>
                    <label className="mb-1 block text-xs font-extrabold">
                      {isAr ? "اسم القطاع / نوع المتجر" : "Category / Store Name"}
                    </label>
                    <input
                      type="text"
                      required
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder={isAr ? "مثال: متاجر الكتب والقرطاسية" : "e.g., Pet Care & Supplies"}
                      className="w-full rounded-xl bg-[var(--souq-mist)] px-3.5 py-2.5 text-sm font-semibold outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-extrabold">
                      {isAr ? "وصف مختصر" : "Short Description"}
                    </label>
                    <textarea
                      rows={2}
                      value={descInput}
                      onChange={(e) => setDescInput(e.target.value)}
                      placeholder={
                        isAr
                          ? "اكتب مزايا القالب لهذا القطاع..."
                          : "Describe what makes this store theme special..."
                      }
                      className="w-full rounded-xl bg-[var(--souq-mist)] px-3.5 py-2.5 text-sm font-medium outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs font-extrabold">
                        {isAr ? "التصنيف" : "Group"}
                      </label>
                      <select
                        value={tagInput}
                        onChange={(e) =>
                          setTagInput(e.target.value as "retail" | "luxury" | "food" | "services")
                        }
                        className="w-full rounded-xl bg-[var(--souq-mist)] px-3 py-2.5 text-xs font-bold outline-none"
                      >
                        <option value="retail">{isAr ? "التجزئة" : "Retail"}</option>
                        <option value="luxury">{isAr ? "الفخامة" : "Luxury"}</option>
                        <option value="food">{isAr ? "الأغذية والقهوة" : "Food & Cafe"}</option>
                        <option value="services">{isAr ? "الخدمات" : "Services"}</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-extrabold">
                        {isAr ? "عدد القوالب" : "Templates Count"}
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={99}
                        value={countInput}
                        onChange={(e) => setCountInput(e.target.value)}
                        className="w-full rounded-xl bg-[var(--souq-mist)] px-3 py-2.5 text-xs font-bold outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-extrabold">
                      {isAr ? "اختر الأيقونة" : "Choose Icon"}
                    </label>
                    <div className="grid grid-cols-8 gap-1.5">
                      {PICKABLE_ICONS.map((ic) => (
                        <button
                          key={ic}
                          type="button"
                          onClick={() => setIconInput(ic)}
                          className={`flex h-9 items-center justify-center rounded-xl transition ${
                            iconInput === ic
                              ? "bg-[color:var(--souq-primary)] text-[color:var(--souq-gold-soft)] shadow-sm"
                              : "bg-[var(--souq-mist)] text-[color:var(--souq-primary)] hover:bg-[color:var(--souq-accent-soft)]/35"
                          }`}
                        >
                          <SectionIconView name={ic} size={16} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-extrabold">
                      {isAr ? "صورة الغلاف" : "Cover Image"}
                    </label>
                    <div className="grid grid-cols-6 gap-2">
                      {CURATED_IMAGES.map((img) => (
                        <button
                          key={img.id}
                          type="button"
                          onClick={() => setImageInput(img.src)}
                          className={`h-11 overflow-hidden rounded-xl transition ${
                            imageInput === img.src
                              ? "ring-2 ring-[color:var(--souq-gold)] ring-offset-1"
                              : "opacity-75 hover:opacity-100"
                          }`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={img.src}
                            alt={img.labelEn}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setAddOpen(false)}
                      className="rounded-xl bg-[var(--souq-mist)] px-4 py-2.5 text-xs font-extrabold text-[color:var(--souq-primary)]"
                    >
                      {isAr ? "إلغاء" : "Cancel"}
                    </button>
                    <button type="submit" className="btn btn-gold">
                      <Plus size={14} />
                      <span>{isAr ? "إضافة وحفظ فوراً" : "Add Category Now"}</span>
                    </button>
                  </div>
                </form>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>,
              document.body,
            )
          : null}
      </section>
    </CustomizableSection>
  );
}
