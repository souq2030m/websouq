"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  Cpu,
  Crown,
  Headphones,
  LayoutGrid,
  Megaphone,
  Minus,
  Paintbrush,
  Palette,
  PencilLine,
  Plus,
  Rocket,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  Store,
  Table2,
  Trash2,
  TrendingUp,
  Zap,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { onboardingUrl } from "@/lib/env";
import {
  PRICING_STYLE_PRESETS,
  useSectionConfig,
  useStoreCustomizer,
  type EditablePricingPlan,
  type PricingCategoryIcon,
  type PricingCellStatus,
  type PricingCellValue,
  type PricingPlanIcon,
  type PricingStyleConfig,
} from "@/lib/storeCustomizer";
import { CustomizableSection } from "./CustomizableSection";
import { SouqLogo } from "./SouqLogo";

function periodTotal(monthly: number, months: 1 | 6 | 12): number {
  const pct = months === 6 ? 15 : months === 12 ? 25 : 0;
  return Math.round((monthly * months * (100 - pct)) / 100);
}

function PlanIcon({ icon, size = 20 }: { icon?: PricingPlanIcon; size?: number }) {
  switch (icon) {
    case "store":
      return <Store size={size} />;
    case "trending":
      return <TrendingUp size={size} />;
    case "crown":
      return <Crown size={size} />;
    case "sparkles":
      return <Sparkles size={size} />;
    case "rocket":
    default:
      return <Rocket size={size} />;
  }
}

function CategoryIcon({ icon, size = 20 }: { icon: PricingCategoryIcon; size?: number }) {
  switch (icon) {
    case "store":
      return <Store size={size} />;
    case "cart":
      return <ShoppingCart size={size} />;
    case "paintbrush":
      return <Paintbrush size={size} />;
    case "cpu":
      return <Cpu size={size} />;
    case "megaphone":
      return <Megaphone size={size} />;
    case "barchart":
    default:
      return <BarChart3 size={size} />;
  }
}

function CellDisplay({
  cell,
  isAr,
  styleCfg,
}: {
  cell: PricingCellValue | undefined;
  isAr: boolean;
  styleCfg: PricingStyleConfig;
}) {
  const text = cell ? (isAr ? cell.ar : cell.en) : isAr ? "غير متاح" : "Not available";
  const status: PricingCellStatus = cell?.status ?? "dash";

  if (status === "check") {
    return (
      <span
        className="inline-flex items-center justify-center gap-1.5 text-xs font-extrabold sm:text-[13px]"
        style={{ color: styleCfg.textColor }}
      >
        <CheckCircle2
          size={16}
          className="shrink-0"
          fill={styleCfg.checkColor}
          stroke="#FFFFFF"
          strokeWidth={2.2}
        />
        <span className="tabular-nums">{text}</span>
      </span>
    );
  }

  if (status === "dash") {
    return (
      <span className="inline-flex items-center justify-center gap-1 text-xs font-semibold text-[#475569] sm:text-[13px]">
        <Minus size={13} className="shrink-0 opacity-75" />
        <span>{text}</span>
      </span>
    );
  }

  if (status === "amber") {
    return (
      <span className="inline-flex items-center justify-center rounded-md bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-extrabold text-[#78350F] sm:text-[12.5px]">
        {text}
      </span>
    );
  }

  if (status === "highlight") {
    return (
      <span
        className="inline-flex items-center justify-center rounded-md px-2.5 py-0.5 text-xs font-black sm:text-[13px]"
        style={{
          backgroundColor: `${styleCfg.accentColor}26`,
          color: styleCfg.textColor,
        }}
      >
        {text}
      </span>
    );
  }

  if (status === "book") {
    return (
      <span
        className="inline-flex items-center justify-center gap-1.5 text-xs font-extrabold sm:text-[13px]"
        style={{ color: styleCfg.textColor }}
      >
        <BookOpen size={15} className="shrink-0" />
        <span>{text}</span>
      </span>
    );
  }

  if (status === "headset") {
    return (
      <span
        className="inline-flex items-center justify-center gap-1.5 text-xs font-extrabold sm:text-[13px]"
        style={{ color: styleCfg.textColor }}
      >
        <Headphones size={15} className="shrink-0" />
        <span>{text}</span>
      </span>
    );
  }

  return (
    <span
      className="text-xs font-extrabold tabular-nums sm:text-[13px]"
      style={{ color: styleCfg.textColor }}
    >
      {text}
    </span>
  );
}

const CELL_STATUS_OPTIONS: { value: PricingCellStatus; ar: string; en: string }[] = [
  { value: "check", ar: "✓ متاح", en: "✓ Check" },
  { value: "text", ar: "نص / رقم", en: "Text / Num" },
  { value: "highlight", ar: "مميز", en: "Highlight" },
  { value: "amber", ar: "محدود / ذهبي", en: "Amber Tag" },
  { value: "dash", ar: "— غير متاح", en: "— Dash" },
  { value: "headset", ar: "دعم سماعة", en: "Headset" },
  { value: "book", ar: "مركز مساعدة", en: "Help Book" },
];

const CATEGORY_ICON_OPTIONS: { value: PricingCategoryIcon; ar: string; en: string }[] = [
  { value: "store", ar: "متجر", en: "Store" },
  { value: "cart", ar: "طلبات", en: "Cart" },
  { value: "paintbrush", ar: "تصميم", en: "Design" },
  { value: "cpu", ar: "ذكاء اصطناعي", en: "AI" },
  { value: "megaphone", ar: "تسويق", en: "Marketing" },
  { value: "barchart", ar: "تقارير", en: "Reports" },
];

export function Pricing({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const isAr = locale === "ar";
  const currency = isAr ? "ريال" : "SAR";
  const periodLabel = isAr ? "/ شهرياً" : "/ month";
  const [months, setMonths] = useState<1 | 6 | 12>(1);
  const [viewMode, setViewMode] = useState<"matrix" | "cards">("matrix");
  const [mobilePlanIdx, setMobilePlanIdx] = useState(0);
  const [inlineEdit, setInlineEdit] = useState(false);

  const [newPlanName, setNewPlanName] = useState("");
  const [newPlanPrice, setNewPlanPrice] = useState("900");
  const [newCatTitle, setNewCatTitle] = useState("");
  const [newCatIcon, setNewCatIcon] = useState<PricingCategoryIcon>("store");
  const [addingRowCatId, setAddingRowCatId] = useState<string | null>(null);
  const [newRowLabel, setNewRowLabel] = useState("");

  const {
    config,
    adminMode,
    openSectionEditor,
    notify,
    updatePricingPlan,
    addPricingPlan,
    removePricingPlan,
    resetPricingPlans,
    updatePricingStyle,
    updatePricingCategory,
    addPricingCategory,
    removePricingCategory,
    updatePricingRow,
    updatePricingCell,
    addPricingRow,
    removePricingRow,
  } = useStoreCustomizer();
  const { section } = useSectionConfig("pricing");

  const plans = config.pricingPlans;
  const matrix = config.pricingMatrix;
  const pStyle = config.pricingStyle;
  const installHref = onboardingUrl();
  const safeMobilePlanIdx = Math.min(mobilePlanIdx, Math.max(0, plans.length - 1));
  const activeMobilePlan: EditablePricingPlan | undefined = plans[safeMobilePlanIdx];
  const isEditing = adminMode && inlineEdit;
  const cardRadius = `${pStyle.cardRadius}px`;

  const periodTabs = useMemo(
    () =>
      [
        { months: 1 as const, label: t.billingPeriod1 },
        { months: 6 as const, label: t.billingPeriod6 },
        { months: 12 as const, label: t.billingPeriod12 },
      ] as const,
    [t.billingPeriod1, t.billingPeriod6, t.billingPeriod12],
  );

  const sideHighlights = isAr
    ? [
        "متجر احترافي متكامل",
        "أدوات ذكاء اصطناعي متقدمة",
        "تسويق ومبيعات أكثر",
        "إدارة مرنة ونمو أسرع",
      ]
    : [
        "Complete professional storefront",
        "Advanced AI creative tools",
        "Higher marketing & sales conversion",
        "Flexible operations & faster scale",
      ];

  const bottomTrust = isAr
    ? [
        { icon: ShieldCheck, label: "بيئة آمنة موثوقة" },
        { icon: Zap, label: "أداء سريع ومستقر" },
        { icon: BarChart3, label: "تقارير وتحليلات متقدمة" },
        { icon: Headphones, label: "دعم فني موثوق" },
      ]
    : [
        { icon: ShieldCheck, label: "Trusted & secure cloud" },
        { icon: Zap, label: "Fast, stable performance" },
        { icon: BarChart3, label: "Advanced sales analytics" },
        { icon: Headphones, label: "Reliable merchant support" },
      ];

  const handleQuickAddPlan = () => {
    const cleanName = newPlanName.trim();
    if (!cleanName) return;
    const price = Math.max(0, Number(newPlanPrice) || 0);
    addPricingPlan({
      nameAr: cleanName,
      nameEn: cleanName,
      descAr: "باقة مخصصة قابلة للتعديل المباشر",
      descEn: "Custom plan editable at runtime",
      monthly: price,
      featured: false,
      tone: "navy",
      icon: "rocket",
      featuresAr: ["تخصيص كامل للمتجر والطلبات", "دعم فني مخصص"],
      featuresEn: ["Full store & order customization", "Dedicated technical support"],
    });
    setNewPlanName("");
    notify(isAr ? "تمت إضافة الباقة الجديدة بنجاح" : "New pricing plan added", "success");
  };

  const handleQuickAddCategory = () => {
    const clean = newCatTitle.trim();
    if (!clean) return;
    addPricingCategory({
      titleAr: clean,
      titleEn: clean,
      icon: newCatIcon,
    });
    setNewCatTitle("");
    notify(isAr ? "تمت إضافة قسم المزايا بنجاح" : "Feature category added", "success");
  };

  const handleQuickAddRow = (catId: string) => {
    const clean = newRowLabel.trim();
    if (!clean) return;
    addPricingRow(catId, { labelAr: clean, labelEn: clean });
    setNewRowLabel("");
    setAddingRowCatId(null);
    notify(isAr ? "تمت إضافة الميزة الجديدة" : "Feature row added", "success");
  };

  return (
    <CustomizableSection sectionId="pricing" locale={locale}>
      <section id="pricing" className="souq-section relative bg-white">
        <div className="souq-container relative z-[1]">
          {/* ================= CLEAN PURE-WHITE HEADER WITH CRISP DARK TEXT ================= */}
          <div className="mb-8 rounded-3xl border border-[#E2E8F0] bg-white px-5 py-7 shadow-[0_14px_38px_-22px_rgba(11,31,53,0.12)] sm:px-8 sm:py-8">
            <div className="grid items-center gap-6 lg:grid-cols-[1fr_1.6fr_1fr]">
              {/* Start Trust Block */}
              <div className="hidden items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 lg:flex">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: pStyle.headerBg }}
                >
                  <ShieldCheck size={20} />
                </div>
                <p className="text-xs font-extrabold leading-snug text-[#0B1F35]">
                  {isAr
                    ? "منصة متكاملة لإنشاء وإدارة وتسويق متجرك"
                    : "All-in-one platform to build, manage & market your store"}
                </p>
              </div>

              {/* Center Title (Crisp Dark Text on Pure White) */}
              <div className="text-center">
                <div className="inline-flex items-center justify-center gap-2.5">
                  <Crown size={28} className="shrink-0" style={{ color: pStyle.accentColor }} />
                  <h2 className="font-display text-3xl font-black tracking-tight text-[#0B1F35] text-balance sm:text-4xl">
                    {section.customTitle ||
                      (isAr ? "باقات اشتراك التجار" : "Merchant Subscription Packages")}
                  </h2>
                </div>
                <p className="mx-auto mt-2 max-w-xl text-sm font-bold text-[#263F59] sm:text-base">
                  {section.customSubtitle ||
                    (isAr
                      ? "قارن المزايا واختر الباقة الأنسب لمتجرك"
                      : "Compare every feature and pick the ideal plan for your store")}
                </p>
                <div
                  aria-hidden
                  className="mx-auto mt-3.5 h-1 w-32 rounded-full"
                  style={{ backgroundColor: pStyle.accentColor }}
                />
              </div>

              {/* End Brand Mark */}
              <div className="hidden items-center justify-end lg:flex">
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5">
                  <SouqLogo locale={locale} size={34} />
                </div>
              </div>
            </div>

            {/* High-Contrast Controls Row (100% readable dark text on light track, white on solid active) */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <div className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-[#E2E8F0] bg-[#F1F5F9] p-1.5">
                {periodTabs.map((tab) => {
                  const active = months === tab.months;
                  return (
                    <button
                      key={tab.months}
                      type="button"
                      onClick={() => setMonths(tab.months)}
                      className="whitespace-nowrap rounded-xl px-4 py-2 text-xs font-extrabold transition"
                      style={
                        active
                          ? { backgroundColor: pStyle.headerBg, color: pStyle.headerText }
                          : { color: "#0B1F35" }
                      }
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="inline-flex items-center gap-1 rounded-2xl border border-[#E2E8F0] bg-[#F1F5F9] p-1.5">
                <button
                  type="button"
                  onClick={() => setViewMode("matrix")}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-extrabold transition"
                  style={
                    viewMode === "matrix"
                      ? { backgroundColor: pStyle.headerBg, color: pStyle.headerText }
                      : { color: "#0B1F35" }
                  }
                >
                  <Table2 size={14} />
                  <span>{isAr ? "جدول المقارنة الكامل" : "Full Comparison"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("cards")}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-extrabold transition"
                  style={
                    viewMode === "cards"
                      ? { backgroundColor: pStyle.headerBg, color: pStyle.headerText }
                      : { color: "#0B1F35" }
                  }
                >
                  <LayoutGrid size={14} />
                  <span>{isAr ? "ملخص البطاقات" : "Plan Cards"}</span>
                </button>
              </div>
            </div>

            {/* SuperAdmin-ONLY Live Runtime Control Bar (strictly hidden for regular visitors) */}
            {adminMode ? (
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-xs">
                <span className="inline-flex items-center gap-1.5 font-black text-[#0B1F35]">
                  <SlidersHorizontal size={14} />
                  {isAr ? "تحكم السوبر أدمن المباشر:" : "SuperAdmin Live Control:"}
                </span>
                <button
                  type="button"
                  onClick={() => setInlineEdit((v) => !v)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 font-extrabold transition"
                  style={
                    inlineEdit
                      ? { backgroundColor: "#15803D", color: "#FFFFFF" }
                      : { backgroundColor: "#112E4D", color: "#FFFFFF" }
                  }
                >
                  <PencilLine size={14} />
                  <span>
                    {inlineEdit
                      ? isAr
                        ? "إنهاء التعديل المباشر (محفوظ تلقائياً)"
                        : "Finish Inline Editing (Auto-Saved)"
                      : isAr
                        ? "تعديل النصوص والأسعار والألوان مباشرة"
                        : "Live Edit Prices, Colors & Rows"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => openSectionEditor("pricing")}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 font-bold text-[#0B1F35] transition hover:bg-[#F1F5F9]"
                >
                  <span>{isAr ? "فتح في لوحة التخصيص" : "Open in Customizer"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetPricingPlans();
                    notify(
                      isAr
                        ? "تمت استعادة جدول الباقات والألوان الافتراضية"
                        : "Default pricing table & colors restored",
                      "info",
                    );
                  }}
                  className="inline-flex items-center gap-1 whitespace-nowrap rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 font-bold text-[#334E68] transition hover:bg-[#F1F5F9]"
                >
                  <RotateCcw size={13} />
                  <span>{isAr ? "استعادة الافتراضي" : "Reset Defaults"}</span>
                </button>
              </div>
            ) : null}
          </div>

          {/* SuperAdmin Inline Color, Design, Plan & Category Editor Panel */}
          {isEditing ? (
            <div className="mb-6 space-y-4 rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-4 shadow-sm">
              {/* Row 1: Unified Color & Design Presets + Pickers */}
              <div className="space-y-3 border-b border-[#E2E8F0] pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#0B1F35]">
                    <Palette size={15} />
                    {isAr
                      ? "تخصيص ألوان وتصميم الباقات الموحد (3 باقات بنفس التصميم):"
                      : "Unified Pricing Design & Colors (All 3 Plans Matching):"}
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {PRICING_STYLE_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          updatePricingStyle(preset.style);
                          notify(
                            isAr ? `تم تطبيق ثيم: ${preset.nameAr}` : `Applied: ${preset.nameEn}`,
                            "success",
                          );
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 text-[11px] font-bold text-[#0B1F35] transition hover:border-[#112E4D]"
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-black/15"
                          style={{ backgroundColor: preset.style.headerBg }}
                        />
                        <span>{isAr ? preset.nameAr : preset.nameEn}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
                  {(
                    [
                      { key: "headerBg", ar: "خلفية الرأس", en: "Header BG" },
                      { key: "headerText", ar: "نص الرأس", en: "Header Text" },
                      { key: "accentColor", ar: "لون التمييز", en: "Accent Gold" },
                      { key: "priceBg", ar: "خلفية السعر", en: "Price Box" },
                      { key: "priceText", ar: "لون السعر", en: "Price Text" },
                      { key: "textColor", ar: "لون النص", en: "Table Text" },
                      { key: "buttonBg", ar: "لون الأزرار", en: "Button BG" },
                    ] as const
                  ).map((item) => (
                    <label
                      key={item.key}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-white px-2.5 py-2 text-[11px] font-bold text-[#0B1F35]"
                    >
                      <span className="truncate">{isAr ? item.ar : item.en}</span>
                      <input
                        type="color"
                        value={pStyle[item.key]}
                        onChange={(e) => updatePricingStyle({ [item.key]: e.target.value })}
                        className="h-6 w-7 cursor-pointer rounded border-0 bg-transparent p-0"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* Row 2: Quick Add Plan & Quick Add Category */}
              <div className="grid gap-3 lg:grid-cols-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-black text-[#0B1F35]">
                    {isAr ? "+ إضافة باقة جديدة:" : "+ Add New Plan:"}
                  </span>
                  <input
                    type="text"
                    value={newPlanName}
                    onChange={(e) => setNewPlanName(e.target.value)}
                    placeholder={isAr ? "اسم الباقة (مثلاً: المؤسسات)" : "Plan name (e.g. Enterprise)"}
                    className="min-w-[150px] flex-1 rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#0B1F35] outline-none"
                  />
                  <input
                    type="number"
                    min={0}
                    value={newPlanPrice}
                    onChange={(e) => setNewPlanPrice(e.target.value)}
                    className="w-24 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-2 text-center font-mono text-xs font-bold text-[#0B1F35] outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleQuickAddPlan}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#112E4D] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-[#194068]"
                  >
                    <Plus size={14} />
                    <span>{isAr ? "إضافة باقة" : "Add Plan"}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-black text-[#0B1F35]">
                    {isAr ? "+ إضافة قسم مزايا:" : "+ Add Category:"}
                  </span>
                  <input
                    type="text"
                    value={newCatTitle}
                    onChange={(e) => setNewCatTitle(e.target.value)}
                    placeholder={isAr ? "اسم القسم الجديد" : "New category title"}
                    className="min-w-[150px] flex-1 rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#0B1F35] outline-none"
                  />
                  <select
                    value={newCatIcon}
                    onChange={(e) => setNewCatIcon(e.target.value as PricingCategoryIcon)}
                    className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-2 text-xs font-bold text-[#0B1F35] outline-none"
                  >
                    {CATEGORY_ICON_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {isAr ? opt.ar : opt.en}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleQuickAddCategory}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#15803D] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-[#166534]"
                  >
                    <Plus size={14} />
                    <span>{isAr ? "إضافة قسم" : "Add Group"}</span>
                  </button>
                </div>
              </div>
            </div>
          ) : null}

          {/* ================= VIEW MODE 1: UNIFIED EQUAL-HEIGHT COMPARISON MATRIX ================= */}
          {viewMode === "matrix" ? (
            <>
              {/* Desktop Full Comparison Table (100% equal-height aligned header cards & unified design) */}
              <div className="hidden overflow-x-auto rounded-3xl border border-[#E2E8F0] bg-white p-4 shadow-[0_20px_54px_-24px_rgba(11,31,53,0.16)] lg:block">
                <table className="w-full min-w-[920px] table-fixed border-separate border-spacing-x-2 border-spacing-y-0">
                  <thead>
                    <tr>
                      {/* Feature Column Header — EXACT same 188px height & unified styling as the 3 plan headers! */}
                      <th colSpan={2} className="w-[34%] pb-3 align-stretch">
                        <div
                          className="flex h-[188px] flex-col items-center justify-center px-5 text-center shadow-sm"
                          style={{
                            backgroundColor: pStyle.headerBg,
                            color: pStyle.headerText,
                            borderRadius: cardRadius,
                          }}
                        >
                          <div
                            className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl"
                            style={{ backgroundColor: `${pStyle.accentColor}2A`, color: pStyle.accentColor }}
                          >
                            <Table2 size={20} />
                          </div>
                          <span className="font-display text-2xl font-black tracking-tight">
                            {isAr ? "الميزة" : "Features"}
                          </span>
                          <span className="mt-1.5 text-xs font-semibold opacity-80">
                            {isAr ? "مقارنة شاملة لجميع الباقات" : "Full feature comparison"}
                          </span>
                        </div>
                      </th>

                      {/* All 3 Plan Headers — IDENTICAL height (188px), IDENTICAL unified design & customizable colors */}
                      {plans.map((plan) => {
                        const total = periodTotal(plan.monthly, months);
                        const effective = Math.round(total / months);
                        const planName = isAr ? plan.nameAr : plan.nameEn;
                        const planDesc = isAr ? plan.descAr : plan.descEn;
                        const planBadge = isAr ? plan.badgeAr : plan.badgeEn;

                        return (
                          <th key={plan.id} className="pb-3 align-stretch">
                            <div
                              className="relative flex h-[188px] flex-col justify-between px-4 py-4 text-center shadow-sm transition"
                              style={{
                                backgroundColor: pStyle.headerBg,
                                color: pStyle.headerText,
                                borderRadius: cardRadius,
                                boxShadow: plan.featured
                                  ? `inset 0 0 0 2px ${pStyle.accentColor}, 0 12px 26px -12px rgba(11,31,53,0.28)`
                                  : undefined,
                              }}
                            >
                              {isEditing && plans.length > 1 ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    removePricingPlan(plan.id);
                                    notify(
                                      isAr ? "تم حذف الباقة" : "Pricing plan removed",
                                      "info",
                                    );
                                  }}
                                  aria-label={isAr ? "حذف الباقة" : "Remove plan"}
                                  className="absolute end-2.5 top-2.5 rounded-lg bg-black/25 p-1.5 text-white transition hover:bg-[#DC2626]"
                                >
                                  <Trash2 size={13} />
                                </button>
                              ) : null}

                              {/* Reserved equal-height badge slot so titles align horizontally across all 3 columns */}
                              <div className="flex h-6 items-center justify-center">
                                {isEditing ? (
                                  <input
                                    type="text"
                                    value={planBadge ?? ""}
                                    onChange={(e) =>
                                      updatePricingPlan(
                                        plan.id,
                                        isAr
                                          ? { badgeAr: e.target.value }
                                          : { badgeEn: e.target.value },
                                      )
                                    }
                                    placeholder={isAr ? "شارة اختيارية" : "Optional tag"}
                                    className="w-32 rounded-full bg-white/15 px-2.5 py-0.5 text-center text-[10.5px] font-bold text-white outline-none placeholder:text-white/60"
                                  />
                                ) : planBadge ? (
                                  <span
                                    className="inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-[11px] font-black"
                                    style={{
                                      backgroundColor: pStyle.accentColor,
                                      color: "#0B1F35",
                                    }}
                                  >
                                    {planBadge}
                                  </span>
                                ) : (
                                  <span className="text-[11px] font-bold opacity-65">
                                    {isAr ? "باقة سوق بوينت" : "Souq Point Plan"}
                                  </span>
                                )}
                              </div>

                              {/* Title + Subtitle */}
                              <div>
                                <div className="flex items-center justify-center gap-2">
                                  <span style={{ color: pStyle.accentColor }}>
                                    <PlanIcon icon={plan.icon} size={20} />
                                  </span>
                                  {isEditing ? (
                                    <input
                                      type="text"
                                      value={planName}
                                      onChange={(e) =>
                                        updatePricingPlan(
                                          plan.id,
                                          isAr
                                            ? { nameAr: e.target.value }
                                            : { nameEn: e.target.value },
                                        )
                                      }
                                      className="w-28 rounded-lg bg-white/15 px-2 py-0.5 text-center font-display text-lg font-black text-white outline-none"
                                    />
                                  ) : (
                                    <span className="font-display text-2xl font-black">
                                      {planName}
                                    </span>
                                  )}
                                </div>

                                {isEditing ? (
                                  <input
                                    type="text"
                                    value={planDesc}
                                    onChange={(e) =>
                                      updatePricingPlan(
                                        plan.id,
                                        isAr
                                          ? { descAr: e.target.value }
                                          : { descEn: e.target.value },
                                      )
                                    }
                                    className="mt-1 w-full rounded-md bg-white/15 px-2 py-0.5 text-center text-[11px] font-semibold text-white outline-none"
                                  />
                                ) : (
                                  <p className="mt-1 truncate text-xs font-semibold opacity-90">
                                    {planDesc}
                                  </p>
                                )}
                              </div>

                              {/* Equal-Height Price Plate */}
                              <div
                                className="flex flex-col items-center justify-center rounded-xl px-3 py-2"
                                style={{
                                  backgroundColor: pStyle.priceBg,
                                  color: pStyle.priceText,
                                }}
                              >
                                {isEditing ? (
                                  <div className="flex items-center justify-center gap-1.5">
                                    <input
                                      type="number"
                                      min={0}
                                      value={plan.monthly}
                                      onChange={(e) =>
                                        updatePricingPlan(plan.id, {
                                          monthly: Math.max(0, Number(e.target.value) || 0),
                                        })
                                      }
                                      className="w-20 rounded-md border border-[#CBD5E1] bg-white px-2 py-0.5 text-center font-display text-xl font-black text-[#0B1F35] outline-none"
                                    />
                                    <span className="text-xs font-extrabold">
                                      {currency} {periodLabel}
                                    </span>
                                  </div>
                                ) : (
                                  <div className="flex items-baseline justify-center gap-1.5">
                                    <span className="font-display text-2xl font-black tabular-nums">
                                      {effective}
                                    </span>
                                    <span className="text-xs font-extrabold">
                                      {currency} {periodLabel}
                                    </span>
                                  </div>
                                )}
                                {months > 1 ? (
                                  <span className="mt-0.5 text-[10.5px] font-bold opacity-80 tabular-nums">
                                    {total} {currency} ({months} {isAr ? "أشهر" : "mo"})
                                  </span>
                                ) : null}
                              </div>
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>

                  <tbody>
                    {matrix.map((cat) => (
                      <CategoryRowsBlock
                        key={cat.id}
                        cat={cat}
                        plans={plans}
                        isAr={isAr}
                        isEditing={isEditing}
                        styleCfg={pStyle}
                        addingRowCatId={addingRowCatId}
                        newRowLabel={newRowLabel}
                        onStartAddRow={(id) => {
                          setAddingRowCatId(id);
                          setNewRowLabel("");
                        }}
                        onChangeNewRowLabel={setNewRowLabel}
                        onConfirmAddRow={handleQuickAddRow}
                        onCancelAddRow={() => setAddingRowCatId(null)}
                        onUpdateCategory={updatePricingCategory}
                        onRemoveCategory={(id) => {
                          removePricingCategory(id);
                          notify(isAr ? "تم حذف القسم" : "Category removed", "info");
                        }}
                        canRemoveCategory={matrix.length > 1}
                        onUpdateRow={updatePricingRow}
                        onRemoveRow={(catId, rowId) => {
                          removePricingRow(catId, rowId);
                          notify(isAr ? "تم حذف الميزة" : "Feature row removed", "info");
                        }}
                        onUpdateCell={updatePricingCell}
                      />
                    ))}

                    {/* Footer CTA Row — All 3 Buttons Equal & Unified */}
                    <tr>
                      <td colSpan={2} className="pt-5">
                        <p className="px-3 text-xs font-extrabold text-[#263F59]">
                          {isAr
                            ? "عمولة 0% على جميع المبيعات · إلغاء أو ترقية في أي وقت"
                            : "0% sales commission · Upgrade or switch plans anytime"}
                        </p>
                      </td>
                      {plans.map((plan) => (
                        <td key={`${plan.id}-cta`} className="pt-5 text-center">
                          <a
                            href={installHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-extrabold shadow-sm transition hover:-translate-y-0.5 hover:opacity-95"
                            style={{
                              backgroundColor: pStyle.buttonBg,
                              color: pStyle.buttonText,
                            }}
                          >
                            <Rocket size={15} />
                            <span>
                              {isAr ? `اشترك في ${plan.nameAr}` : `Start ${plan.nameEn}`}
                            </span>
                          </a>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Mobile & Tablet Clean Unified View (< lg) */}
              <div className="space-y-4 lg:hidden">
                <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
                  {plans.map((plan, idx) => {
                    const active = idx === safeMobilePlanIdx;
                    const effective = Math.round(periodTotal(plan.monthly, months) / months);
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setMobilePlanIdx(idx)}
                        className="rounded-xl px-2 py-2.5 text-center transition"
                        style={
                          active
                            ? { backgroundColor: pStyle.headerBg, color: pStyle.headerText }
                            : { backgroundColor: "#FFFFFF", color: "#0B1F35" }
                        }
                      >
                        <div className="text-xs font-black">
                          {isAr ? plan.nameAr : plan.nameEn}
                        </div>
                        <div className="mt-0.5 font-display text-sm font-black tabular-nums">
                          {effective} {currency}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {activeMobilePlan ? (
                  <div
                    className="overflow-hidden border border-[#E2E8F0] bg-white shadow-md"
                    style={{ borderRadius: cardRadius }}
                  >
                    <div
                      className="px-5 py-5 text-center"
                      style={{
                        backgroundColor: pStyle.headerBg,
                        color: pStyle.headerText,
                      }}
                    >
                      {(isAr ? activeMobilePlan.badgeAr : activeMobilePlan.badgeEn) ? (
                        <span
                          className="mb-2 inline-flex rounded-full px-3 py-0.5 text-[11px] font-black"
                          style={{ backgroundColor: pStyle.accentColor, color: "#0B1F35" }}
                        >
                          {isAr ? activeMobilePlan.badgeAr : activeMobilePlan.badgeEn}
                        </span>
                      ) : null}
                      <div className="flex items-center justify-center gap-2">
                        <span style={{ color: pStyle.accentColor }}>
                          <PlanIcon icon={activeMobilePlan.icon} size={22} />
                        </span>
                        <h3 className="font-display text-2xl font-black">
                          {isAr ? activeMobilePlan.nameAr : activeMobilePlan.nameEn}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs font-semibold opacity-90">
                        {isAr ? activeMobilePlan.descAr : activeMobilePlan.descEn}
                      </p>
                      <div
                        className="mx-auto mt-3 inline-flex items-baseline gap-1.5 rounded-xl px-5 py-2"
                        style={{ backgroundColor: pStyle.priceBg, color: pStyle.priceText }}
                      >
                        <span className="font-display text-3xl font-black tabular-nums">
                          {Math.round(periodTotal(activeMobilePlan.monthly, months) / months)}
                        </span>
                        <span className="text-xs font-extrabold">
                          {currency} {periodLabel}
                        </span>
                      </div>
                    </div>

                    <div className="divide-y divide-[#E2E8F0] p-4">
                      {matrix.map((cat) => (
                        <div key={cat.id} className="py-3.5 first:pt-1 last:pb-1">
                          <div
                            className="mb-2.5 flex items-center gap-2 rounded-xl px-3 py-2"
                            style={{
                              backgroundColor: pStyle.categoryBg,
                              color: pStyle.textColor,
                            }}
                          >
                            <CategoryIcon icon={cat.icon} size={18} />
                            <span className="text-xs font-black">
                              {isAr ? cat.titleAr : cat.titleEn}
                            </span>
                          </div>
                          <div className="divide-y divide-[#F1F5F9]">
                            {cat.rows.map((row) => (
                              <div
                                key={row.id}
                                className="flex items-center justify-between gap-3 py-2.5"
                              >
                                <span
                                  className="text-xs font-bold"
                                  style={{ color: pStyle.textColor }}
                                >
                                  {isAr ? row.labelAr : row.labelEn}
                                </span>
                                <div className="shrink-0">
                                  <CellDisplay
                                    cell={row.values[activeMobilePlan.id]}
                                    isAr={isAr}
                                    styleCfg={pStyle}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 pt-1">
                      <a
                        href={installHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-extrabold shadow-sm"
                        style={{
                          backgroundColor: pStyle.buttonBg,
                          color: pStyle.buttonText,
                        }}
                      >
                        <Rocket size={16} />
                        <span>
                          {isAr
                            ? `ابدأ الآن — ${activeMobilePlan.nameAr}`
                            : `Start Now — ${activeMobilePlan.nameEn}`}
                        </span>
                      </a>
                    </div>
                  </div>
                ) : null}
              </div>
            </>
          ) : (
            /* ================= VIEW MODE 2: 3 EQUAL UNIFIED SUMMARY CARDS ================= */
            <div className="grid items-stretch gap-6 lg:grid-cols-3">
              {plans.map((plan) => {
                const total = periodTotal(plan.monthly, months);
                const effective = Math.round(total / months);
                const feats = isAr ? plan.featuresAr : plan.featuresEn;
                const badge = isAr ? plan.badgeAr : plan.badgeEn;

                return (
                  <div
                    key={plan.id}
                    className="flex flex-col overflow-hidden border border-[#E2E8F0] bg-white shadow-[0_16px_40px_-20px_rgba(11,31,53,0.14)]"
                    style={{
                      borderRadius: cardRadius,
                      boxShadow: plan.featured
                        ? `0 0 0 2px ${pStyle.accentColor}, 0 18px 44px -18px rgba(11,31,53,0.2)`
                        : undefined,
                    }}
                  >
                    <div
                      className="flex h-[188px] flex-col justify-between px-6 py-5 text-center"
                      style={{
                        backgroundColor: pStyle.headerBg,
                        color: pStyle.headerText,
                      }}
                    >
                      <div className="flex h-6 items-center justify-center">
                        {badge ? (
                          <span
                            className="inline-flex rounded-full px-3 py-0.5 text-[11px] font-black"
                            style={{ backgroundColor: pStyle.accentColor, color: "#0B1F35" }}
                          >
                            {badge}
                          </span>
                        ) : (
                          <span className="text-[11px] font-bold opacity-65">
                            {isAr ? "باقة سوق بوينت" : "Souq Point Plan"}
                          </span>
                        )}
                      </div>

                      <div>
                        <div className="flex items-center justify-center gap-2">
                          <span style={{ color: pStyle.accentColor }}>
                            <PlanIcon icon={plan.icon} size={20} />
                          </span>
                          <h3 className="font-display text-2xl font-black">
                            {isAr ? plan.nameAr : plan.nameEn}
                          </h3>
                        </div>
                        <p className="mt-1 text-xs font-semibold opacity-90">
                          {isAr ? plan.descAr : plan.descEn}
                        </p>
                      </div>

                      <div
                        className="mx-auto inline-flex items-baseline gap-1.5 rounded-xl px-5 py-2"
                        style={{ backgroundColor: pStyle.priceBg, color: pStyle.priceText }}
                      >
                        <span className="font-display text-2xl font-black tabular-nums">
                          {effective}
                        </span>
                        <span className="text-xs font-extrabold">
                          {currency} {periodLabel}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <ul className="space-y-3">
                        {feats.map((item, idx) => (
                          <li
                            key={`${plan.id}-cf-${idx}`}
                            className="flex items-start gap-2.5 text-sm font-bold"
                            style={{ color: pStyle.textColor }}
                          >
                            <Check
                              size={16}
                              className="mt-0.5 shrink-0"
                              style={{ color: pStyle.checkColor }}
                              strokeWidth={2.8}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <a
                        href={installHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-extrabold shadow-sm transition hover:-translate-y-0.5 hover:opacity-95"
                        style={{
                          backgroundColor: pStyle.buttonBg,
                          color: pStyle.buttonText,
                        }}
                      >
                        <Rocket size={16} />
                        <span>{isAr ? "ابدأ الآن مع سوق بوينت" : "Start Now with Souq Point"}</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ================= 4 VALUE HIGHLIGHTS STRIP ================= */}
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {sideHighlights.map((item) => (
              <div
                key={item}
                className="flex items-center justify-center gap-2.5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3.5"
              >
                <CheckCircle2
                  size={18}
                  className="shrink-0"
                  fill={pStyle.checkColor}
                  stroke="#FFFFFF"
                  strokeWidth={2.2}
                />
                <span className="text-xs font-extrabold text-[#0B1F35] sm:text-sm">{item}</span>
              </div>
            ))}
          </div>

          {/* ================= BOTTOM TRUST & CTA BANNER ================= */}
          <div className="mt-5 flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#E2E8F0] bg-white p-4 shadow-[0_14px_34px_-22px_rgba(11,31,53,0.14)] lg:flex-row lg:px-6">
            <div className="grid w-full flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
              {bottomTrust.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#F8FAFC] px-3 py-2.5 text-center"
                  >
                    <Icon size={17} className="shrink-0" style={{ color: pStyle.headerBg }} />
                    <span className="text-xs font-extrabold text-[#0B1F35]">{item.label}</span>
                  </div>
                );
              })}
            </div>

            <a
              href={installHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full shrink-0 items-center justify-center gap-3 rounded-2xl px-6 py-3.5 text-sm font-black shadow-md transition hover:-translate-y-0.5 lg:w-auto"
              style={{
                backgroundColor: pStyle.buttonBg,
                color: pStyle.buttonText,
              }}
            >
              <span>{isAr ? "ابدأ الآن مع سوق بوينت" : "Start Now with Souq Point"}</span>
              <span
                className="flex h-7 w-7 items-center justify-center rounded-full text-[#0B1F35]"
                style={{ backgroundColor: pStyle.accentColor }}
              >
                {isAr ? <ArrowLeft size={15} /> : <ArrowRight size={15} />}
              </span>
            </a>
          </div>
        </div>
      </section>
    </CustomizableSection>
  );
}

/* ============================================================================
   Category Rows Block — Unified, aligned, high-contrast rows
   ============================================================================ */
function CategoryRowsBlock({
  cat,
  plans,
  isAr,
  isEditing,
  styleCfg,
  addingRowCatId,
  newRowLabel,
  onStartAddRow,
  onChangeNewRowLabel,
  onConfirmAddRow,
  onCancelAddRow,
  onUpdateCategory,
  onRemoveCategory,
  canRemoveCategory,
  onUpdateRow,
  onRemoveRow,
  onUpdateCell,
}: {
  cat: ReturnType<typeof useStoreCustomizer>["config"]["pricingMatrix"][number];
  plans: EditablePricingPlan[];
  isAr: boolean;
  isEditing: boolean;
  styleCfg: PricingStyleConfig;
  addingRowCatId: string | null;
  newRowLabel: string;
  onStartAddRow: (catId: string) => void;
  onChangeNewRowLabel: (v: string) => void;
  onConfirmAddRow: (catId: string) => void;
  onCancelAddRow: () => void;
  onUpdateCategory: ReturnType<typeof useStoreCustomizer>["updatePricingCategory"];
  onRemoveCategory: (catId: string) => void;
  canRemoveCategory: boolean;
  onUpdateRow: ReturnType<typeof useStoreCustomizer>["updatePricingRow"];
  onRemoveRow: (catId: string, rowId: string) => void;
  onUpdateCell: ReturnType<typeof useStoreCustomizer>["updatePricingCell"];
}) {
  const rowCount = cat.rows.length + (isEditing ? 1 : 0);

  return (
    <>
      <tr aria-hidden>
        <td colSpan={plans.length + 2} className="h-3" />
      </tr>

      {cat.rows.map((row, rowIdx) => {
        const isFirst = rowIdx === 0;
        const isLast = rowIdx === cat.rows.length - 1 && !isEditing;
        const isEven = rowIdx % 2 === 1;
        const rowBg = isEven ? styleCfg.cellAltBg : styleCfg.cellBg;

        return (
          <tr key={row.id}>
            {/* Grouped Category Spine Cell */}
            {isFirst ? (
              <td
                rowSpan={rowCount}
                className="w-[15%] rounded-2xl border border-[#E2E8F0] px-3 py-3 text-center align-middle"
                style={{ backgroundColor: styleCfg.categoryBg }}
              >
                <div
                  className="flex flex-col items-center justify-center gap-2"
                  style={{ color: styleCfg.textColor }}
                >
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-xs"
                    style={{ color: styleCfg.headerBg }}
                  >
                    <CategoryIcon icon={cat.icon} size={20} />
                  </div>
                  {isEditing ? (
                    <div className="w-full space-y-1.5">
                      <input
                        type="text"
                        value={isAr ? cat.titleAr : cat.titleEn}
                        onChange={(e) =>
                          onUpdateCategory(
                            cat.id,
                            isAr ? { titleAr: e.target.value } : { titleEn: e.target.value },
                          )
                        }
                        className="w-full rounded-md border border-[#CBD5E1] bg-white px-2 py-1 text-center text-[11px] font-black text-[#0B1F35] outline-none"
                      />
                      <select
                        value={cat.icon}
                        onChange={(e) =>
                          onUpdateCategory(cat.id, {
                            icon: e.target.value as PricingCategoryIcon,
                          })
                        }
                        className="w-full rounded-md border border-[#CBD5E1] bg-white px-1.5 py-1 text-[10px] font-bold text-[#0B1F35] outline-none"
                      >
                        {CATEGORY_ICON_OPTIONS.map((o) => (
                          <option key={o.value} value={o.value}>
                            {isAr ? o.ar : o.en}
                          </option>
                        ))}
                      </select>
                      {canRemoveCategory ? (
                        <button
                          type="button"
                          onClick={() => onRemoveCategory(cat.id)}
                          className="inline-flex items-center gap-1 rounded-md bg-[#FEE2E2] px-2 py-0.5 text-[10px] font-bold text-[#B91C1C] hover:bg-[#FECACA]"
                        >
                          <Trash2 size={11} />
                          <span>{isAr ? "حذف القسم" : "Remove"}</span>
                        </button>
                      ) : null}
                    </div>
                  ) : (
                    <span className="text-xs font-black leading-snug">
                      {isAr ? cat.titleAr : cat.titleEn}
                    </span>
                  )}
                </div>
              </td>
            ) : null}

            {/* Feature Name Cell */}
            <td
              className={`w-[19%] border-b border-[#E2E8F0] px-3.5 py-3 text-start align-middle ${
                isFirst ? "rounded-t-xl border-t" : ""
              } ${isLast ? "rounded-b-xl" : ""}`}
              style={{ backgroundColor: rowBg }}
            >
              {isEditing ? (
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={isAr ? row.labelAr : row.labelEn}
                    onChange={(e) =>
                      onUpdateRow(
                        cat.id,
                        row.id,
                        isAr ? { labelAr: e.target.value } : { labelEn: e.target.value },
                      )
                    }
                    className="w-full rounded-md border border-[#CBD5E1] bg-white px-2 py-1 text-xs font-bold text-[#0B1F35] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => onRemoveRow(cat.id, row.id)}
                    aria-label={isAr ? "حذف الميزة" : "Delete row"}
                    className="shrink-0 rounded-md p-1 text-[#DC2626] hover:bg-[#FEE2E2]"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ) : (
                <span
                  className="text-xs font-extrabold sm:text-[13px]"
                  style={{ color: styleCfg.textColor }}
                >
                  {isAr ? row.labelAr : row.labelEn}
                </span>
              )}
            </td>

            {/* Unified Plan Value Cells */}
            {plans.map((plan) => {
              const cellVal = row.values[plan.id];
              return (
                <td
                  key={`${row.id}-${plan.id}`}
                  className={`border-b border-[#E2E8F0] px-3 py-3 text-center align-middle ${
                    isFirst ? "rounded-t-xl border-t" : ""
                  } ${isLast ? "rounded-b-xl" : ""}`}
                  style={{
                    backgroundColor: rowBg,
                  }}
                >
                  {isEditing ? (
                    <div className="flex flex-col items-center gap-1">
                      <input
                        type="text"
                        value={cellVal ? (isAr ? cellVal.ar : cellVal.en) : ""}
                        onChange={(e) =>
                          onUpdateCell(
                            cat.id,
                            row.id,
                            plan.id,
                            isAr ? { ar: e.target.value } : { en: e.target.value },
                          )
                        }
                        className="w-full rounded-md border border-[#CBD5E1] bg-white px-2 py-1 text-center text-[11.5px] font-bold text-[#0B1F35] outline-none"
                      />
                      <select
                        value={cellVal?.status ?? "text"}
                        onChange={(e) =>
                          onUpdateCell(cat.id, row.id, plan.id, {
                            status: e.target.value as PricingCellStatus,
                          })
                        }
                        className="w-full rounded-md border border-[#CBD5E1] bg-white px-1.5 py-0.5 text-[10px] font-bold text-[#263F59] outline-none"
                      >
                        {CELL_STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {isAr ? opt.ar : opt.en}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <CellDisplay cell={cellVal} isAr={isAr} styleCfg={styleCfg} />
                  )}
                </td>
              );
            })}
          </tr>
        );
      })}

      {/* Inline "+ Add Row" bar inside each category when SuperAdmin is editing */}
      {isEditing ? (
        <tr>
          <td
            colSpan={plans.length + 1}
            className="rounded-b-xl border border-t-0 border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2"
          >
            {addingRowCatId === cat.id ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newRowLabel}
                  onChange={(e) => onChangeNewRowLabel(e.target.value)}
                  placeholder={isAr ? "اكتب اسم الميزة الجديدة..." : "Enter new feature name..."}
                  className="flex-1 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-bold text-[#0B1F35] outline-none"
                />
                <button
                  type="button"
                  onClick={() => onConfirmAddRow(cat.id)}
                  className="rounded-lg bg-[#15803D] px-3 py-1.5 text-xs font-extrabold text-white"
                >
                  {isAr ? "حفظ" : "Save"}
                </button>
                <button
                  type="button"
                  onClick={onCancelAddRow}
                  className="rounded-lg bg-[#E2E8F0] px-3 py-1.5 text-xs font-bold text-[#0B1F35]"
                >
                  {isAr ? "إلغاء" : "Cancel"}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onStartAddRow(cat.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-[11px] font-extrabold text-[#112E4D] transition hover:bg-[#112E4D] hover:text-white"
              >
                <Plus size={13} />
                <span>
                  {isAr
                    ? `إضافة ميزة جديدة إلى (${cat.titleAr})`
                    : `Add feature to (${cat.titleEn})`}
                </span>
              </button>
            )}
          </td>
        </tr>
      ) : null}
    </>
  );
}
