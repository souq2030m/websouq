"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowUp,
  Check,
  ClipboardPaste,
  Copy,
  Download,
  Eye,
  EyeOff,
  Film,
  History,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  LogOut,
  MessageCircle,
  Monitor,
  Navigation,
  Palette,
  Phone,
  Play,
  Plus,
  Redo2,
  RotateCcw,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Tablet,
  ChevronDown,
  Trash2,
  Type,
  Undo2,
  Upload,
  Wand2,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import type { Locale } from "@/i18n/config";
import { springSmooth } from "@/lib/motion";
import {
  EMPTY_INNER_EL_STYLE,
  getInnerElsForSection,
  normalizeInnerElStyle,
  type InnerElStyle,
} from "@/lib/innerElementStyles";
import {
  COLOR_PRESETS,
  CURATED_IMAGES,
  DEFAULT_HERO_SLIDES,
  DEFAULT_HERO_SLIDES_MOBILE,
  DEFAULT_HERO_SLIDE_TEXTS,
  DEFAULT_INNER_PAGES,
  DEFAULT_MANAGED_PAGES,
  GRADIENT_PRESETS,
  HERO_SLIDE_PLACEHOLDERS,
  INNER_PAGE_META,
  MANAGED_PAGE_META,
  PRICING_STYLE_PRESETS,
  SECTION_GALLERY_SLOTS,
  SECTION_META,
  TOP_GOOGLE_FONTS_AR,
  TOP_GOOGLE_FONTS_EN,
  useStoreCustomizer,
  type BgImagePosition,
  type BgImageRepeat,
  type BgImageSize,
  type ButtonShape,
  type ContentAlign,
  type CustomizerTab,
  type EditableInnerPageId,
  type HeroShapeStyle,
  type HeroSlidesConfig,
  type LayoutVariant,
  type ManagedPageId,
  type MotionStyle,
  type PageLayoutVariant,
  type PreviewDevice,
  type SectionId,
  type SectionSpacing,
  type ShadowStrength,
} from "@/lib/storeCustomizer";

type CustomizerPageOption = {
  id: string;
  kind: "home" | "inner" | "contact" | "managed";
  innerId?: EditableInnerPageId;
  managedId?: ManagedPageId;
  slug: string;
  labelAr: string;
  labelEn: string;
};

const CUSTOMIZER_PAGES: CustomizerPageOption[] = [
  { id: "home", kind: "home", slug: "", labelAr: "الرئيسية (Home)", labelEn: "Home (/)" },
  { id: "inner:about", kind: "inner", innerId: "about", slug: "/about", labelAr: "من نحن (About)", labelEn: "About Us (/about)" },
  { id: "inner:services", kind: "inner", innerId: "services", slug: "/services", labelAr: "الخدمات (Services)", labelEn: "Services (/services)" },
  { id: "inner:themes", kind: "inner", innerId: "themes", slug: "/themes", labelAr: "القوالب والثيمات (Themes)", labelEn: "Themes (/themes)" },
  { id: "inner:pricing", kind: "inner", innerId: "pricing", slug: "/pricing", labelAr: "الباقات والأسعار (Pricing)", labelEn: "Pricing (/pricing)" },
  { id: "inner:projects", kind: "inner", innerId: "projects", slug: "/projects", labelAr: "المتاجر الحية (Projects)", labelEn: "Projects (/projects)" },
  { id: "contact", kind: "contact", slug: "/contact", labelAr: "تواصل معنا (Contact)", labelEn: "Contact Us (/contact)" },
  { id: "managed:blogPage", kind: "managed", managedId: "blogPage", slug: "/blog", labelAr: "المدونة (Blog)", labelEn: "Blog (/blog)" },
  { id: "managed:installGuide", kind: "managed", managedId: "installGuide", slug: "/install-guide", labelAr: "دليل التثبيت (Install Guide)", labelEn: "Install Guide (/install-guide)" },
  { id: "managed:faqPage", kind: "managed", managedId: "faqPage", slug: "/faq", labelAr: "الأسئلة الشائعة (FAQ)", labelEn: "FAQ (/faq)" },
  { id: "managed:paymentTerms", kind: "managed", managedId: "paymentTerms", slug: "/payment-terms", labelAr: "شروط الدفع (Payment)", labelEn: "Payment Terms (/payment-terms)" },
  { id: "managed:shippingTerms", kind: "managed", managedId: "shippingTerms", slug: "/shipping-terms", labelAr: "شروط الشحن (Shipping)", labelEn: "Shipping Terms (/shipping-terms)" },
  { id: "managed:privacyPolicy", kind: "managed", managedId: "privacyPolicy", slug: "/privacy-policy", labelAr: "سياسة الخصوصية (Privacy)", labelEn: "Privacy Policy (/privacy-policy)" },
  { id: "managed:returnRefund", kind: "managed", managedId: "returnRefund", slug: "/return-refund-policy", labelAr: "الإرجاع والاسترداد (Refund)", labelEn: "Return & Refund (/return-refund-policy)" },
];

const QUICK_BG_SWATCHES = [
  "",
  "#FFFFFF",
  "#F6FAFB",
  "#EDF5F7",
  "#112E4D",
  "#0B1F35",
  "#FBF7EE",
  "#E8F6F7",
];

const QUICK_ACCENT_SWATCHES = [
  "",
  "#7CC8CE",
  "#C5A86E",
  "#112E4D",
  "#2E7F8C",
  "#0F9F7A",
  "#D4AF37",
];

function buildGradientCss(c1: string, c2: string, angle: number) {
  return `linear-gradient(${angle}deg, ${c1} 0%, ${c2} 100%)`;
}

function ToggleSwitch({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-3 rounded-xl bg-[#F4F8FA] px-3 py-2.5 text-start transition hover:bg-[#EAF3F6]"
    >
      <span className="min-w-0">
        <span className="block text-[12px] font-bold text-[#112E4D]">{label}</span>
        {hint ? (
          <span className="block truncate text-[10px] font-medium text-[#5A758D]">{hint}</span>
        ) : null}
      </span>
      <span
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
          checked ? "bg-[#112E4D]" : "bg-[#CBD8E2]"
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-[18px] rtl:-translate-x-[18px]" : "translate-x-[3px] rtl:-translate-x-[3px]"
          }`}
        />
      </span>
    </button>
  );
}

function CardBlock({
  title,
  badge,
  action,
  children,
  collapsible = false,
  expanded = true,
  onToggle,
}: {
  title: string;
  badge?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  collapsible?: boolean;
  expanded?: boolean;
  onToggle?: () => void;
}) {
  return (
    <div className="space-y-3 rounded-2xl bg-white p-3.5 shadow-[0_6px_22px_-12px_rgba(17,46,77,0.16)] ring-1 ring-[#112E4D]/[0.06]">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={!collapsible}
          onClick={collapsible ? onToggle : undefined}
          className={`flex min-w-0 items-center gap-2 text-start ${
            collapsible ? "cursor-pointer rounded-lg hover:opacity-90" : ""
          }`}
        >
          {collapsible ? (
            <ChevronDown
              size={14}
              className={`shrink-0 text-[#2E7F8C] transition-transform ${expanded ? "rotate-0" : "-rotate-90"}`}
            />
          ) : null}
          <span className="text-[11px] font-black uppercase tracking-[0.08em] text-[#112E4D]">
            {title}
          </span>
          {badge ? (
            <span className="rounded-md bg-[#EBF5F7] px-1.5 py-0.5 text-[9.5px] font-extrabold text-[#1E5E6A]">
              {badge}
            </span>
          ) : null}
        </button>
        {action}
      </div>
      {expanded ? children : null}
    </div>
  );
}

export function StoreCustomizerDrawer({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const {
    config,
    adminMode,
    adminEmail,
    customizerBtnVisible,
    setCustomizerBtnVisible,
    logoutSuperAdmin,
    notify,
    setPopupPreviewOpen,
    drawerOpen,
    setDrawerOpen,
    activeTab,
    setActiveTab,
    selectedSection,
    setSelectedSection,
    selectedInnerElId,
    setSelectedInnerElId,
    selectInnerEl,
    updateInnerElStyle,
    clearInnerElStyle,
    device,
    setDevice,
    editOverlay,
    setEditOverlay,
    inlineEditEnabled,
    setInlineEditEnabled,
    updateHeroSlideImage,
    updateHeroSlideMobileImage,
    updateHeroSlideText,
    resetHeroSlides,
    updateSectionGalleryImage,
    resetAllInlineTextOverrides,
    copiedStyle,
    copySectionStyle,
    pasteSectionStyle,
    moveSectionUp,
    moveSectionDown,
    duplicateSectionBlock,
    updatePalette,
    updatePageBg,
    updateGlobalStyle,
    updateTopbar,
    updateNavbar,
    updateSystem,
    applyPreset,
    updateLogo,
    updateMotion,
    updateSection,
    addSectionItem,
    removeSectionItem,
    updatePricingPlan,
    addPricingPlan,
    removePricingPlan,
    resetPricingPlans,
    updatePricingStyle,
    addPricingCategory,
    removePricingCategory,
    addPricingRow,
    removePricingRow,
    updatePricingRow,
    updatePricingCell,
    updateManagedPage,
    addManagedPageItem,
    updateManagedPageItem,
    removeManagedPageItem,
    resetManagedPage,
    updateInnerPage,
    resetInnerPage,
    updateContactConfig,
    resetContactConfig,
    openSupportChat,
    resetSection,
    clearSectionEditing,
    resetAll,
    importConfig,
    serverPersistStatus,
    flushServerPersist,
    canUndo,
    canRedo,
    historyPastCount,
    historyFutureCount,
    historyLabels,
    undo,
    redo,
    jumpHistoryBack,
    clearHistory,
  } = useStoreCustomizer();

  const router = useRouter();
  const pathname = usePathname() || `/${locale}`;
  const [activePageId, setActivePageId] = useState<string>("home");
  const [newPageItemTitle, setNewPageItemTitle] = useState("");
  const [newPageItemBody, setNewPageItemBody] = useState("");

  useEffect(() => {
    const cleanPath = pathname.replace(/^\/(ar|en)/, "") || "";
    const matched = CUSTOMIZER_PAGES.find((p) => p.slug === cleanPath);
    if (matched) {
      setActivePageId(matched.id);
    }
  }, [pathname]);

  const activePageMeta =
    CUSTOMIZER_PAGES.find((p) => p.id === activePageId) ?? CUSTOMIZER_PAGES[0];

  const [gradC1, setGradC1] = useState("#112E4D");
  const [gradC2, setGradC2] = useState("#7CC8CE");
  const [gradAngle, setGradAngle] = useState(135);
  const [newItemTitle, setNewItemTitle] = useState("");
  const [newItemBody, setNewItemBody] = useState("");
  const [newItemTag, setNewItemTag] = useState("");
  const [newPlanTitle, setNewPlanTitle] = useState("");
  const [newPlanSar, setNewPlanSar] = useState("900");
  const [newMatrixCat, setNewMatrixCat] = useState("");
  const [selectedMatrixCatId, setSelectedMatrixCatId] = useState("cat-store-catalog");
  const [newMatrixRowText, setNewMatrixRowText] = useState("");
  const [confirmAction, setConfirmAction] = useState<null | "reset" | "signout">(null);
  const [heroSlideTab, setHeroSlideTab] = useState<keyof HeroSlidesConfig>("slider1");
  const [sectionStyleExpanded, setSectionStyleExpanded] = useState(true);
  const [sectionListExpanded, setSectionListExpanded] = useState(true);
  const [expandedStyleSections, setExpandedStyleSections] = useState<Partial<Record<SectionId, boolean>>>({});
  const [historyOpen, setHistoryOpen] = useState(false);

  const importFileRef = useRef<HTMLInputElement>(null);
  const logoFileRef = useRef<HTMLInputElement>(null);
  const secImgFileRef = useRef<HTMLInputElement>(null);
  const secMobileImgFileRef = useRef<HTMLInputElement>(null);
  const secFeaturedImgFileRef = useRef<HTMLInputElement>(null);
  const pageHeroFileRef = useRef<HTMLInputElement>(null);
  const aboutStoryFileRef = useRef<HTMLInputElement>(null);
  const heroSlideUploadTargetRef = useRef<{
    sliderKey: keyof HeroSlidesConfig;
    index: number;
    mobile?: boolean;
  } | null>(null);
  const heroSlideFileRef = useRef<HTMLInputElement>(null);
  const heroVideoFileRef = useRef<HTMLInputElement>(null);
  const galleryUploadIndexRef = useRef<number>(0);
  const galleryFileRef = useRef<HTMLInputElement>(null);

  // Map legacy tab names ("logo" -> "brand", "motion" -> "global") cleanly to our 5 tabs
  const normalizedTab: "sections" | "global" | "brand" | "navbar" | "system" =
    activeTab === "logo"
      ? "brand"
      : activeTab === "motion"
        ? "global"
        : (activeTab as "sections" | "global" | "brand" | "navbar" | "system");

  const currentSec = config.sections[selectedSection];
  const currentMeta = SECTION_META.find((m) => m.id === selectedSection) ?? SECTION_META[0];
  const innerElOptions = getInnerElsForSection(selectedSection);
  const activeInnerElMeta =
    innerElOptions.find((e) => e.id === selectedInnerElId) ?? null;
  const activeInnerStyle = normalizeInnerElStyle(
    selectedInnerElId
      ? currentSec.innerStyles?.[selectedInnerElId] ?? EMPTY_INNER_EL_STYLE
      : EMPTY_INNER_EL_STYLE,
  );

  useEffect(() => {
    setSectionStyleExpanded(true);
    setExpandedStyleSections((prev) => ({ ...prev, [selectedSection]: true }));
  }, [selectedSection]);

  function toggleSectionStyleRow(id: SectionId) {
    setExpandedStyleSections((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  async function handleUploadDataUrl(
    e: ChangeEvent<HTMLInputElement>,
    onLoaded: (url: string) => void,
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowedMimes = new Set([
      "image/png",
      "image/jpeg",
      "image/webp",
      "image/gif",
      "image/avif",
    ]);
    if (!allowedMimes.has(file.type)) {
      notify(
        isAr
          ? "صيغة غير مدعومة (PNG / JPG / WebP / AVIF فقط)"
          : "Unsupported file type (PNG, JPG, WebP, GIF, AVIF only)",
        "alert",
      );
      e.target.value = "";
      return;
    }
    if (file.size > 5_000_000) {
      notify(
        isAr ? "حجم الصورة كبير جداً (الحد 5MB)" : "Image too large (max 5 MB)",
        "alert",
      );
      e.target.value = "";
      return;
    }

    e.target.value = "";

    // Try uploading to server (/api/upload-image) so all visitors see the uploaded image permanently
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload-image", {
        method: "POST",
        headers: { "X-Requested-With": "XMLHttpRequest" },
        credentials: "include",
        body: formData,
      });
      if (res.ok) {
        const data = (await res.json()) as { ok?: boolean; url?: string };
        if (data?.ok && data.url) {
          onLoaded(data.url);
          notify(isAr ? "تم رفع الصورة وحفظها مباشرة" : "Image uploaded & saved live", "success");
          return;
        }
      }
    } catch {
      // Fallback cleanly to local Data URL below
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onLoaded(reader.result);
        notify(isAr ? "تم رفع الصورة بنجاح" : "Image uploaded & applied", "success");
      }
    };
    reader.readAsDataURL(file);
  }

  function handleExportJson() {
    try {
      const blob = new Blob([JSON.stringify(config, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `souq-point-customizer-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      notify(isAr ? "تم تصدير النسخة الاحتياطية بنجاح" : "JSON backup exported", "success");
    } catch {
      notify(isAr ? "تعذر التصدير" : "Export failed", "alert");
    }
  }

  function handleImportJson(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        if (!parsed || typeof parsed !== "object") {
          throw new Error("invalid");
        }
        importConfig(parsed);
        notify(
          isAr ? "تم استيراد الإعدادات بنجاح" : "Settings imported & applied",
          "success",
        );
      } catch {
        notify(
          isAr
            ? "ملف غير صالح — تأكد من صيغة JSON"
            : "Invalid JSON backup file",
          "alert",
        );
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  const TABS: Array<{
    id: CustomizerTab;
    labelAr: string;
    labelEn: string;
    icon: typeof LayoutGrid;
  }> = [
    { id: "sections", labelAr: "الأقسام", labelEn: "Sections", icon: LayoutGrid },
    { id: "global", labelAr: "عام", labelEn: "Global", icon: Sparkles },
    { id: "brand", labelAr: "الألوان", labelEn: "Colors", icon: Palette },
    { id: "navbar", labelAr: "الشريط", labelEn: "Nav & Bar", icon: Navigation },
    { id: "system", labelAr: "النظام", labelEn: "System", icon: Settings },
  ];

  if (!adminMode) return null;

  return (
    <>
      {/* Confirm Action Modal (Zero window.confirm) */}
          <AnimatePresence>
            {confirmAction ? (
              <motion.div
                key="customizer-confirm-modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[220] flex items-center justify-center overflow-y-auto bg-[#081628]/65 p-3 sm:p-5 backdrop-blur-sm"
                role="dialog"
                aria-modal="true"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl"
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FEF2F2] text-[#DC2626]">
                    <AlertTriangle size={22} />
                  </span>
                  <h4 className="font-display mt-3.5 text-lg font-black text-[#112E4D]">
                    {confirmAction === "reset"
                      ? isAr
                        ? "استعادة جميع الإعدادات الافتراضية؟"
                        : "Reset All Customizer Settings?"
                      : isAr
                        ? "تسجيل خروج السوبر أدمن؟"
                        : "Sign Out SuperAdmin?"}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#506B84]">
                    {confirmAction === "reset"
                      ? isAr
                        ? "سيتم مسح الألوان والأقسام والتخصيصات المحفوظة وإعادتها للوضع الرسمي."
                        : "All custom colors, layouts, navbar, and section overrides will revert to official defaults."
                      : isAr
                        ? "سيتم إخفاء لوحة تخصيص المتجر حتى تسجّل الدخول مجدداً من البوابة الآمنة."
                        : "The Store Customizer will be hidden until you sign back in via the secure gate."}
                  </p>
                  <div className="mt-5 flex items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setConfirmAction(null)}
                      className="rounded-xl bg-[#F1F5F8] px-4 py-2.5 text-xs font-bold text-[#112E4D] transition hover:bg-[#E2ECF2]"
                    >
                      {isAr ? "إلغاء" : "Cancel"}
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        const act = confirmAction;
                        setConfirmAction(null);
                        if (act === "reset") {
                          resetAll();
                          notify(
                            isAr ? "تمت استعادة الإعدادات الرسمية" : "All settings restored to default",
                            "success",
                          );
                        } else {
                          await logoutSuperAdmin();
                          notify(isAr ? "تم تسجيل الخروج بنجاح" : "Signed out cleanly", "info");
                        }
                      }}
                      className="rounded-xl bg-[#DC2626] px-4 py-2.5 text-xs font-black text-white shadow-md transition hover:bg-[#B91C1C]"
                    >
                      {confirmAction === "reset"
                        ? isAr
                          ? "نعم، استعادة الكل"
                          : "Yes, Reset All"
                        : isAr
                          ? "تسجيل الخروج"
                          : "Sign Out"}
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* Main Slide-Over Pro Customizer Drawer */}
          <AnimatePresence>
            {drawerOpen ? (
              <motion.aside
                key="souq-customizer-drawer"
                data-customizer-ui="true"
                initial={{ x: isAr ? -440 : 440, opacity: 0.4 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: isAr ? -440 : 440, opacity: 0 }}
                transition={springSmooth}
                dir={isAr ? "rtl" : "ltr"}
                aria-label={isAr ? "استوديو تخصيص المتجر" : "Store Customizer Studio"}
                className="fixed inset-y-3 end-3 z-[105] flex w-[calc(100vw-24px)] max-w-[420px] flex-col overflow-hidden rounded-[26px] bg-[#F5F8FA] text-[#112E4D] shadow-[0_28px_80px_-16px_rgba(11,31,53,0.45)] ring-1 ring-[#112E4D]/10"
              >
                {/* HEADER */}
                <div className="shrink-0 bg-white px-4 pt-3.5 pb-3 shadow-[0_4px_18px_-10px_rgba(17,46,77,0.14)]">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#112E4D] text-[#DFC388] shadow-sm">
                        <Wand2 size={16} />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h2 className="truncate text-[13.5px] font-black text-[#112E4D]">
                            {isAr ? "تخصيص المتجر" : "Store Customizer"}
                          </h2>
                          <span className="inline-flex items-center gap-0.5 rounded-full bg-[#E8F8F0] px-1.5 py-0.5 text-[9px] font-black text-[#0E7A4B]">
                            <ShieldCheck size={10} />
                            SA
                          </span>
                        </div>
                        <p className="truncate text-[10.5px] font-medium text-[#5A758D]">
                          {adminEmail || "SuperAdmin Live Studio"}
                        </p>
                      </div>
                    </div>

                    <div className="relative flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        disabled={!canUndo}
                        onClick={() => undo()}
                        title={isAr ? "تراجع (Ctrl+Z)" : "Undo (Ctrl+Z)"}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F5F8] text-[#112E4D] transition hover:bg-[#E2ECF2] disabled:opacity-35"
                      >
                        <Undo2 size={14} />
                      </button>
                      <button
                        type="button"
                        disabled={!canRedo}
                        onClick={() => redo()}
                        title={isAr ? "إعادة (Ctrl+Y)" : "Redo (Ctrl+Y)"}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F5F8] text-[#112E4D] transition hover:bg-[#E2ECF2] disabled:opacity-35"
                      >
                        <Redo2 size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setHistoryOpen((v) => !v)}
                        title={isAr ? "سجل التعديلات" : "History"}
                        className={`relative flex h-8 w-8 items-center justify-center rounded-full transition ${
                          historyOpen
                            ? "bg-[#112E4D] text-white"
                            : "bg-[#F1F5F8] text-[#112E4D] hover:bg-[#E2ECF2]"
                        }`}
                      >
                        <History size={14} />
                        {historyPastCount > 0 ? (
                          <span className="absolute -end-0.5 -top-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#C5A86E] px-0.5 text-[8px] font-black text-[#112E4D]">
                            {historyPastCount > 9 ? "9+" : historyPastCount}
                          </span>
                        ) : null}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const next = !customizerBtnVisible;
                          setCustomizerBtnVisible(next);
                          notify(
                            next
                              ? isAr
                                ? "تم إظهار زر التخصيص العائم"
                                : "Floating button shown"
                              : isAr
                                ? "تم إخفاء الزر العائم (يمكن فتحه من الشريط العلوي)"
                                : "Floating button hidden (open from TopBar)",
                            "info",
                          );
                        }}
                        title={
                          customizerBtnVisible
                            ? isAr
                              ? "إخفاء الزر العائم"
                              : "Hide floating button"
                            : isAr
                              ? "إظهار الزر العائم"
                              : "Show floating button"
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F5F8] text-[#112E4D] transition hover:bg-[#E2ECF2]"
                      >
                        {customizerBtnVisible ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmAction("signout")}
                        title={isAr ? "تسجيل الخروج" : "Sign out"}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FEF2F2] text-[#DC2626] transition hover:bg-[#FEE2E2]"
                      >
                        <LogOut size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDrawerOpen(false)}
                        aria-label={isAr ? "إغلاق" : "Close"}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F5F8] text-[#112E4D] transition hover:bg-[#112E4D] hover:text-white"
                      >
                        <X size={15} />
                      </button>

                      {historyOpen ? (
                        <div className="absolute end-0 top-10 z-30 w-[220px] overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_-12px_rgba(11,31,53,0.35)] ring-1 ring-[#112E4D]/12">
                          <div className="flex items-center justify-between border-b border-[#E8EEF2] px-3 py-2">
                            <span className="text-[11px] font-black text-[#112E4D]">
                              {isAr ? "السجل" : "History"}
                            </span>
                            <span className="text-[9.5px] font-bold text-[#5A758D]">
                              {historyPastCount}/{historyFutureCount}
                            </span>
                          </div>
                          <div className="max-h-[220px] space-y-0.5 overflow-y-auto p-1.5">
                            {historyLabels.length === 0 ? (
                              <p className="px-2 py-3 text-center text-[10px] font-medium text-[#5A758D]">
                                {isAr ? "لا توجد تعديلات بعد" : "No edits yet"}
                              </p>
                            ) : (
                              historyLabels.map((label, idx) => (
                                <button
                                  key={`${label}-${idx}`}
                                  type="button"
                                  onClick={() => {
                                    jumpHistoryBack(idx + 1);
                                    setHistoryOpen(false);
                                  }}
                                  className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-start text-[10.5px] font-bold text-[#112E4D] transition hover:bg-[#F4F8FA]"
                                >
                                  <Undo2 size={11} className="shrink-0 text-[#2E7F8C]" />
                                  <span className="truncate">{label}</span>
                                </button>
                              ))
                            )}
                          </div>
                          <div className="flex gap-1 border-t border-[#E8EEF2] p-1.5">
                            <button
                              type="button"
                              disabled={!canUndo}
                              onClick={() => undo()}
                              className="flex-1 rounded-lg bg-[#F1F5F8] py-1.5 text-[10px] font-extrabold text-[#112E4D] disabled:opacity-35"
                            >
                              {isAr ? "تراجع" : "Undo"}
                            </button>
                            <button
                              type="button"
                              disabled={!canRedo}
                              onClick={() => redo()}
                              className="flex-1 rounded-lg bg-[#F1F5F8] py-1.5 text-[10px] font-extrabold text-[#112E4D] disabled:opacity-35"
                            >
                              {isAr ? "إعادة" : "Redo"}
                            </button>
                            <button
                              type="button"
                              disabled={historyPastCount + historyFutureCount === 0}
                              onClick={() => {
                                clearHistory();
                                notify(
                                  isAr ? "تم مسح السجل" : "History cleared",
                                  "info",
                                );
                              }}
                              className="rounded-lg bg-[#FEE2E2] px-2 py-1.5 text-[10px] font-extrabold text-[#DC2626] disabled:opacity-35"
                            >
                              {isAr ? "مسح" : "Clear"}
                            </button>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>

                  {/* Responsive Device Switcher + On-Page Badges */}
                  <div className="mt-3 flex items-center gap-2">
                    <div className="grid flex-1 grid-cols-3 rounded-xl bg-[#F1F5F8] p-1">
                      {(
                        [
                          { id: "desktop", icon: Monitor, ar: "مكتبي", en: "Desk" },
                          { id: "tablet", icon: Tablet, ar: "تابلت", en: "Tab" },
                          { id: "mobile", icon: Smartphone, ar: "جوال", en: "Mob" },
                        ] as const
                      ).map((d) => {
                        const Icon = d.icon;
                        const active = device === d.id;
                        return (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => setDevice(d.id as PreviewDevice)}
                            className={`flex items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-bold transition ${
                              active
                                ? "bg-[#112E4D] text-white shadow-sm"
                                : "text-[#4D6880] hover:text-[#112E4D]"
                            }`}
                          >
                            <Icon size={12} />
                            <span>{isAr ? d.ar : d.en}</span>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => setEditOverlay(!editOverlay)}
                      title={isAr ? "أزرار التعديل على الصفحة" : "On-page section edit badges"}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-2.5 py-2 text-[10.5px] font-extrabold transition ${
                        editOverlay
                          ? "bg-[#7CC8CE]/25 text-[#112E4D]"
                          : "bg-[#F1F5F8] text-[#5A758D] hover:text-[#112E4D]"
                      }`}
                    >
                      <SlidersHorizontal size={12} />
                      <span>{editOverlay ? "ON" : "OFF"}</span>
                    </button>
                  </div>

                  {/* Live Double-Click Inline Text Edit Toggle (All Pages & Sections) */}
                  <div className="mt-2 flex items-center justify-between gap-2 rounded-xl bg-[#FBF7EE] px-2.5 py-1.5 ring-1 ring-[#C5A86E]/35">
                    <button
                      type="button"
                      onClick={() => {
                        const next = !inlineEditEnabled;
                        setInlineEditEnabled(next);
                        notify(
                          next
                            ? isAr
                              ? "تم تفعيل التعديل بالنقر المزدوج على جميع الصفحات"
                              : "Double-click live text editing enabled on all pages"
                            : isAr
                              ? "تم إيقاف التعديل بالنقر المزدوج"
                              : "Double-click live text editing paused",
                          "info",
                        );
                      }}
                      className="flex flex-1 items-center gap-2 text-start"
                    >
                      <Type size={13} className="shrink-0 text-[#9A7408]" />
                      <span className="truncate text-[10.5px] font-extrabold text-[#112E4D]">
                        {isAr ? "تعديل النصوص بالنقر المزدوج" : "Double-Click Live Text Edit"}
                      </span>
                      <span
                        className={`ms-auto rounded-full px-2 py-0.5 text-[9.5px] font-black ${
                          inlineEditEnabled
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        {inlineEditEnabled ? "ON" : "OFF"}
                      </span>
                    </button>
                    {Object.keys(config.inlineTextOverrides ?? {}).length > 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          resetAllInlineTextOverrides();
                          notify(
                            isAr
                              ? "تمت استعادة جميع النصوص المعدلة"
                              : "All inline text edits reset",
                            "info",
                          );
                        }}
                        title={isAr ? "استعادة جميع النصوص" : "Reset all edited texts"}
                        className="shrink-0 rounded-lg bg-rose-100 px-2 py-1 text-[9.5px] font-black text-rose-700 hover:bg-rose-200"
                      >
                        {isAr
                          ? `استعادة (${Object.keys(config.inlineTextOverrides ?? {}).length})`
                          : `Reset (${Object.keys(config.inlineTextOverrides ?? {}).length})`}
                      </button>
                    ) : null}
                  </div>

                  {/* 5 CLEAN SEPARATED TABS */}
                  <div className="mt-3 grid grid-cols-5 gap-1 rounded-2xl bg-[#F1F5F8] p-1">
                    {TABS.map((t) => {
                      const Icon = t.icon;
                      const active = normalizedTab === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setActiveTab(t.id)}
                          className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-2 text-[10px] font-extrabold transition ${
                            active
                              ? "bg-[#112E4D] text-white shadow-md"
                              : "text-[#4A657D] hover:bg-white/70 hover:text-[#112E4D]"
                          }`}
                        >
                          <Icon size={14} />
                          <span className="truncate">{isAr ? t.labelAr : t.labelEn}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* SCROLLABLE TAB BODY */}
                <div className="flex-1 space-y-3.5 overflow-y-auto px-3.5 py-3.5">
                  {/* ========================================================
                      TAB 1: PER-SECTION CONTROLS
                     ======================================================== */}
                  {normalizedTab === "sections" ? (
                    <>
                      {/* DYNAMIC PAGE SWITCHER — Switch between Home & ALL 13 Inner/Managed Pages! */}
                      <CardBlock
                        title={isAr ? "اختيار الصفحة للتخصيص" : "Active Page (Switch Page)"}
                        badge={`${CUSTOMIZER_PAGES.findIndex((p) => p.id === activePageId) + 1}/${CUSTOMIZER_PAGES.length}`}
                      >
                        <select
                          value={activePageId}
                          onChange={(e) => {
                            const nextId = e.target.value;
                            setActivePageId(nextId);
                            const targetPage = CUSTOMIZER_PAGES.find((p) => p.id === nextId);
                            if (targetPage) {
                              router.push(`/${locale}${targetPage.slug}`);
                              notify(
                                isAr
                                  ? `تم الانتقال إلى: ${targetPage.labelAr}`
                                  : `Switched to: ${targetPage.labelEn}`,
                                "info",
                              );
                            }
                          }}
                          className="w-full rounded-xl bg-[#F4F8FA] px-3 py-2 text-xs font-extrabold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/12 focus:ring-[#2E7F8C]"
                        >
                          {CUSTOMIZER_PAGES.map((p) => (
                            <option key={p.id} value={p.id}>
                              {isAr ? p.labelAr : p.labelEn}
                            </option>
                          ))}
                        </select>
                        <p className="text-[10px] font-semibold text-[#5A758D]">
                          {isAr
                            ? "اختر أي صفحة لعرض خيارات تخصيصها الكاملة (الهيرو، الصور، الألوان، النصوص، والأقسام)."
                            : "Switch any page to dynamically load its Hero, BG Image, Colors, Text & Sections."}
                        </p>
                      </CardBlock>

                      {/* DYNAMIC INNER PAGE EDITOR (About / Services / Themes / Pricing / Projects) */}
                      {activePageMeta.kind === "inner" && activePageMeta.innerId ? (() => {
                        const pId = activePageMeta.innerId;
                        const pCfg = config.innerPages?.[pId] ?? DEFAULT_INNER_PAGES[pId];
                        return (
                          <>
                            <CardBlock
                              title={isAr ? "هيرو وصورة الصفحة" : "Page Hero & Banner"}
                              action={
                                <button
                                  type="button"
                                  onClick={() => {
                                    resetInnerPage(pId);
                                    notify(isAr ? "تمت استعادة الصفحة" : "Page reset", "info");
                                  }}
                                  className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#DC2626] hover:underline"
                                >
                                  <RotateCcw size={11} />
                                  {isAr ? "استعادة" : "Reset"}
                                </button>
                              }
                            >
                              <input
                                ref={pageHeroFileRef}
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) =>
                                  void handleUploadDataUrl(e, (url) =>
                                    updateInnerPage(pId, { heroImage: url }),
                                  )
                                }
                              />
                              <div className="space-y-2">
                                <input
                                  type="text"
                                  value={isAr ? pCfg.eyebrowAr : pCfg.eyebrowEn}
                                  onChange={(e) =>
                                    updateInnerPage(
                                      pId,
                                      isAr
                                        ? { eyebrowAr: e.target.value }
                                        : { eyebrowEn: e.target.value },
                                    )
                                  }
                                  placeholder={isAr ? "الوسم العلوي (Badge)" : "Hero Eyebrow / Badge"}
                                  className="w-full rounded-xl bg-[#F4F8FA] px-3 py-1.5 text-[11px] font-bold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                                />
                                <input
                                  type="text"
                                  value={isAr ? pCfg.titleAr : pCfg.titleEn}
                                  onChange={(e) =>
                                    updateInnerPage(
                                      pId,
                                      isAr
                                        ? { titleAr: e.target.value }
                                        : { titleEn: e.target.value },
                                    )
                                  }
                                  placeholder={isAr ? "عنوان الصفحة الرئيسي" : "Page Hero Title"}
                                  className="w-full rounded-xl bg-[#F4F8FA] px-3 py-2 text-xs font-extrabold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                                />
                                <textarea
                                  rows={2}
                                  value={isAr ? pCfg.subtitleAr : pCfg.subtitleEn}
                                  onChange={(e) =>
                                    updateInnerPage(
                                      pId,
                                      isAr
                                        ? { subtitleAr: e.target.value }
                                        : { subtitleEn: e.target.value },
                                    )
                                  }
                                  placeholder={isAr ? "وصف الهيرو" : "Page Hero Subtitle"}
                                  className="w-full resize-none rounded-xl bg-[#F4F8FA] px-3 py-1.5 text-[11px] font-medium text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                                />
                                <div className="flex items-center justify-between gap-2 pt-1">
                                  <span className="text-[10.5px] font-extrabold text-[#112E4D]">
                                    {isAr ? "صورة بانر الهيرو" : "Hero Banner Image"}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => pageHeroFileRef.current?.click()}
                                    className="inline-flex items-center gap-1 rounded-lg bg-[#112E4D] px-2.5 py-1 text-[10px] font-extrabold text-white"
                                  >
                                    <Upload size={10} />
                                    <span>{isAr ? "رفع صورة" : "Upload"}</span>
                                  </button>
                                </div>
                                <div className="grid grid-cols-6 gap-1.5">
                                  {CURATED_IMAGES.slice(0, 6).map((img) => (
                                    <button
                                      key={`ip-${img.id}`}
                                      type="button"
                                      onClick={() => updateInnerPage(pId, { heroImage: img.src })}
                                      className={`aspect-square overflow-hidden rounded-lg ring-1 ${
                                        pCfg.heroImage === img.src
                                          ? "ring-2 ring-[#C5A86E]"
                                          : "ring-[#112E4D]/15"
                                      }`}
                                    >
                                      {/* eslint-disable-next-line @next/next/no-img-element */}
                                      <img src={img.src} alt="" className="h-full w-full object-cover" />
                                    </button>
                                  ))}
                                </div>
                                <input
                                  type="text"
                                  value={pCfg.heroImage}
                                  onChange={(e) =>
                                    updateInnerPage(pId, { heroImage: e.target.value })
                                  }
                                  dir="ltr"
                                  placeholder="Hero image URL..."
                                  className="w-full rounded-lg bg-[#F4F8FA] px-2.5 py-1.5 text-[10.5px] font-medium text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                                />
                              </div>
                            </CardBlock>

                            <CardBlock title={isAr ? "ألوان الصفحة" : "Page Colors (BG & Text)"}>
                              <div className="grid grid-cols-2 gap-2">
                                <div className="flex items-center justify-between rounded-xl bg-[#F4F8FA] px-2.5 py-2 text-[11px] font-bold text-[#112E4D]">
                                  <label className="flex flex-1 cursor-pointer items-center justify-between">
                                    <span>{isAr ? "لون الخلفية" : "BG Color"}</span>
                                    <input
                                      type="color"
                                      value={pCfg.bgColor || "#FFFFFF"}
                                      onChange={(e) =>
                                        updateInnerPage(pId, { bgColor: e.target.value })
                                      }
                                      className="h-5 w-6 cursor-pointer border-0 bg-transparent"
                                    />
                                  </label>
                                  {pCfg.bgColor ? (
                                    <button
                                      type="button"
                                      onClick={() => updateInnerPage(pId, { bgColor: "" })}
                                      className="ms-1 text-[10px] font-bold text-[#DC2626]"
                                    >
                                      ×
                                    </button>
                                  ) : null}
                                </div>
                                <div className="flex items-center justify-between rounded-xl bg-[#F4F8FA] px-2.5 py-2 text-[11px] font-bold text-[#112E4D]">
                                  <label className="flex flex-1 cursor-pointer items-center justify-between">
                                    <span>{isAr ? "لون النص" : "Text Color"}</span>
                                    <input
                                      type="color"
                                      value={pCfg.textColor || "#0B1F35"}
                                      onChange={(e) =>
                                        updateInnerPage(pId, { textColor: e.target.value })
                                      }
                                      className="h-5 w-6 cursor-pointer border-0 bg-transparent"
                                    />
                                  </label>
                                  {pCfg.textColor ? (
                                    <button
                                      type="button"
                                      onClick={() => updateInnerPage(pId, { textColor: "" })}
                                      className="ms-1 text-[10px] font-bold text-[#DC2626]"
                                    >
                                      ×
                                    </button>
                                  ) : null}
                                </div>
                              </div>
                            </CardBlock>

                            {pId === "about" ? (
                              <CardBlock title={isAr ? "محتوى وصورة قسم القصة" : "About Story & Mission"}>
                                <input
                                  ref={aboutStoryFileRef}
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) =>
                                    void handleUploadDataUrl(e, (url) =>
                                      updateInnerPage("about", { storyImage: url }),
                                    )
                                  }
                                />
                                <div className="space-y-2">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[10.5px] font-extrabold text-[#112E4D]">
                                      {isAr ? "صورة القصة" : "Story Photo"}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => aboutStoryFileRef.current?.click()}
                                      className="inline-flex items-center gap-1 rounded-lg bg-[#112E4D] px-2.5 py-1 text-[10px] font-extrabold text-white"
                                    >
                                      <Upload size={10} />
                                      <span>{isAr ? "رفع" : "Upload"}</span>
                                    </button>
                                  </div>
                                  <input
                                    type="text"
                                    value={isAr ? pCfg.missionTitleAr ?? "" : pCfg.missionTitleEn ?? ""}
                                    onChange={(e) =>
                                      updateInnerPage(
                                        "about",
                                        isAr
                                          ? { missionTitleAr: e.target.value }
                                          : { missionTitleEn: e.target.value },
                                      )
                                    }
                                    placeholder={isAr ? "عنوان الرسالة" : "Mission Title"}
                                    className="w-full rounded-xl bg-[#F4F8FA] px-3 py-1.5 text-xs font-bold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                                  />
                                  <textarea
                                    rows={3}
                                    value={isAr ? pCfg.missionBodyAr ?? "" : pCfg.missionBodyEn ?? ""}
                                    onChange={(e) =>
                                      updateInnerPage(
                                        "about",
                                        isAr
                                          ? { missionBodyAr: e.target.value }
                                          : { missionBodyEn: e.target.value },
                                      )
                                    }
                                    placeholder={isAr ? "نص الرسالة..." : "Mission description..."}
                                    className="w-full resize-none rounded-xl bg-[#F4F8FA] px-3 py-1.5 text-[11px] font-medium text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                                  />
                                </div>
                              </CardBlock>
                            ) : null}
                          </>
                        );
                      })() : null}

                      {/* DYNAMIC CONTACT PAGE EDITOR */}
                      {activePageMeta.kind === "contact" ? (
                        <>
                          <CardBlock
                            title={isAr ? "تخصيص صفحة تواصل معنا" : "Contact Page Hero & Details"}
                            action={
                              <button
                                type="button"
                                onClick={() => {
                                  resetContactConfig();
                                  notify(isAr ? "تمت استعادة صفحة التواصل" : "Contact page reset", "info");
                                }}
                                className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#DC2626] hover:underline"
                              >
                                <RotateCcw size={11} />
                                {isAr ? "استعادة" : "Reset"}
                              </button>
                            }
                          >
                            <input
                              ref={pageHeroFileRef}
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                void handleUploadDataUrl(e, (url) =>
                                  updateContactConfig({ heroImage: url }),
                                )
                              }
                            />
                            <div className="space-y-2">
                              <input
                                type="text"
                                value={isAr ? config.contactConfig.titleAr : config.contactConfig.titleEn}
                                onChange={(e) =>
                                  updateContactConfig(
                                    isAr
                                      ? { titleAr: e.target.value }
                                      : { titleEn: e.target.value },
                                  )
                                }
                                placeholder={isAr ? "عنوان الصفحة" : "Hero Title"}
                                className="w-full rounded-xl bg-[#F4F8FA] px-3 py-2 text-xs font-extrabold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                              />
                              <textarea
                                rows={2}
                                value={isAr ? config.contactConfig.subtitleAr : config.contactConfig.subtitleEn}
                                onChange={(e) =>
                                  updateContactConfig(
                                    isAr
                                      ? { subtitleAr: e.target.value }
                                      : { subtitleEn: e.target.value },
                                  )
                                }
                                placeholder={isAr ? "الوصف" : "Hero Subtitle"}
                                className="w-full resize-none rounded-xl bg-[#F4F8FA] px-3 py-1.5 text-[11px] font-medium text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                              />
                              <div className="flex items-center justify-between">
                                <span className="text-[10.5px] font-extrabold text-[#112E4D]">
                                  {isAr ? "صورة بانر التواصل" : "Contact Hero Image"}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => pageHeroFileRef.current?.click()}
                                  className="inline-flex items-center gap-1 rounded-lg bg-[#112E4D] px-2.5 py-1 text-[10px] font-extrabold text-white"
                                >
                                  <Upload size={10} />
                                  <span>{isAr ? "رفع" : "Upload"}</span>
                                </button>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <label className="flex cursor-pointer items-center justify-between rounded-xl bg-[#F4F8FA] px-2.5 py-2 text-[11px] font-bold text-[#112E4D]">
                                  <span>{isAr ? "لون الخلفية" : "BG Color"}</span>
                                  <input
                                    type="color"
                                    value={config.contactConfig.bgColor || "#FFFFFF"}
                                    onChange={(e) =>
                                      updateContactConfig({ bgColor: e.target.value })
                                    }
                                    className="h-5 w-6 cursor-pointer border-0 bg-transparent"
                                  />
                                </label>
                                <label className="flex cursor-pointer items-center justify-between rounded-xl bg-[#F4F8FA] px-2.5 py-2 text-[11px] font-bold text-[#112E4D]">
                                  <span>{isAr ? "لون النص" : "Text Color"}</span>
                                  <input
                                    type="color"
                                    value={config.contactConfig.textColor || "#0B1F35"}
                                    onChange={(e) =>
                                      updateContactConfig({ textColor: e.target.value })
                                    }
                                    className="h-5 w-6 cursor-pointer border-0 bg-transparent"
                                  />
                                </label>
                              </div>
                              <input
                                type="text"
                                value={config.contactConfig.emailAddress}
                                onChange={(e) =>
                                  updateContactConfig({ emailAddress: e.target.value })
                                }
                                dir="ltr"
                                placeholder="Support Email"
                                className="w-full rounded-xl bg-[#F4F8FA] px-3 py-1.5 text-[11px] font-semibold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                              />
                              <input
                                type="text"
                                value={config.contactConfig.phoneNumber}
                                onChange={(e) =>
                                  updateContactConfig({ phoneNumber: e.target.value })
                                }
                                dir="ltr"
                                placeholder="Phone Number"
                                className="w-full rounded-xl bg-[#F4F8FA] px-3 py-1.5 text-[11px] font-semibold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                              />
                              <input
                                type="text"
                                value={config.contactConfig.whatsappNumber}
                                onChange={(e) =>
                                  updateContactConfig({ whatsappNumber: e.target.value })
                                }
                                dir="ltr"
                                placeholder="WhatsApp Number"
                                className="w-full rounded-xl bg-[#F4F8FA] px-3 py-1.5 text-[11px] font-semibold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                              />
                            </div>
                          </CardBlock>
                        </>
                      ) : null}

                      {/* DYNAMIC MANAGED PAGE EDITOR (Blog / Install Guide / FAQ / Terms / Policies) */}
                      {activePageMeta.kind === "managed" && activePageMeta.managedId ? (() => {
                        const mId = activePageMeta.managedId;
                        const mCfg = config.managedPages?.[mId] ?? DEFAULT_MANAGED_PAGES[mId];
                        return (
                          <>
                            <CardBlock
                              title={isAr ? "تخطيط وهيرو الصفحة" : "Page Layout, Hero & Colors"}
                              action={
                                <button
                                  type="button"
                                  onClick={() => {
                                    resetManagedPage(mId);
                                    notify(isAr ? "تمت استعادة الصفحة" : "Page reset", "info");
                                  }}
                                  className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#DC2626] hover:underline"
                                >
                                  <RotateCcw size={11} />
                                  {isAr ? "استعادة" : "Reset"}
                                </button>
                              }
                            >
                              <input
                                ref={pageHeroFileRef}
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) =>
                                  void handleUploadDataUrl(e, (url) =>
                                    updateManagedPage(mId, { heroImage: url }),
                                  )
                                }
                              />
                              <div className="space-y-2">
                                <div className="grid grid-cols-3 gap-1.5">
                                  {(["layout1", "layout2", "layout3"] as PageLayoutVariant[]).map(
                                    (lv, idx) => (
                                      <button
                                        key={lv}
                                        type="button"
                                        onClick={() => updateManagedPage(mId, { layout: lv })}
                                        className={`rounded-lg py-1.5 text-[10px] font-extrabold ${
                                          mCfg.layout === lv
                                            ? "bg-[#112E4D] text-white"
                                            : "bg-[#F4F8FA] text-[#112E4D]"
                                        }`}
                                      >
                                        {isAr ? `تخطيط 0${idx + 1}` : `Layout 0${idx + 1}`}
                                      </button>
                                    ),
                                  )}
                                </div>
                                <input
                                  type="text"
                                  value={isAr ? mCfg.titleAr : mCfg.titleEn}
                                  onChange={(e) =>
                                    updateManagedPage(
                                      mId,
                                      isAr
                                        ? { titleAr: e.target.value }
                                        : { titleEn: e.target.value },
                                    )
                                  }
                                  placeholder={isAr ? "عنوان الصفحة" : "Page Title"}
                                  className="w-full rounded-xl bg-[#F4F8FA] px-3 py-2 text-xs font-extrabold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                                />
                                <textarea
                                  rows={2}
                                  value={isAr ? mCfg.subtitleAr : mCfg.subtitleEn}
                                  onChange={(e) =>
                                    updateManagedPage(
                                      mId,
                                      isAr
                                        ? { subtitleAr: e.target.value }
                                        : { subtitleEn: e.target.value },
                                    )
                                  }
                                  placeholder={isAr ? "الوصف" : "Page Subtitle"}
                                  className="w-full resize-none rounded-xl bg-[#F4F8FA] px-3 py-1.5 text-[11px] font-medium text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                                />
                                <div className="flex items-center justify-between">
                                  <span className="text-[10.5px] font-extrabold text-[#112E4D]">
                                    {isAr ? "صورة الهيرو" : "Hero Banner Image"}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => pageHeroFileRef.current?.click()}
                                    className="inline-flex items-center gap-1 rounded-lg bg-[#112E4D] px-2.5 py-1 text-[10px] font-extrabold text-white"
                                  >
                                    <Upload size={10} />
                                    <span>{isAr ? "رفع" : "Upload"}</span>
                                  </button>
                                </div>
                                <input
                                  type="text"
                                  value={mCfg.heroImage}
                                  onChange={(e) =>
                                    updateManagedPage(mId, { heroImage: e.target.value })
                                  }
                                  dir="ltr"
                                  placeholder="Hero image URL..."
                                  className="w-full rounded-lg bg-[#F4F8FA] px-2.5 py-1.5 text-[10.5px] font-medium text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                                />
                                <div className="grid grid-cols-2 gap-2">
                                  <div className="flex items-center justify-between rounded-xl bg-[#F4F8FA] px-2.5 py-2 text-[11px] font-bold text-[#112E4D]">
                                    <label className="flex flex-1 cursor-pointer items-center justify-between">
                                      <span>{isAr ? "الخلفية" : "BG Color"}</span>
                                      <input
                                        type="color"
                                        value={mCfg.bgColor || "#FFFFFF"}
                                        onChange={(e) =>
                                          updateManagedPage(mId, { bgColor: e.target.value })
                                        }
                                        className="h-5 w-6 cursor-pointer border-0 bg-transparent"
                                      />
                                    </label>
                                    {mCfg.bgColor ? (
                                      <button
                                        type="button"
                                        onClick={() => updateManagedPage(mId, { bgColor: "" })}
                                        className="ms-1 text-[10px] font-bold text-[#DC2626]"
                                      >
                                        ×
                                      </button>
                                    ) : null}
                                  </div>
                                  <div className="flex items-center justify-between rounded-xl bg-[#F4F8FA] px-2.5 py-2 text-[11px] font-bold text-[#112E4D]">
                                    <label className="flex flex-1 cursor-pointer items-center justify-between">
                                      <span>{isAr ? "لون النص" : "Text Color"}</span>
                                      <input
                                        type="color"
                                        value={mCfg.textColor || "#0B1F35"}
                                        onChange={(e) =>
                                          updateManagedPage(mId, { textColor: e.target.value })
                                        }
                                        className="h-5 w-6 cursor-pointer border-0 bg-transparent"
                                      />
                                    </label>
                                    {mCfg.textColor ? (
                                      <button
                                        type="button"
                                        onClick={() => updateManagedPage(mId, { textColor: "" })}
                                        className="ms-1 text-[10px] font-bold text-[#DC2626]"
                                      >
                                        ×
                                      </button>
                                    ) : null}
                                  </div>
                                </div>
                              </div>
                            </CardBlock>

                            <CardBlock
                              title={isAr ? "أقسام وعناصر الصفحة" : "Page Inner Sections"}
                              badge={`${mCfg.items.length}`}
                            >
                              <div className="max-h-60 space-y-2 overflow-y-auto pr-0.5">
                                {mCfg.items.map((it) => (
                                  <div
                                    key={it.id}
                                    className="space-y-1.5 rounded-xl bg-[#F4F8FA] p-2 ring-1 ring-[#112E4D]/8"
                                  >
                                    <div className="flex items-center gap-1">
                                      <input
                                        type="text"
                                        value={isAr ? it.titleAr : it.titleEn}
                                        onChange={(e) =>
                                          updateManagedPageItem(
                                            mId,
                                            it.id,
                                            isAr
                                              ? { titleAr: e.target.value }
                                              : { titleEn: e.target.value },
                                          )
                                        }
                                        className="min-w-0 flex-1 rounded-lg bg-white px-2 py-1 text-[11px] font-extrabold text-[#112E4D] outline-none"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => removeManagedPageItem(mId, it.id)}
                                        className="rounded p-1 text-[#DC2626] hover:bg-rose-50"
                                      >
                                        <Trash2 size={12} />
                                      </button>
                                    </div>
                                    <textarea
                                      rows={2}
                                      value={isAr ? it.bodyAr : it.bodyEn}
                                      onChange={(e) =>
                                        updateManagedPageItem(
                                          mId,
                                          it.id,
                                          isAr
                                            ? { bodyAr: e.target.value }
                                            : { bodyEn: e.target.value },
                                        )
                                      }
                                      className="w-full resize-none rounded-lg bg-white px-2 py-1 text-[10.5px] font-medium text-[#47647D] outline-none"
                                    />
                                  </div>
                                ))}
                              </div>
                              <div className="space-y-1.5 border-t border-[#112E4D]/8 pt-2">
                                <input
                                  type="text"
                                  value={newPageItemTitle}
                                  onChange={(e) => setNewPageItemTitle(e.target.value)}
                                  placeholder={isAr ? "عنوان قسم جديد..." : "New section title..."}
                                  className="w-full rounded-lg bg-[#F4F8FA] px-2.5 py-1.5 text-[11px] font-bold text-[#112E4D] outline-none"
                                />
                                <div className="flex gap-1.5">
                                  <input
                                    type="text"
                                    value={newPageItemBody}
                                    onChange={(e) => setNewPageItemBody(e.target.value)}
                                    placeholder={isAr ? "محتوى القسم..." : "Section description..."}
                                    className="flex-1 rounded-lg bg-[#F4F8FA] px-2.5 py-1.5 text-[11px] text-[#112E4D] outline-none"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (!newPageItemTitle.trim()) return;
                                      addManagedPageItem(mId, {
                                        tagAr: "جديد",
                                        tagEn: "New",
                                        titleAr: newPageItemTitle.trim(),
                                        titleEn: newPageItemTitle.trim(),
                                        bodyAr: newPageItemBody.trim(),
                                        bodyEn: newPageItemBody.trim(),
                                      });
                                      setNewPageItemTitle("");
                                      setNewPageItemBody("");
                                      notify(isAr ? "تمت إضافة القسم" : "Section added", "success");
                                    }}
                                    className="rounded-lg bg-[#112E4D] px-3 py-1.5 text-[10.5px] font-extrabold text-white"
                                  >
                                    <Plus size={12} />
                                  </button>
                                </div>
                              </div>
                            </CardBlock>
                          </>
                        );
                      })() : null}

                      {activePageMeta.kind === "home" ? (
                        <>
                      {/* Section Selector & Visibility / Order / Style Clipboard */}
                      <CardBlock
                        title={isAr ? "اختيار القسم" : "Active Section"}
                        badge={`${SECTION_META.findIndex((m) => m.id === selectedSection) + 1}/${SECTION_META.length}`}
                      >
                        <div className="flex items-center gap-2">
                          <select
                            value={selectedSection}
                            onChange={(e) => setSelectedSection(e.target.value as SectionId)}
                            className="flex-1 rounded-xl bg-[#F4F8FA] px-3 py-2 text-xs font-extrabold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10 focus:ring-[#7CC8CE]"
                          >
                            {SECTION_META.map((m) => (
                              <option key={m.id} value={m.id}>
                                {isAr ? m.nameAr : m.nameEn}
                                {config.sections[m.id]?.visible ? "" : isAr ? " (مخفي)" : " (Hidden)"}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            onClick={() => {
                              const nextVis = !currentSec.visible;
                              updateSection(selectedSection, { visible: nextVis });
                              notify(
                                nextVis
                                  ? isAr
                                    ? `تم إظهار قسم ${currentMeta.nameAr}`
                                    : `${currentMeta.nameEn} shown`
                                  : isAr
                                    ? `تم إخفاء قسم ${currentMeta.nameAr}`
                                    : `${currentMeta.nameEn} hidden`,
                                "info",
                              );
                            }}
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                              currentSec.visible
                                ? "bg-[#E8F8F0] text-[#0E7A4B]"
                                : "bg-[#FEE2E2] text-[#DC2626]"
                            }`}
                            title={currentSec.visible ? "Hide section" : "Show section"}
                          >
                            {currentSec.visible ? <Eye size={15} /> : <EyeOff size={15} />}
                          </button>
                        </div>

                        {/* Arrange Up / Down / Dup / Copy / Paste / Style / Clear */}
                        <div className="grid grid-cols-4 gap-1 sm:grid-cols-8">
                          <button
                            type="button"
                            disabled={selectedSection === "footer"}
                            onClick={() => {
                              moveSectionUp(selectedSection);
                              notify(isAr ? "تم رفع القسم للأعلى" : "Section moved up", "success");
                            }}
                            className="flex flex-col items-center gap-0.5 rounded-xl bg-[#F4F8FA] py-2 text-[9px] font-bold text-[#112E4D] transition hover:bg-[#E7F2F5] disabled:opacity-35"
                          >
                            <ArrowUp size={13} />
                            <span>{isAr ? "أعلى" : "Up"}</span>
                          </button>
                          <button
                            type="button"
                            disabled={selectedSection === "footer"}
                            onClick={() => {
                              moveSectionDown(selectedSection);
                              notify(isAr ? "تم إنزال القسم للأسفل" : "Section moved down", "success");
                            }}
                            className="flex flex-col items-center gap-0.5 rounded-xl bg-[#F4F8FA] py-2 text-[9px] font-bold text-[#112E4D] transition hover:bg-[#E7F2F5] disabled:opacity-35"
                          >
                            <ArrowDown size={13} />
                            <span>{isAr ? "أسفل" : "Down"}</span>
                          </button>
                          <button
                            type="button"
                            disabled={selectedSection === "footer"}
                            onClick={() => {
                              duplicateSectionBlock(selectedSection);
                              notify(isAr ? "تم تكرار القسم" : "Section duplicated", "success");
                            }}
                            className="flex flex-col items-center gap-0.5 rounded-xl bg-[#F4F8FA] py-2 text-[9px] font-bold text-[#112E4D] transition hover:bg-[#E7F2F5] disabled:opacity-35"
                          >
                            <Layers size={13} />
                            <span>{isAr ? "تكرار" : "Dup"}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              copySectionStyle(selectedSection);
                              notify(isAr ? "تم نسخ تنسيق القسم" : "Section style copied", "info");
                            }}
                            className="flex flex-col items-center gap-0.5 rounded-xl bg-[#F4F8FA] py-2 text-[9px] font-bold text-[#112E4D] transition hover:bg-[#E7F2F5]"
                          >
                            <Copy size={13} />
                            <span>{isAr ? "نسخ" : "Copy"}</span>
                          </button>
                          <button
                            type="button"
                            disabled={!copiedStyle}
                            onClick={() => {
                              pasteSectionStyle(selectedSection);
                              notify(isAr ? "تم لصق التنسيق على القسم" : "Style pasted to section", "success");
                            }}
                            className="flex flex-col items-center gap-0.5 rounded-xl bg-[#F4F8FA] py-2 text-[9px] font-bold text-[#112E4D] transition hover:bg-[#E7F2F5] disabled:opacity-35"
                          >
                            <ClipboardPaste size={13} />
                            <span>{isAr ? "لصق" : "Paste"}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setSectionStyleExpanded((v) => !v)}
                            className={`flex flex-col items-center gap-0.5 rounded-xl py-2 text-[9px] font-bold transition ${
                              sectionStyleExpanded
                                ? "bg-[#112E4D] text-white"
                                : "bg-[#F4F8FA] text-[#112E4D] hover:bg-[#E7F2F5]"
                            }`}
                            title={isAr ? "توسيع تنسيق القسم" : "Expand section style"}
                          >
                            <SlidersHorizontal size={13} />
                            <span>{isAr ? "تنسيق" : "Style"}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              clearSectionEditing(selectedSection);
                              notify(
                                isAr ? "تم مسح تعديلات القسم" : "Section editing cleared",
                                "info",
                              );
                            }}
                            className="flex flex-col items-center gap-0.5 rounded-xl bg-[#FEF3C7] py-2 text-[9px] font-bold text-[#92400E] transition hover:bg-[#FDE68A]"
                            title={isAr ? "مسح تعديل القسم" : "Clear section editing"}
                          >
                            <RotateCcw size={13} />
                            <span>{isAr ? "مسح" : "Clear"}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              resetSection(selectedSection);
                              notify(
                                isAr ? "تمت إزالة تنسيق القسم" : "Section style removed / reset",
                                "info",
                              );
                            }}
                            className="flex flex-col items-center gap-0.5 rounded-xl bg-[#FEE2E2] py-2 text-[9px] font-bold text-[#DC2626] transition hover:bg-[#FECACA]"
                            title={isAr ? "إزالة / استعادة" : "Remove / Reset style"}
                          >
                            <Trash2 size={13} />
                            <span>{isAr ? "حذف" : "Remove"}</span>
                          </button>
                        </div>
                      </CardBlock>

                      <CardBlock
                        title={isAr ? "العناصر الداخلية للقسم" : "Section Inner Elements"}
                        badge={
                          activeInnerElMeta
                            ? isAr
                              ? activeInnerElMeta.labelAr
                              : activeInnerElMeta.labelEn
                            : `${innerElOptions.length}`
                        }
                      >
                        <p className="text-[10.5px] font-medium leading-relaxed text-[#5A758D]">
                          {isAr
                            ? "اختر عنصراً (عنوان، بطاقة، زر، أيقونة…) ثم عدّل الألوان والظل والاستدارة والهوفر."
                            : "Pick an element (title, card, button, icon…) then edit colors, shadow, radius, and hover."}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {innerElOptions.map((el) => (
                            <button
                              key={`inel-${el.id}`}
                              type="button"
                              onClick={() => selectInnerEl(selectedSection, el.id)}
                              className={`rounded-lg px-2 py-1 text-[10px] font-extrabold transition ${
                                selectedInnerElId === el.id
                                  ? "bg-[#112E4D] text-white"
                                  : "bg-[#F4F8FA] text-[#112E4D] hover:bg-[#E7F2F5]"
                              }`}
                            >
                              {isAr ? el.labelAr : el.labelEn}
                            </button>
                          ))}
                        </div>

                        {selectedInnerElId && activeInnerElMeta ? (
                          <div className="space-y-2 rounded-xl bg-[#F4F8FA] p-2.5 ring-1 ring-[#C5A86E]/35">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-black text-[#112E4D]">
                                {isAr ? "تحرير:" : "Editing:"}{" "}
                                {isAr ? activeInnerElMeta.labelAr : activeInnerElMeta.labelEn}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  clearInnerElStyle(selectedSection, selectedInnerElId)
                                }
                                className="text-[10px] font-bold text-[#DC2626] hover:underline"
                              >
                                {isAr ? "مسح العنصر" : "Clear element"}
                              </button>
                            </div>
                            <div className="grid grid-cols-2 gap-1.5">
                              {(
                                [
                                  ["bg", isAr ? "خلفية" : "BG", "#FFFFFF"],
                                  ["text", isAr ? "نص" : "Text", "#0B1F35"],
                                  ["iconColor", isAr ? "أيقونة" : "Icon", "#7CC8CE"],
                                  ["iconBg", isAr ? "خلفية أيقونة" : "Icon BG", "#E8F6F7"],
                                  ["borderColor", isAr ? "حدود" : "Border", "#112E4D"],
                                  ["shadowColor", isAr ? "ظل" : "Shadow", "#0B1F35"],
                                  ["hoverBg", isAr ? "هوفر خلفية" : "Hover BG", "#112E4D"],
                                  ["hoverText", isAr ? "هوفر نص" : "Hover Text", "#FFFFFF"],
                                  ["hoverBorder", isAr ? "هوفر حدود" : "Hover Border", "#C5A86E"],
                                ] as const
                              ).map(([key, label, fallback]) => (
                                <label
                                  key={key}
                                  className="flex items-center justify-between rounded-lg bg-white px-2 py-1.5 text-[10px] font-bold text-[#112E4D]"
                                >
                                  <span>{label}</span>
                                  <input
                                    type="color"
                                    value={
                                      String(activeInnerStyle[key] || "").startsWith("#")
                                        ? String(activeInnerStyle[key])
                                        : fallback
                                    }
                                    onChange={(e) =>
                                      updateInnerElStyle(selectedSection, selectedInnerElId, {
                                        [key]: e.target.value,
                                      } as Partial<InnerElStyle>)
                                    }
                                    className="h-5 w-6 cursor-pointer border-0 bg-transparent"
                                  />
                                </label>
                              ))}
                            </div>
                            <div>
                              <span className="mb-1 block text-[10px] font-bold text-[#5A758D]">
                                {isAr ? "تدرج جاهز للخلفية" : "Gradient BG presets"}
                              </span>
                              <div className="grid grid-cols-6 gap-1">
                                {GRADIENT_PRESETS.slice(0, 6).map((g) => (
                                  <button
                                    key={`inel-grad-${g.id}`}
                                    type="button"
                                    title={isAr ? g.labelAr : g.labelEn}
                                    onClick={() =>
                                      updateInnerElStyle(selectedSection, selectedInnerElId, {
                                        gradient: g.value,
                                        bg: "",
                                      })
                                    }
                                    className="h-5 rounded-full ring-1 ring-[#112E4D]/10"
                                    style={{ background: g.value }}
                                  />
                                ))}
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateInnerElStyle(selectedSection, selectedInnerElId, {
                                      gradient: "",
                                    })
                                  }
                                  className="col-span-6 rounded-lg bg-white py-1 text-[9.5px] font-bold text-[#DC2626]"
                                >
                                  {isAr ? "إزالة التدرج" : "Clear gradient"}
                                </button>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <div className="mb-1 flex justify-between text-[10px] font-bold text-[#5A758D]">
                                  <span>{isAr ? "استدارة" : "Radius"}</span>
                                  <span className="font-mono">
                                    {activeInnerStyle.borderRadiusPx < 0
                                      ? "auto"
                                      : `${activeInnerStyle.borderRadiusPx}px`}
                                  </span>
                                </div>
                                <input
                                  type="range"
                                  min={-1}
                                  max={48}
                                  value={activeInnerStyle.borderRadiusPx}
                                  onChange={(e) =>
                                    updateInnerElStyle(selectedSection, selectedInnerElId, {
                                      borderRadiusPx: Number(e.target.value),
                                    })
                                  }
                                  className="h-1.5 w-full accent-[#112E4D]"
                                />
                              </div>
                              <div>
                                <div className="mb-1 flex justify-between text-[10px] font-bold text-[#5A758D]">
                                  <span>{isAr ? "سمك الحدود" : "Border W"}</span>
                                  <span className="font-mono">
                                    {activeInnerStyle.borderWidthPx}px
                                  </span>
                                </div>
                                <input
                                  type="range"
                                  min={0}
                                  max={8}
                                  value={activeInnerStyle.borderWidthPx}
                                  onChange={(e) =>
                                    updateInnerElStyle(selectedSection, selectedInnerElId, {
                                      borderWidthPx: Number(e.target.value),
                                    })
                                  }
                                  className="h-1.5 w-full accent-[#112E4D]"
                                />
                              </div>
                            </div>
                            <div className="grid grid-cols-5 gap-1">
                              {(
                                ["inherit", "off", "soft", "medium", "strong"] as const
                              ).map((sm) => (
                                <button
                                  key={`inel-sh-${sm}`}
                                  type="button"
                                  onClick={() =>
                                    updateInnerElStyle(selectedSection, selectedInnerElId, {
                                      shadowMode: sm,
                                    })
                                  }
                                  className={`rounded-lg py-1 text-[9px] font-extrabold capitalize ${
                                    activeInnerStyle.shadowMode === sm
                                      ? "bg-[#112E4D] text-white"
                                      : "bg-white text-[#112E4D]"
                                  }`}
                                >
                                  {sm === "inherit" ? "Auto" : sm}
                                </button>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <p className="text-[10.5px] font-medium text-[#9A6B00]">
                            {isAr
                              ? "أو انقر عنصراً في الصفحة مباشرة أثناء وضع التحرير."
                              : "Or click any element on the page while Live Edit is ON."}
                          </p>
                        )}
                      </CardBlock>

                      <CardBlock
                        title={isAr ? "تنسيق كل الأقسام" : "All Sections Styles"}
                        badge={`${SECTION_META.length}`}
                        collapsible
                        expanded={sectionListExpanded}
                        onToggle={() => setSectionListExpanded((v) => !v)}
                      >
                        <p className="text-[10.5px] font-medium leading-relaxed text-[#5A758D]">
                          {isAr
                            ? "افتح أي قسم وعدّل لون الخلفية، الظل، الاستدارة، والنص مباشرة."
                            : "Expand any section to edit BG color, shadow, radius, and text live."}
                        </p>
                        <div className="space-y-1.5">
                          {SECTION_META.map((m) => {
                            const sec = config.sections[m.id];
                            const open = Boolean(expandedStyleSections[m.id]);
                            return (
                              <div
                                key={`style-row-${m.id}`}
                                className={`overflow-hidden rounded-xl ring-1 transition ${
                                  selectedSection === m.id
                                    ? "ring-[#C5A86E]/70"
                                    : "ring-[#112E4D]/10"
                                }`}
                              >
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedSection(m.id);
                                    toggleSectionStyleRow(m.id);
                                  }}
                                  className="flex w-full items-center gap-2 bg-[#F4F8FA] px-2.5 py-2 text-start"
                                >
                                  <ChevronDown
                                    size={13}
                                    className={`shrink-0 text-[#2E7F8C] transition-transform ${
                                      open ? "rotate-0" : "-rotate-90"
                                    }`}
                                  />
                                  <span className="min-w-0 flex-1 truncate text-[11px] font-extrabold text-[#112E4D]">
                                    {isAr ? m.nameAr : m.nameEn}
                                  </span>
                                  <span
                                    className="h-3.5 w-3.5 shrink-0 rounded-full ring-1 ring-[#112E4D]/20"
                                    style={{ background: sec.bgColor || "#FFFFFF" }}
                                  />
                                  <span
                                    role="button"
                                    tabIndex={0}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      updateSection(m.id, { visible: !sec.visible });
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        updateSection(m.id, { visible: !sec.visible });
                                      }
                                    }}
                                    className={`rounded-md p-1 ${
                                      sec.visible ? "text-[#0E7A4B]" : "text-[#DC2626]"
                                    }`}
                                  >
                                    {sec.visible ? <Eye size={12} /> : <EyeOff size={12} />}
                                  </span>
                                </button>
                                {open ? (
                                  <div className="space-y-2 bg-white px-2.5 py-2.5">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      {QUICK_BG_SWATCHES.slice(0, 6).map((swatch, idx) => (
                                        <button
                                          key={`row-bg-${m.id}-${idx}`}
                                          type="button"
                                          onClick={() => {
                                            setSelectedSection(m.id);
                                            updateSection(m.id, { bgColor: swatch });
                                          }}
                                          className={`h-6 w-6 rounded-full ring-1 ring-[#112E4D]/15 ${
                                            sec.bgColor === swatch
                                              ? "ring-2 ring-[#C5A86E] ring-offset-1"
                                              : ""
                                          }`}
                                          style={{
                                            background:
                                              swatch ||
                                              "linear-gradient(135deg, #FFFFFF 50%, #7CC8CE 50%)",
                                          }}
                                        />
                                      ))}
                                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#F4F8FA] px-2 py-1 text-[10px] font-bold text-[#112E4D]">
                                        <input
                                          type="color"
                                          value={
                                            sec.bgColor?.startsWith("#") ? sec.bgColor : "#112E4D"
                                          }
                                          onChange={(e) => {
                                            setSelectedSection(m.id);
                                            updateSection(m.id, { bgColor: e.target.value });
                                          }}
                                          className="h-3.5 w-3.5 cursor-pointer border-0 bg-transparent p-0"
                                        />
                                        BG
                                      </label>
                                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#F4F8FA] px-2 py-1 text-[10px] font-bold text-[#112E4D]">
                                        <input
                                          type="color"
                                          value={sec.textColor || "#0B1F35"}
                                          onChange={(e) => {
                                            setSelectedSection(m.id);
                                            updateSection(m.id, { textColor: e.target.value });
                                          }}
                                          className="h-3.5 w-3.5 cursor-pointer border-0 bg-transparent p-0"
                                        />
                                        Text
                                      </label>
                                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#F4F8FA] px-2 py-1 text-[10px] font-bold text-[#112E4D]">
                                        <input
                                          type="color"
                                          value={sec.cardBg?.startsWith("#") ? sec.cardBg : "#FFFFFF"}
                                          onChange={(e) => {
                                            setSelectedSection(m.id);
                                            updateSection(m.id, { cardBg: e.target.value });
                                            updateInnerElStyle(m.id, "card", { bg: e.target.value });
                                          }}
                                          className="h-3.5 w-3.5 cursor-pointer border-0 bg-transparent p-0"
                                        />
                                        Card
                                      </label>
                                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#F4F8FA] px-2 py-1 text-[10px] font-bold text-[#112E4D]">
                                        <input
                                          type="color"
                                          value={sec.cardText || "#0B1F35"}
                                          onChange={(e) => {
                                            setSelectedSection(m.id);
                                            updateSection(m.id, { cardText: e.target.value });
                                            updateInnerElStyle(m.id, "cardTitle", {
                                              text: e.target.value,
                                            });
                                            updateInnerElStyle(m.id, "cardBody", {
                                              text: e.target.value,
                                            });
                                          }}
                                          className="h-3.5 w-3.5 cursor-pointer border-0 bg-transparent p-0"
                                        />
                                        CardTxt
                                      </label>
                                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#F4F8FA] px-2 py-1 text-[10px] font-bold text-[#112E4D]">
                                        <input
                                          type="color"
                                          value={sec.iconColor || "#7CC8CE"}
                                          onChange={(e) => {
                                            setSelectedSection(m.id);
                                            updateSection(m.id, { iconColor: e.target.value });
                                            updateInnerElStyle(m.id, "cardIcon", {
                                              iconColor: e.target.value,
                                            });
                                          }}
                                          className="h-3.5 w-3.5 cursor-pointer border-0 bg-transparent p-0"
                                        />
                                        Icon
                                      </label>
                                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#F4F8FA] px-2 py-1 text-[10px] font-bold text-[#112E4D]">
                                        <input
                                          type="color"
                                          value={sec.buttonBg || "#112E4D"}
                                          onChange={(e) => {
                                            setSelectedSection(m.id);
                                            updateSection(m.id, { buttonBg: e.target.value });
                                            updateInnerElStyle(m.id, "btnPrimary", {
                                              bg: e.target.value,
                                            });
                                            updateInnerElStyle(m.id, "btnExplore", {
                                              bg: e.target.value,
                                            });
                                            updateInnerElStyle(m.id, "cardBtn", {
                                              bg: e.target.value,
                                            });
                                          }}
                                          className="h-3.5 w-3.5 cursor-pointer border-0 bg-transparent p-0"
                                        />
                                        Btn
                                      </label>
                                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#F4F8FA] px-2 py-1 text-[10px] font-bold text-[#112E4D]">
                                        <input
                                          type="color"
                                          value={sec.buttonText || "#FFFFFF"}
                                          onChange={(e) => {
                                            setSelectedSection(m.id);
                                            updateSection(m.id, { buttonText: e.target.value });
                                            updateInnerElStyle(m.id, "btnPrimary", {
                                              text: e.target.value,
                                            });
                                            updateInnerElStyle(m.id, "btnExplore", {
                                              text: e.target.value,
                                            });
                                            updateInnerElStyle(m.id, "cardBtn", {
                                              text: e.target.value,
                                            });
                                          }}
                                          className="h-3.5 w-3.5 cursor-pointer border-0 bg-transparent p-0"
                                        />
                                        BtnTxt
                                      </label>
                                    </div>
                                    <div className="grid grid-cols-3 gap-1">
                                      {(["inherit", "off", "custom"] as const).map((mode) => (
                                        <button
                                          key={`sh-${m.id}-${mode}`}
                                          type="button"
                                          onClick={() => {
                                            setSelectedSection(m.id);
                                            updateSection(m.id, { shadowMode: mode });
                                          }}
                                          className={`rounded-lg py-1 text-[9.5px] font-extrabold ${
                                            sec.shadowMode === mode
                                              ? "bg-[#112E4D] text-white"
                                              : "bg-[#F4F8FA] text-[#112E4D]"
                                          }`}
                                        >
                                          {mode === "inherit"
                                            ? "Shadow"
                                            : mode === "off"
                                              ? "Off"
                                              : "Custom"}
                                        </button>
                                      ))}
                                    </div>
                                    {sec.shadowMode === "custom" ? (
                                      <label className="flex items-center justify-between rounded-lg bg-[#F4F8FA] px-2 py-1.5 text-[10px] font-bold text-[#112E4D]">
                                        <span>{isAr ? "لون الظل" : "Shadow Color"}</span>
                                        <input
                                          type="color"
                                          value={sec.shadowColor || "#0B1F35"}
                                          onChange={(e) => {
                                            setSelectedSection(m.id);
                                            updateSection(m.id, { shadowColor: e.target.value });
                                          }}
                                          className="h-5 w-6 cursor-pointer border-0 bg-transparent"
                                        />
                                      </label>
                                    ) : null}
                                    <div className="grid grid-cols-3 gap-1">
                                      {(["inherit", "off", "custom"] as const).map((mode) => (
                                        <button
                                          key={`rd-${m.id}-${mode}`}
                                          type="button"
                                          onClick={() => {
                                            setSelectedSection(m.id);
                                            updateSection(m.id, { roundedMode: mode });
                                          }}
                                          className={`rounded-lg py-1 text-[9.5px] font-extrabold ${
                                            sec.roundedMode === mode
                                              ? "bg-[#112E4D] text-white"
                                              : "bg-[#F4F8FA] text-[#112E4D]"
                                          }`}
                                        >
                                          {mode === "inherit"
                                            ? "Radius"
                                            : mode === "off"
                                              ? "Sharp"
                                              : "Custom"}
                                        </button>
                                      ))}
                                    </div>
                                    {sec.roundedMode === "custom" ? (
                                      <div>
                                        <div className="mb-1 flex justify-between text-[10px] font-bold text-[#5A758D]">
                                          <span>{isAr ? "نصف القطر" : "Border Radius"}</span>
                                          <span className="font-mono">{sec.borderRadiusPx}px</span>
                                        </div>
                                        <input
                                          type="range"
                                          min={0}
                                          max={48}
                                          value={sec.borderRadiusPx}
                                          onChange={(e) => {
                                            setSelectedSection(m.id);
                                            updateSection(m.id, {
                                              borderRadiusPx: Number(e.target.value),
                                            });
                                          }}
                                          className="h-1.5 w-full accent-[#112E4D]"
                                        />
                                      </div>
                                    ) : null}
                                    <div className="grid grid-cols-3 gap-1">
                                      {(["inherit", "off", "on"] as const).map((ov) => (
                                        <button
                                          key={`ov-row-${m.id}-${ov}`}
                                          type="button"
                                          onClick={() => {
                                            setSelectedSection(m.id);
                                            updateSection(m.id, { overlayMode: ov });
                                          }}
                                          className={`rounded-lg py-1 text-[9.5px] font-extrabold ${
                                            sec.overlayMode === ov
                                              ? "bg-[#112E4D] text-white"
                                              : "bg-[#F4F8FA] text-[#112E4D]"
                                          }`}
                                        >
                                          {ov === "inherit" ? "Scrim" : ov === "off" ? "Off" : "On"}
                                        </button>
                                      ))}
                                    </div>
                                    <label className="flex items-center justify-between rounded-lg bg-[#F4F8FA] px-2 py-1.5 text-[10px] font-bold text-[#112E4D]">
                                      <span>{isAr ? "لون التعتيم" : "Overlay Color"}</span>
                                      <input
                                        type="color"
                                        value={
                                          sec.overlayColor?.startsWith("#")
                                            ? sec.overlayColor
                                            : config.imageOverlayColor || "#0B1F35"
                                        }
                                        onChange={(e) => {
                                          setSelectedSection(m.id);
                                          updateSection(m.id, {
                                            overlayColor: e.target.value,
                                            overlayMode:
                                              sec.overlayMode === "off" ? "on" : sec.overlayMode,
                                          });
                                        }}
                                        className="h-5 w-6 cursor-pointer border-0 bg-transparent"
                                      />
                                    </label>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setSelectedSection(m.id);
                                        clearSectionEditing(m.id);
                                        notify(
                                          isAr
                                            ? `تم مسح تعديلات: ${m.nameAr}`
                                            : `Cleared editing: ${m.nameEn}`,
                                          "info",
                                        );
                                      }}
                                      className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#FEF3C7] py-2 text-[10px] font-extrabold text-[#92400E] transition hover:bg-[#FDE68A]"
                                    >
                                      <RotateCcw size={12} />
                                      {isAr ? "مسح التعديل" : "Clear Editing"}
                                    </button>
                                  </div>
                                ) : null}
                              </div>
                            );
                          })}
                        </div>
                      </CardBlock>

                      {/* Hero Slider Selector OR Layout Variant */}
                      <CardBlock
                        title={
                          selectedSection === "hero"
                            ? isAr
                              ? "تصميم الهيرو سلايدر"
                              : "Hero Slider Design"
                            : isAr
                              ? "تخطيط القسم"
                              : "Section Layout"
                        }
                      >
                        <div className="grid grid-cols-3 gap-2">
                          {(
                            [
                              {
                                id: "layout1",
                                num: "01",
                                labelAr: currentMeta.layouts.layout1.ar,
                                labelEn: currentMeta.layouts.layout1.en,
                              },
                              {
                                id: "layout2",
                                num: "02",
                                labelAr: currentMeta.layouts.layout2.ar,
                                labelEn: currentMeta.layouts.layout2.en,
                              },
                              {
                                id: "layout3",
                                num: "03",
                                labelAr: currentMeta.layouts.layout3.ar,
                                labelEn: currentMeta.layouts.layout3.en,
                              },
                            ] as const
                          ).map((opt) => {
                            const active = currentSec.layout === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => {
                                  updateSection(selectedSection, { layout: opt.id as LayoutVariant });
                                  if (selectedSection === "hero") {
                                    setHeroSlideTab(
                                      opt.id === "layout1"
                                        ? "slider1"
                                        : opt.id === "layout2"
                                          ? "slider2"
                                          : "slider3",
                                    );
                                  }
                                  notify(
                                    isAr ? `تم تفعيل ${opt.labelAr}` : `Switched to ${opt.labelEn}`,
                                    "success",
                                  );
                                }}
                                className={`rounded-xl px-2.5 py-2.5 text-start transition ${
                                  active
                                    ? "bg-[#112E4D] text-white shadow-md"
                                    : "bg-[#F4F8FA] text-[#112E4D] hover:bg-[#E7F2F5]"
                                }`}
                              >
                                <span
                                  className={`block font-mono text-[10px] font-black ${
                                    active ? "text-[#DFC388]" : "text-[#C5A86E]"
                                  }`}
                                >
                                  {opt.num}
                                </span>
                                <span className="mt-0.5 block truncate text-[11px] font-extrabold">
                                  {isAr ? opt.labelAr : opt.labelEn}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Pure Video Mode (Only on Hero Slider 01) */}
                        {selectedSection === "hero" ? (
                          <div className="space-y-2 pt-1">
                            <ToggleSwitch
                              checked={config.heroVideoEnabled}
                              onChange={(val) => {
                                updateGlobalStyle({ heroVideoEnabled: val });
                                notify(
                                  val
                                    ? isAr
                                      ? "تم تفعيل وضع الفيديو النقي للشريحة 01"
                                      : "Pure Video mode active on Slide 01"
                                    : isAr
                                      ? "تم التبديل لوضع الصور الفوتوغرافية"
                                      : "Switched to DSLR Photography mode",
                                  "info",
                                );
                              }}
                              label={isAr ? "استخدام فيديو خلفية في الشريحة 01" : "Use Pure Video on Slide 01"}
                              hint={isAr ? "بدلاً من الصورة بدون تداخل" : "Replaces Slide 01 photo cleanly"}
                            />
                            {/* Always-mounted Local Video Upload Input (works for Slider 01 & Slider 02!) */}
                            <input
                              ref={heroVideoFileRef}
                              type="file"
                              accept="video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov,.m4v"
                              className="hidden"
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                notify(
                                  isAr ? "جاري رفع الفيديو..." : "Uploading video...",
                                  "info",
                                );
                                try {
                                  const fd = new FormData();
                                  fd.append("file", file);
                                  const res = await fetch("/api/upload-video", {
                                    method: "POST",
                                    headers: { "X-Requested-With": "XMLHttpRequest" },
                                    credentials: "include",
                                    body: fd,
                                  });
                                  const data = await res.json();
                                  if (res.ok && data?.ok && typeof data.url === "string") {
                                    updateGlobalStyle({ heroVideoUrl: data.url });
                                    notify(
                                      isAr ? "تم رفع الفيديو وتطبيقه مباشرة" : "Video uploaded & applied live!",
                                      "success",
                                    );
                                  } else {
                                    notify(
                                      data?.error || (isAr ? "فشل رفع الفيديو" : "Video upload failed"),
                                      "alert",
                                    );
                                  }
                                } catch {
                                  notify(isAr ? "تعذر رفع الفيديو" : "Video upload error", "alert");
                                }
                                e.target.value = "";
                              }}
                            />
                            {config.heroVideoEnabled || currentSec.layout === "layout2" ? (
                              <div className="space-y-1.5 rounded-xl bg-[#F4F8FA] p-2.5 ring-1 ring-[#112E4D]/8">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="flex items-center gap-1.5 text-[10px] font-black text-[#112E4D]">
                                    <Film size={12} className="text-[#2E7F8C]" />
                                    {isAr
                                      ? "فيديو الهيرو (محلي / YouTube / Google Drive)"
                                      : "Hero Video (Local / YouTube / Drive)"}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => heroVideoFileRef.current?.click()}
                                    className="inline-flex items-center gap-1 rounded-md bg-[#112E4D] px-2 py-0.5 text-[9.5px] font-extrabold text-white hover:bg-[#1E4466]"
                                  >
                                    <Upload size={10} />
                                    <span>{isAr ? "رفع فيديو" : "Upload MP4"}</span>
                                  </button>
                                </div>
                                <input
                                  type="text"
                                  value={config.heroVideoUrl}
                                  onChange={(e) =>
                                    updateGlobalStyle({ heroVideoUrl: e.target.value })
                                  }
                                  placeholder="MP4, YouTube, or Google Drive link..."
                                  className="w-full rounded-lg bg-white px-2.5 py-1.5 text-[10.5px] font-semibold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                                  dir="ltr"
                                />
                              </div>
                            ) : null}

                            {/* SLIDER 03 GEOMETRIC SHAPE SELECTOR */}
                            {currentSec.layout === "layout3" ? (
                              <div className="space-y-1.5 rounded-xl bg-[#F4F8FA] p-2.5 ring-1 ring-[#112E4D]/8">
                                <span className="block text-[10.5px] font-black text-[#112E4D]">
                                  {isAr ? "شكل إطار الصورة (سلايدر 3)" : "Slider 03 Frame Shape"}
                                </span>
                                <div className="grid grid-cols-3 gap-1">
                                  {(
                                    [
                                      { id: "auto", ar: "تلقائي (3 أشكال)", en: "Auto (Mix)" },
                                      { id: "arch", ar: "قوس فاخر", en: "Arch" },
                                      { id: "diagonal", ar: "مائل عصري", en: "Diagonal" },
                                      { id: "organic", ar: "عضوي انسيابي", en: "Organic" },
                                      { id: "circle", ar: "دائري", en: "Circle" },
                                      { id: "hexagon", ar: "سداسي", en: "Hexagon" },
                                    ] as Array<{ id: HeroShapeStyle; ar: string; en: string }>
                                  ).map((sh) => (
                                    <button
                                      key={sh.id}
                                      type="button"
                                      onClick={() => updateGlobalStyle({ heroShapeStyle: sh.id })}
                                      className={`rounded-lg py-1.5 text-[10px] font-extrabold transition ${
                                        (config.heroShapeStyle ?? "auto") === sh.id
                                          ? "bg-[#112E4D] text-white"
                                          : "bg-white text-[#112E4D] hover:bg-[#E7F2F5]"
                                      }`}
                                    >
                                      {isAr ? sh.ar : sh.en}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            ) : null}

                            {/* HERO BUTTONS SHOW/HIDE & CUSTOM LINKS (ALL 3 SLIDERS) */}
                            <div className="space-y-2 rounded-xl bg-[#F4F8FA] p-2.5 ring-1 ring-[#112E4D]/8">
                              <span className="block text-[10.5px] font-black text-[#112E4D]">
                                {isAr
                                  ? "أزرار وروابط الهيرو (كل السلايدرات الـ 3)"
                                  : "Hero Buttons & Custom Links (All 3 Sliders)"}
                              </span>
                              <ToggleSwitch
                                checked={config.heroShowPrimaryBtn ?? true}
                                onChange={(val) => updateGlobalStyle({ heroShowPrimaryBtn: val })}
                                label={isAr ? "إظهار الزر الرئيسي" : "Show Primary Button"}
                              />
                              {(config.heroShowPrimaryBtn ?? true) ? (
                                <input
                                  type="text"
                                  value={config.heroPrimaryBtnUrl ?? ""}
                                  onChange={(e) =>
                                    updateGlobalStyle({ heroPrimaryBtnUrl: e.target.value })
                                  }
                                  placeholder={
                                    isAr ? "رابط الزر الرئيسي (اختياري)..." : "Primary button URL (optional)..."
                                  }
                                  dir="ltr"
                                  className="w-full rounded-lg bg-white px-2.5 py-1.5 text-[10.5px] font-medium text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                                />
                              ) : null}
                              <ToggleSwitch
                                checked={config.heroShowSecondaryBtn ?? true}
                                onChange={(val) => updateGlobalStyle({ heroShowSecondaryBtn: val })}
                                label={isAr ? "إظهار الزر الثانوي" : "Show Secondary Button"}
                              />
                              {(config.heroShowSecondaryBtn ?? true) ? (
                                <input
                                  type="text"
                                  value={config.heroSecondaryBtnUrl ?? ""}
                                  onChange={(e) =>
                                    updateGlobalStyle({ heroSecondaryBtnUrl: e.target.value })
                                  }
                                  placeholder={
                                    isAr ? "رابط الزر الثانوي (اختياري)..." : "Secondary button URL (optional)..."
                                  }
                                  dir="ltr"
                                  className="w-full rounded-lg bg-white px-2.5 py-1.5 text-[10.5px] font-medium text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                                />
                              ) : null}
                            </div>

                            {/* ALL 3 HERO SLIDER DESIGNS — TITLES, FONT SIZE & BACKGROUND IMAGES */}
                            <div className="space-y-2.5 rounded-xl bg-[#F4F8FA] p-2.5 ring-1 ring-[#112E4D]/8">
                              <div className="flex items-center justify-between gap-2">
                                <span className="flex items-center gap-1.5 text-[10.5px] font-black text-[#112E4D]">
                                  <Type size={12} className="text-[#2E7F8C]" />
                                  {isAr
                                    ? "عناوين وحجم خط وصور السلايدر (الـ 3 تصاميم)"
                                    : "Slider Big Titles, Font Size & Images (All 3)"}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    resetHeroSlides();
                                    updateGlobalStyle({ heroTitleScale: 100 });
                                    notify(
                                      isAr
                                        ? "تمت استعادة عناوين وصور السلايدر"
                                        : "Slider titles & images reset",
                                      "info",
                                    );
                                  }}
                                  className="text-[10px] font-bold text-[#DC2626] hover:underline"
                                >
                                  {isAr ? "استعادة" : "Reset"}
                                </button>
                              </div>

                              {/* Hero Slider Big Title Font Size Control (Desktop + Mobile) */}
                              <div className="space-y-2 rounded-lg bg-white p-2 ring-1 ring-[#112E4D]/10">
                                <div>
                                  <div className="mb-1 flex items-center justify-between text-[10px] font-extrabold text-[#112E4D]">
                                    <span>
                                      {isAr
                                        ? "حجم خط العنوان الكبير (ديسكتوب)"
                                        : "Slider Big Title Size (Desktop)"}
                                    </span>
                                    <div className="flex items-center gap-1.5">
                                      <span className="font-mono text-[#2E7F8C]">
                                        {config.heroTitleScale ?? 100}%
                                      </span>
                                      {(config.heroTitleScale ?? 100) !== 100 ? (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            updateGlobalStyle({ heroTitleScale: 100 })
                                          }
                                          className="text-[9.5px] font-bold text-[#DC2626] hover:underline"
                                        >
                                          100%
                                        </button>
                                      ) : null}
                                    </div>
                                  </div>
                                  <input
                                    type="range"
                                    min={40}
                                    max={160}
                                    step={2}
                                    value={config.heroTitleScale ?? 100}
                                    onChange={(e) =>
                                      updateGlobalStyle({
                                        heroTitleScale: Number(e.target.value),
                                      })
                                    }
                                    className="h-1.5 w-full accent-[#112E4D]"
                                  />
                                </div>
                                <div className="border-t border-[#112E4D]/8 pt-1.5">
                                  <div className="mb-1 flex items-center justify-between text-[10px] font-extrabold text-[#112E4D]">
                                    <span className="inline-flex items-center gap-1">
                                      <Smartphone size={10} className="text-[#2E7F8C]" />
                                      {isAr
                                        ? "حجم خط العنوان الكبير (موبايل)"
                                        : "Slider Big Title Size (Mobile)"}
                                    </span>
                                    <div className="flex items-center gap-1.5">
                                      <span className="font-mono text-[#2E7F8C]">
                                        {config.mobileHeroTitleScale ?? 100}%
                                      </span>
                                      {(config.mobileHeroTitleScale ?? 100) !== 100 ? (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            updateGlobalStyle({ mobileHeroTitleScale: 100 })
                                          }
                                          className="text-[9.5px] font-bold text-[#DC2626] hover:underline"
                                        >
                                          100%
                                        </button>
                                      ) : null}
                                    </div>
                                  </div>
                                  <input
                                    type="range"
                                    min={35}
                                    max={150}
                                    step={2}
                                    value={config.mobileHeroTitleScale ?? 100}
                                    onChange={(e) =>
                                      updateGlobalStyle({
                                        mobileHeroTitleScale: Number(e.target.value),
                                      })
                                    }
                                    className="h-1.5 w-full accent-[#2E7F8C]"
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-3 gap-1">
                                {(
                                  [
                                    { id: "slider1", ar: "سلايدر 1 (بارالاكس)", en: "Slider 1 (4)" },
                                    { id: "slider2", ar: "سلايدر 2 (فيديو)", en: "Slider 2 · Video" },
                                    { id: "slider3", ar: "سلايدر 3 (أشكال)", en: "Slider 3 · Shapes" },
                                  ] as const
                                ).map((st) => (
                                  <button
                                    key={st.id}
                                    type="button"
                                    onClick={() => setHeroSlideTab(st.id)}
                                    className={`rounded-lg py-1.5 text-[10px] font-extrabold transition ${
                                      heroSlideTab === st.id
                                        ? "bg-[#112E4D] text-white shadow-xs"
                                        : "bg-white text-[#4A657D] hover:text-[#112E4D]"
                                    }`}
                                  >
                                    {isAr ? st.ar : st.en}
                                  </button>
                                ))}
                              </div>

                              <input
                                ref={heroSlideFileRef}
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                  const target = heroSlideUploadTargetRef.current;
                                  if (!target) return;
                                  void handleUploadDataUrl(e, (url) => {
                                    if (target.mobile) {
                                      updateHeroSlideMobileImage(target.sliderKey, target.index, url);
                                    } else {
                                      updateHeroSlideImage(target.sliderKey, target.index, url);
                                    }
                                  });
                                }}
                              />

                              <div className="space-y-2">
                                {heroSlideTab === "slider2" ? (
                                  /* DEDICATED 1-SLIDE PURE VIDEO EDITOR (NO IMAGES — ONLY VIDEO UPLOAD + YOUTUBE/DRIVE LINK + HOOK TEXT!) */
                                  <div className="space-y-2.5 rounded-xl bg-white p-3 ring-1 ring-[#112E4D]/12">
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="flex items-center gap-1.5 text-[10.5px] font-black text-[#112E4D]">
                                        <Film size={13} className="text-[#2E7F8C]" />
                                        {isAr
                                          ? "فيديو الهيرو (شريحة واحدة · محلي / YouTube / Drive)"
                                          : "Single Video Hero (Local MP4 / YouTube / Drive)"}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => heroVideoFileRef.current?.click()}
                                        className="inline-flex items-center gap-1 rounded-md bg-[#112E4D] px-2.5 py-1 text-[10px] font-extrabold text-white transition hover:bg-[#1E4466]"
                                      >
                                        <Upload size={11} />
                                        <span>{isAr ? "رفع فيديو MP4" : "Upload Video"}</span>
                                      </button>
                                    </div>

                                    <div>
                                      <span className="mb-1 block text-[9.5px] font-extrabold text-[#5A758D]">
                                        {isAr
                                          ? "رابط الفيديو (YouTube أو Google Drive أو MP4)"
                                          : "Video Link (YouTube, Google Drive, or Direct MP4)"}
                                      </span>
                                      <input
                                        type="text"
                                        value={config.heroVideoUrl}
                                        onChange={(e) =>
                                          updateGlobalStyle({ heroVideoUrl: e.target.value })
                                        }
                                        placeholder="https://youtube.com/watch?v=... or Google Drive or /videos/souq-hero-cinema.mp4"
                                        dir="ltr"
                                        className="w-full rounded-lg bg-[#F4F8FA] px-2.5 py-1.5 text-[10.5px] font-semibold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10 focus:ring-[#2E7F8C]"
                                      />
                                    </div>

                                    <div className="space-y-1.5 border-t border-[#112E4D]/8 pt-2">
                                      <div>
                                        <div className="mb-0.5 flex items-center justify-between">
                                          <span className="text-[9.5px] font-extrabold text-[#5A758D]">
                                            {isAr ? "العنوان الكبير (Big Title)" : "Hero Hook Big Title"}
                                          </span>
                                          <button
                                            type="button"
                                            onClick={() => {
                                              const txt =
                                                (isAr
                                                  ? config.heroSlideTexts?.slider2?.[0]?.titleAr
                                                  : config.heroSlideTexts?.slider2?.[0]?.titleEn) ||
                                                (isAr
                                                  ? "أطلق متجرك / بدون برمجة."
                                                  : "Launch Your Store / Zero Code.");
                                              void navigator.clipboard.writeText(txt);
                                              notify(isAr ? "تم نسخ النص" : "Text copied!", "success");
                                            }}
                                            className="inline-flex items-center gap-1 rounded bg-[#F4F8FA] px-1.5 py-0.5 text-[9px] font-bold text-[#112E4D] hover:bg-[#E7F2F5]"
                                          >
                                            <Copy size={9} />
                                            <span>{isAr ? "نسخ" : "Copy"}</span>
                                          </button>
                                        </div>
                                        <input
                                          type="text"
                                          value={
                                            isAr
                                              ? (config.heroSlideTexts?.slider2?.[0]?.titleAr ?? "")
                                              : (config.heroSlideTexts?.slider2?.[0]?.titleEn ?? "")
                                          }
                                          onChange={(e) =>
                                            updateHeroSlideText(
                                              "slider2",
                                              0,
                                              isAr
                                                ? { titleAr: e.target.value }
                                                : { titleEn: e.target.value },
                                            )
                                          }
                                          placeholder={
                                            isAr
                                              ? "أطلق متجرك / بدون برمجة."
                                              : "Launch Your Store / Zero Code."
                                          }
                                          className="w-full rounded-md bg-[#F4F8FA] px-2.5 py-1.5 text-[11px] font-extrabold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10 focus:ring-[#2E7F8C]"
                                        />
                                      </div>
                                      <div>
                                        <span className="mb-0.5 block text-[9.5px] font-bold text-[#5A758D]">
                                          {isAr ? "النص الفرعي المختصر" : "Short Hook Subtitle"}
                                        </span>
                                        <input
                                          type="text"
                                          value={
                                            isAr
                                              ? (config.heroSlideTexts?.slider2?.[0]?.subtitleAr ?? "")
                                              : (config.heroSlideTexts?.slider2?.[0]?.subtitleEn ?? "")
                                          }
                                          onChange={(e) =>
                                            updateHeroSlideText(
                                              "slider2",
                                              0,
                                              isAr
                                                ? { subtitleAr: e.target.value }
                                                : { subtitleEn: e.target.value },
                                            )
                                          }
                                          placeholder={
                                            isAr
                                              ? "عمولة مبيعات 0% · مدى وأبل باي وتمارا جاهزة."
                                              : "0% Sales Commission · Mada, Apple Pay & Tamara ready."
                                          }
                                          className="w-full rounded-md bg-[#F4F8FA] px-2.5 py-1.5 text-[10.5px] font-medium text-[#112E4D] outline-none ring-1 ring-[#112E4D]/8 focus:ring-[#2E7F8C]"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                ) : (
                                  (
                                    config.heroSlides?.[heroSlideTab] ??
                                    DEFAULT_HERO_SLIDES[heroSlideTab]
                                  ).map((imgSrc, slideIdx) => {
                                  const slideText =
                                    config.heroSlideTexts?.[heroSlideTab]?.[slideIdx] ??
                                    DEFAULT_HERO_SLIDE_TEXTS[heroSlideTab]?.[slideIdx] ??
                                    {};
                                  const placeholder =
                                    HERO_SLIDE_PLACEHOLDERS[heroSlideTab]?.[slideIdx];
                                  const titleVal = isAr
                                    ? (slideText.titleAr ?? "")
                                    : (slideText.titleEn ?? "");
                                  const subVal = isAr
                                    ? (slideText.subtitleAr ?? "")
                                    : (slideText.subtitleEn ?? "");
                                  return (
                                    <div
                                      key={`${heroSlideTab}-slide-${slideIdx}`}
                                      className="space-y-2 rounded-xl bg-white p-2.5 ring-1 ring-[#112E4D]/10"
                                    >
                                      <div className="flex items-center gap-2">
                                        <div className="h-11 w-14 shrink-0 overflow-hidden rounded-lg bg-[#E9F1F5] ring-1 ring-[#112E4D]/10">
                                          {imgSrc ? (
                                            /* eslint-disable-next-line @next/next/no-img-element */
                                            <img
                                              src={imgSrc}
                                              alt={`Slide ${slideIdx + 1}`}
                                              className="h-full w-full object-cover"
                                            />
                                          ) : (
                                            <div className="flex h-full w-full items-center justify-center text-[9px] font-bold text-[#5A758D]">
                                              {isAr ? "لون" : "Color"}
                                            </div>
                                          )}
                                        </div>
                                        <div className="min-w-0 flex-1 space-y-1">
                                          <div className="flex items-center justify-between gap-1">
                                            <span className="text-[10px] font-black text-[#112E4D]">
                                              {isAr
                                                ? `شريحة 0${slideIdx + 1}`
                                                : `Slide 0${slideIdx + 1}`}
                                            </span>
                                            <div className="flex items-center gap-1">
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  heroSlideUploadTargetRef.current = {
                                                    sliderKey: heroSlideTab,
                                                    index: slideIdx,
                                                  };
                                                  heroSlideFileRef.current?.click();
                                                }}
                                                className="inline-flex items-center gap-1 rounded-md bg-[#112E4D] px-2 py-0.5 text-[9.5px] font-extrabold text-white transition hover:bg-[#1E4466]"
                                              >
                                                <Upload size={10} />
                                                <span>{isAr ? "رفع صورة" : "Upload"}</span>
                                              </button>
                                              {imgSrc ? (
                                                <button
                                                  type="button"
                                                  onClick={() =>
                                                    updateHeroSlideImage(
                                                      heroSlideTab,
                                                      slideIdx,
                                                      "",
                                                    )
                                                  }
                                                  className="rounded-md bg-rose-50 px-1.5 py-0.5 text-[9.5px] font-bold text-rose-600 hover:bg-rose-100"
                                                  title={isAr ? "مسح / افتراضي" : "Clear / Default"}
                                                >
                                                  ×
                                                </button>
                                              ) : null}
                                            </div>
                                          </div>
                                          <input
                                            type="text"
                                            value={imgSrc}
                                            onChange={(e) =>
                                              updateHeroSlideImage(
                                                heroSlideTab,
                                                slideIdx,
                                                e.target.value,
                                              )
                                            }
                                            placeholder={
                                              isAr
                                                ? "رابط صورة الخلفية (ديسكتوب)..."
                                                : "Desktop image URL..."
                                            }
                                            dir="ltr"
                                            className="w-full rounded-md bg-[#F4F8FA] px-2 py-1 text-[10px] font-medium text-[#112E4D] outline-none ring-1 ring-[#112E4D]/8"
                                          />
                                        </div>
                                      </div>

                                      {/* Dedicated Mobile Device Image (< 768px) */}
                                      <div className="space-y-1 rounded-lg bg-[#F4F8FA] p-1.5">
                                        <div className="flex items-center justify-between gap-1">
                                          <span className="inline-flex items-center gap-1 text-[9.5px] font-extrabold text-[#2E7F8C]">
                                            <Smartphone size={10} />
                                            {isAr ? "صورة الموبايل (اختياري)" : "Mobile Image (Phone)"}
                                          </span>
                                          <div className="flex items-center gap-1">
                                            <button
                                              type="button"
                                              onClick={() => {
                                                heroSlideUploadTargetRef.current = {
                                                  sliderKey: heroSlideTab,
                                                  index: slideIdx,
                                                  mobile: true,
                                                };
                                                heroSlideFileRef.current?.click();
                                              }}
                                              className="inline-flex items-center gap-1 rounded-md bg-[#2E7F8C] px-2 py-0.5 text-[9.5px] font-extrabold text-white hover:bg-[#1E5E6A]"
                                            >
                                              <Upload size={9} />
                                              <span>{isAr ? "رفع موبايل" : "Mobile Upload"}</span>
                                            </button>
                                            {config.heroSlidesMobile?.[heroSlideTab]?.[slideIdx] ? (
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  updateHeroSlideMobileImage(
                                                    heroSlideTab,
                                                    slideIdx,
                                                    "",
                                                  )
                                                }
                                                className="rounded-md bg-rose-50 px-1.5 py-0.5 text-[9.5px] font-bold text-rose-600"
                                              >
                                                ×
                                              </button>
                                            ) : null}
                                          </div>
                                        </div>
                                        <input
                                          type="text"
                                          value={
                                            config.heroSlidesMobile?.[heroSlideTab]?.[slideIdx] ?? ""
                                          }
                                          onChange={(e) =>
                                            updateHeroSlideMobileImage(
                                              heroSlideTab,
                                              slideIdx,
                                              e.target.value,
                                            )
                                          }
                                          placeholder={
                                            isAr
                                              ? "رابط صورة الموبايل (أو اتركه فارغاً لاستخدام صورة الديسكتوب)"
                                              : "Mobile image URL (optional, else uses desktop)"
                                          }
                                          dir="ltr"
                                          className="w-full rounded-md bg-white px-2 py-1 text-[10px] font-medium text-[#112E4D] outline-none ring-1 ring-[#112E4D]/8"
                                        />
                                      </div>

                                      {/* Big Title + Subtitle inputs for this slide */}
                                      <div className="space-y-1.5 border-t border-[#112E4D]/8 pt-2">
                                        <div>
                                          <div className="mb-0.5 flex items-center justify-between">
                                            <span className="text-[9.5px] font-extrabold text-[#5A758D]">
                                              {isAr
                                                ? "العنوان الكبير (Big Title)"
                                                : "Big Title"}
                                            </span>
                                            <button
                                              type="button"
                                              onClick={() => {
                                                const txt =
                                                  titleVal ||
                                                  (placeholder
                                                    ? isAr
                                                      ? placeholder.titleAr
                                                      : placeholder.titleEn
                                                    : "");
                                                if (txt) {
                                                  void navigator.clipboard.writeText(txt);
                                                  notify(isAr ? "تم نسخ العنوان" : "Title copied!", "success");
                                                }
                                              }}
                                              className="inline-flex items-center gap-1 rounded bg-[#F4F8FA] px-1.5 py-0.5 text-[9px] font-bold text-[#112E4D] hover:bg-[#E7F2F5]"
                                            >
                                              <Copy size={9} />
                                              <span>{isAr ? "نسخ" : "Copy"}</span>
                                            </button>
                                          </div>
                                          <input
                                            type="text"
                                            value={titleVal}
                                            onChange={(e) =>
                                              updateHeroSlideText(
                                                heroSlideTab,
                                                slideIdx,
                                                isAr
                                                  ? { titleAr: e.target.value }
                                                  : { titleEn: e.target.value },
                                              )
                                            }
                                            placeholder={
                                              placeholder
                                                ? isAr
                                                  ? placeholder.titleAr
                                                  : placeholder.titleEn
                                                : isAr
                                                  ? "العنوان الكبير..."
                                                  : "Big title..."
                                            }
                                            className="w-full rounded-md bg-[#F4F8FA] px-2 py-1.5 text-[11px] font-extrabold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10 focus:ring-[#2E7F8C]"
                                          />
                                        </div>
                                        <div>
                                          <span className="mb-0.5 block text-[9.5px] font-bold text-[#5A758D]">
                                            {isAr ? "العنوان الفرعي / الوصف" : "Subtitle / Tagline"}
                                          </span>
                                          <input
                                            type="text"
                                            value={subVal}
                                            onChange={(e) =>
                                              updateHeroSlideText(
                                                heroSlideTab,
                                                slideIdx,
                                                isAr
                                                  ? { subtitleAr: e.target.value }
                                                  : { subtitleEn: e.target.value },
                                              )
                                            }
                                            placeholder={
                                              placeholder
                                                ? isAr
                                                  ? placeholder.subtitleAr
                                                  : placeholder.subtitleEn
                                                : isAr
                                                  ? "وصف الشريحة..."
                                                  : "Slide subtitle..."
                                            }
                                            className="w-full rounded-md bg-[#F4F8FA] px-2 py-1 text-[10.5px] font-medium text-[#112E4D] outline-none ring-1 ring-[#112E4D]/8 focus:ring-[#2E7F8C]"
                                          />
                                        </div>
                                      </div>
                                    </div>
                                  );
                                })
                                )}
                              </div>
                            </div>
                          </div>
                        ) : null}
                      </CardBlock>

                      {/* Section Alignment & Spacing */}
                      <CardBlock title={isAr ? "المحاذاة والمسافات" : "Alignment & Spacing"}>
                        <div className="space-y-2.5">
                          <div>
                            <span className="mb-1.5 block text-[10.5px] font-bold text-[#5A758D]">
                              {isAr ? "محاذاة محتوى القسم" : "Section Alignment"}
                            </span>
                            <div className="grid grid-cols-4 gap-1.5">
                              {(
                                [
                                  { id: "inherit", labelAr: "تلقائي", labelEn: "Auto" },
                                  { id: "start", labelAr: "بداية", labelEn: "Start" },
                                  { id: "center", labelAr: "وسط", labelEn: "Center" },
                                  { id: "end", labelAr: "نهاية", labelEn: "End" },
                                ] as const
                              ).map((a) => (
                                <button
                                  key={a.id}
                                  type="button"
                                  onClick={() =>
                                    updateSection(selectedSection, { align: a.id as ContentAlign })
                                  }
                                  className={`rounded-xl py-1.5 text-[11px] font-extrabold transition ${
                                    currentSec.align === a.id
                                      ? "bg-[#112E4D] text-white"
                                      : "bg-[#F4F8FA] text-[#112E4D] hover:bg-[#E7F2F5]"
                                  }`}
                                >
                                  {isAr ? a.labelAr : a.labelEn}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <span className="mb-1.5 block text-[10.5px] font-bold text-[#5A758D]">
                              {isAr ? "تباعد القسم (Padding)" : "Section Spacing"}
                            </span>
                            <div className="grid grid-cols-3 gap-1.5">
                              {(
                                [
                                  { id: "compact", labelAr: "مضغوط", labelEn: "Compact" },
                                  { id: "normal", labelAr: "متوازن", labelEn: "Normal" },
                                  { id: "spacious", labelAr: "واسع", labelEn: "Spacious" },
                                ] as const
                              ).map((sp) => (
                                <button
                                  key={sp.id}
                                  type="button"
                                  onClick={() =>
                                    updateSection(selectedSection, {
                                      spacing: sp.id as SectionSpacing,
                                    })
                                  }
                                  className={`rounded-xl py-1.5 text-[11px] font-extrabold transition ${
                                    currentSec.spacing === sp.id
                                      ? "bg-[#112E4D] text-white"
                                      : "bg-[#F4F8FA] text-[#112E4D] hover:bg-[#E7F2F5]"
                                  }`}
                                >
                                  {isAr ? sp.labelAr : sp.labelEn}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardBlock>

                      {/* Section Background + Colors + Shadow + Radius (expand via Style toggle) */}
                      <CardBlock
                        title={
                          isAr
                            ? "تنسيق القسم (خلفية / ظل / استدارة)"
                            : "Section Style (BG / Shadow / Radius)"
                        }
                        badge={isAr ? "مباشر" : "Live"}
                        collapsible
                        expanded={sectionStyleExpanded}
                        onToggle={() => setSectionStyleExpanded((v) => !v)}
                        action={
                          <button
                            type="button"
                            onClick={() =>
                              updateSection(selectedSection, {
                                bgColor: "",
                                bgImage: "",
                                textColor: "",
                                accentColor: "",
                                cardBg: "",
                                cardText: "",
                                iconColor: "",
                                buttonBg: "",
                                buttonText: "",
                                shadowMode: "inherit",
                                shadowColor: "#0B1F35",
                                roundedMode: "inherit",
                                borderRadiusPx: 24,
                                overlayMode: "inherit",
                              })
                            }
                            className="text-[10.5px] font-bold text-[#2E7F8C] hover:underline"
                          >
                            {isAr ? "مسح" : "Clear"}
                          </button>
                        }
                      >
                        {/* Solid Swatches + Native Picker */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          {QUICK_BG_SWATCHES.map((swatch, idx) => (
                            <button
                              key={`bg-sw-${idx}`}
                              type="button"
                              onClick={() => updateSection(selectedSection, { bgColor: swatch })}
                              className={`h-7 w-7 rounded-full ring-1 ring-[#112E4D]/15 transition hover:scale-110 ${
                                currentSec.bgColor === swatch ? "ring-2 ring-[#C5A86E] ring-offset-1" : ""
                              }`}
                              style={{
                                background:
                                  swatch ||
                                  "linear-gradient(135deg, #FFFFFF 50%, #7CC8CE 50%)",
                              }}
                              title={swatch || (isAr ? "افتراضي" : "Default")}
                            />
                          ))}
                          <label className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#F4F8FA] px-2.5 py-1 text-[10.5px] font-bold text-[#112E4D] hover:bg-[#E7F2F5]">
                            <input
                              type="color"
                              value={
                                currentSec.bgColor?.startsWith("#") ? currentSec.bgColor : "#112E4D"
                              }
                              onChange={(e) =>
                                updateSection(selectedSection, { bgColor: e.target.value })
                              }
                              className="h-3.5 w-3.5 cursor-pointer border-0 bg-transparent p-0"
                            />
                            <span>{isAr ? "اختر" : "Pick"}</span>
                          </label>
                        </div>

                        {/* Gradient Presets + Custom Dual Gradient */}
                        <div className="rounded-xl bg-[#F4F8FA] p-2.5">
                          <div className="mb-2 flex items-center justify-between">
                            <span className="text-[10.5px] font-extrabold text-[#112E4D]">
                              {isAr ? "تدرجات لونية جاهزة" : "Gradient Presets"}
                            </span>
                            <span className="font-mono text-[10px] font-bold text-[#5A758D]">
                              {gradAngle}°
                            </span>
                          </div>
                          <div className="grid grid-cols-6 gap-1.5">
                            {GRADIENT_PRESETS.map((g) => (
                              <button
                                key={g.id}
                                type="button"
                                onClick={() => updateSection(selectedSection, { bgColor: g.value })}
                                className="h-6 rounded-full ring-1 ring-[#112E4D]/10 transition hover:scale-105"
                                style={{ background: g.value }}
                                title={isAr ? g.labelAr : g.labelEn}
                              />
                            ))}
                          </div>
                          <div className="mt-2.5 flex items-center gap-2">
                            <input
                              type="color"
                              value={gradC1}
                              onChange={(e) => {
                                setGradC1(e.target.value);
                                updateSection(selectedSection, {
                                  bgColor: buildGradientCss(e.target.value, gradC2, gradAngle),
                                });
                              }}
                              className="h-6 w-8 cursor-pointer rounded border-0 bg-transparent"
                            />
                            <input
                              type="color"
                              value={gradC2}
                              onChange={(e) => {
                                setGradC2(e.target.value);
                                updateSection(selectedSection, {
                                  bgColor: buildGradientCss(gradC1, e.target.value, gradAngle),
                                });
                              }}
                              className="h-6 w-8 cursor-pointer rounded border-0 bg-transparent"
                            />
                            <input
                              type="range"
                              min={0}
                              max={360}
                              value={gradAngle}
                              onChange={(e) => {
                                const ang = Number(e.target.value);
                                setGradAngle(ang);
                                updateSection(selectedSection, {
                                  bgColor: buildGradientCss(gradC1, gradC2, ang),
                                });
                              }}
                              className="h-1.5 flex-1 accent-[#112E4D]"
                            />
                          </div>
                        </div>

                        {/* Section Background Image + Size (Cover/Contain/Auto) + Position + Repeat */}
                        <div className="space-y-2 rounded-xl bg-[#F4F8FA] p-2.5">
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1.5 text-[10.5px] font-extrabold text-[#112E4D]">
                              <ImageIcon size={12} />
                              {isAr ? "صورة خلفية القسم" : "Background Image"}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => secImgFileRef.current?.click()}
                                className="inline-flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-[10px] font-extrabold text-[#112E4D] shadow-xs hover:bg-[#112E4D] hover:text-white"
                              >
                                <Upload size={11} />
                                {isAr ? "رفع" : "Upload"}
                              </button>
                              {currentSec.bgImage ? (
                                <button
                                  type="button"
                                  onClick={() => updateSection(selectedSection, { bgImage: "" })}
                                  className="text-[10px] font-bold text-[#DC2626]"
                                >
                                  {isAr ? "حذف" : "Clear"}
                                </button>
                              ) : null}
                            </div>
                          </div>

                          <input
                            ref={secImgFileRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleUploadDataUrl(e, (url) =>
                                updateSection(selectedSection, { bgImage: url }),
                              )
                            }
                          />

                          {/* Quick Curated Real Photos */}
                          <div className="grid grid-cols-6 gap-1.5">
                            {CURATED_IMAGES.map((img) => (
                              <button
                                key={img.id}
                                type="button"
                                onClick={() => {
                                  updateSection(selectedSection, {
                                    bgImage: img.src,
                                  });
                                  notify(
                                    isAr ? `تم تطبيق خلفية: ${img.labelAr}` : `Background set: ${img.labelEn}`,
                                    "success",
                                  );
                                }}
                                title={isAr ? img.labelAr : img.labelEn}
                                className={`relative aspect-square overflow-hidden rounded-lg ring-1 transition hover:scale-105 ${
                                  currentSec.bgImage === img.src
                                    ? "ring-2 ring-[#C5A86E]"
                                    : "ring-[#112E4D]/15"
                                }`}
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={img.src}
                                  alt={img.labelEn}
                                  className="h-full w-full object-cover"
                                />
                              </button>
                            ))}
                          </div>

                          <input
                            type="text"
                            value={currentSec.bgImage}
                            onChange={(e) =>
                              updateSection(selectedSection, { bgImage: e.target.value })
                            }
                            placeholder={isAr ? "أو الصق رابط الصورة (ديسكتوب)..." : "Or paste Desktop image URL..."}
                            dir="ltr"
                            className="w-full rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                          />

                          {/* Mobile-Only Section BG Image (<768px) */}
                          <div className="space-y-1.5 rounded-lg bg-white p-2 ring-1 ring-[#112E4D]/8">
                            <div className="flex items-center justify-between">
                              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#2E7F8C]">
                                <Smartphone size={11} />
                                {isAr ? "صورة خلفية الموبايل فقط" : "Mobile Background Image (Phone)"}
                              </span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => secMobileImgFileRef.current?.click()}
                                  className="inline-flex items-center gap-1 rounded-md bg-[#2E7F8C] px-2 py-0.5 text-[9.5px] font-extrabold text-white"
                                >
                                  <Upload size={10} />
                                  {isAr ? "رفع" : "Upload"}
                                </button>
                                {currentSec.mobileBgImage ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateSection(selectedSection, { mobileBgImage: "" })
                                    }
                                    className="text-[10px] font-bold text-[#DC2626]"
                                  >
                                    {isAr ? "حذف" : "Clear"}
                                  </button>
                                ) : null}
                              </div>
                            </div>
                            <input
                              ref={secMobileImgFileRef}
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleUploadDataUrl(e, (url) =>
                                  updateSection(selectedSection, { mobileBgImage: url }),
                                )
                              }
                            />
                            <input
                              type="text"
                              value={currentSec.mobileBgImage ?? ""}
                              onChange={(e) =>
                                updateSection(selectedSection, { mobileBgImage: e.target.value })
                              }
                              placeholder={
                                isAr
                                  ? "رابط صورة الموبايل (اختياري)..."
                                  : "Mobile BG image URL (optional)..."
                              }
                              dir="ltr"
                              className="w-full rounded-md bg-[#F4F8FA] px-2 py-1 text-[10px] font-medium text-[#112E4D] outline-none ring-1 ring-[#112E4D]/8"
                            />
                          </div>

                          {/* BG Size / Position / Repeat */}
                          <div className="grid grid-cols-3 gap-1.5 pt-1">
                            <div>
                              <span className="mb-1 block text-[9.5px] font-bold text-[#5A758D]">
                                {isAr ? "الحجم" : "BG Size"}
                              </span>
                              <select
                                value={currentSec.bgImageSize}
                                onChange={(e) =>
                                  updateSection(selectedSection, {
                                    bgImageSize: e.target.value as BgImageSize,
                                  })
                                }
                                className="w-full rounded-lg bg-white px-2 py-1 text-[10.5px] font-bold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                              >
                                <option value="cover">Cover</option>
                                <option value="contain">Contain</option>
                                <option value="auto">Auto</option>
                              </select>
                            </div>
                            <div>
                              <span className="mb-1 block text-[9.5px] font-bold text-[#5A758D]">
                                {isAr ? "الموضع" : "Position"}
                              </span>
                              <select
                                value={currentSec.bgImagePosition}
                                onChange={(e) =>
                                  updateSection(selectedSection, {
                                    bgImagePosition: e.target.value as BgImagePosition,
                                  })
                                }
                                className="w-full rounded-lg bg-white px-2 py-1 text-[10.5px] font-bold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                              >
                                <option value="center">Center</option>
                                <option value="top">Top</option>
                                <option value="bottom">Bottom</option>
                              </select>
                            </div>
                            <div>
                              <span className="mb-1 block text-[9.5px] font-bold text-[#5A758D]">
                                {isAr ? "التكرار" : "Repeat"}
                              </span>
                              <select
                                value={currentSec.bgImageRepeat}
                                onChange={(e) =>
                                  updateSection(selectedSection, {
                                    bgImageRepeat: e.target.value as BgImageRepeat,
                                  })
                                }
                                className="w-full rounded-lg bg-white px-2 py-1 text-[10.5px] font-bold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                              >
                                <option value="no-repeat">No Repeat</option>
                                <option value="repeat">Repeat</option>
                              </select>
                            </div>
                          </div>
                        </div>

                        {/* Text Color + Accent + Overlay + Shadow + Radius */}
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex items-center justify-between rounded-xl bg-[#F4F8FA] px-2.5 py-2 text-[11px] font-bold text-[#112E4D]">
                            <label className="flex flex-1 cursor-pointer items-center justify-between gap-1">
                              <span>{isAr ? "لون النص" : "Text Color"}</span>
                              <input
                                type="color"
                                value={currentSec.textColor || "#0B1F35"}
                                onChange={(e) =>
                                  updateSection(selectedSection, { textColor: e.target.value })
                                }
                                className="h-5 w-6 cursor-pointer border-0 bg-transparent"
                              />
                            </label>
                            {currentSec.textColor ? (
                              <button
                                type="button"
                                onClick={() => updateSection(selectedSection, { textColor: "" })}
                                className="ms-1 text-[9.5px] font-bold text-[#DC2626]"
                                title={isAr ? "مسح" : "Clear"}
                              >
                                ×
                              </button>
                            ) : null}
                          </div>
                          <div className="flex items-center justify-between rounded-xl bg-[#F4F8FA] px-2.5 py-2 text-[11px] font-bold text-[#112E4D]">
                            <label className="flex flex-1 cursor-pointer items-center justify-between gap-1">
                              <span>{isAr ? "لون التمييز" : "Accent"}</span>
                              <input
                                type="color"
                                value={currentSec.accentColor || "#7CC8CE"}
                                onChange={(e) =>
                                  updateSection(selectedSection, { accentColor: e.target.value })
                                }
                                className="h-5 w-6 cursor-pointer border-0 bg-transparent"
                              />
                            </label>
                            {currentSec.accentColor ? (
                              <button
                                type="button"
                                onClick={() => updateSection(selectedSection, { accentColor: "" })}
                                className="ms-1 text-[9.5px] font-bold text-[#DC2626]"
                                title={isAr ? "مسح" : "Clear"}
                              >
                                ×
                              </button>
                            ) : null}
                          </div>
                        </div>

                        {/* Inner cards: Card BG / Card Text / Icon / Button */}
                        <div className="space-y-2 rounded-xl bg-[#F4F8FA] p-2.5">
                          <span className="block text-[10.5px] font-extrabold text-[#112E4D]">
                            {isAr
                              ? "بطاقات داخلية · نص · أيقونة · زر"
                              : "Inner Cards · Text · Icon · Button"}
                          </span>
                          <div className="grid grid-cols-2 gap-2">
                            {(
                              [
                                {
                                  key: "cardBg" as const,
                                  labelAr: "خلفية البطاقة",
                                  labelEn: "Card BG",
                                  fallback: "#FFFFFF",
                                },
                                {
                                  key: "cardText" as const,
                                  labelAr: "نص البطاقة",
                                  labelEn: "Card Text",
                                  fallback: "#0B1F35",
                                },
                                {
                                  key: "iconColor" as const,
                                  labelAr: "لون الأيقونة",
                                  labelEn: "Icon Color",
                                  fallback: "#7CC8CE",
                                },
                                {
                                  key: "buttonBg" as const,
                                  labelAr: "خلفية الزر",
                                  labelEn: "Button BG",
                                  fallback: "#112E4D",
                                },
                                {
                                  key: "buttonText" as const,
                                  labelAr: "نص الزر",
                                  labelEn: "Button Text",
                                  fallback: "#FFFFFF",
                                },
                              ] as const
                            ).map((row) => (
                              <div
                                key={row.key}
                                className="flex items-center justify-between rounded-lg bg-white px-2 py-1.5 text-[10.5px] font-bold text-[#112E4D] ring-1 ring-[#112E4D]/10"
                              >
                                <label className="flex flex-1 cursor-pointer items-center justify-between gap-1">
                                  <span>{isAr ? row.labelAr : row.labelEn}</span>
                                  <input
                                    type="color"
                                    value={
                                      currentSec[row.key]?.startsWith("#")
                                        ? currentSec[row.key]
                                        : row.fallback
                                    }
                                    onChange={(e) =>
                                      updateSection(selectedSection, { [row.key]: e.target.value })
                                    }
                                    className="h-5 w-6 cursor-pointer border-0 bg-transparent"
                                  />
                                </label>
                                {currentSec[row.key] ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateSection(selectedSection, { [row.key]: "" })
                                    }
                                    className="ms-1 text-[9.5px] font-bold text-[#DC2626]"
                                  >
                                    ×
                                  </button>
                                ) : null}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2 rounded-xl bg-[#F4F8FA] p-2.5 ring-1 ring-[#C5A86E]/30">
                          <span className="block text-[10.5px] font-extrabold text-[#112E4D]">
                            {isAr ? "تعتيم الصور (Overlay / Scrim)" : "Image Overlay (Scrim)"}
                          </span>
                          <p className="text-[10px] font-medium leading-relaxed text-[#5A758D]">
                            {isAr
                              ? "للبطاقات والصور داخل هذا القسم: تشغيل / إيقاف وتغيير لون التعتيم."
                              : "For cards & images in this section: on/off and overlay tint color."}
                          </p>
                          <div className="grid grid-cols-3 gap-1.5">
                            {(["inherit", "off", "on"] as const).map((ov) => (
                              <button
                                key={`ov-${ov}`}
                                type="button"
                                onClick={() =>
                                  updateSection(selectedSection, { overlayMode: ov })
                                }
                                className={`rounded-xl py-1.5 text-[10.5px] font-extrabold transition ${
                                  currentSec.overlayMode === ov
                                    ? "bg-[#112E4D] text-white"
                                    : "bg-white text-[#112E4D]"
                                }`}
                              >
                                {ov === "inherit"
                                  ? isAr
                                    ? "تلقائي"
                                    : "Auto"
                                  : ov === "off"
                                    ? isAr
                                      ? "إيقاف"
                                      : "Off"
                                    : isAr
                                      ? "تشغيل"
                                      : "On"}
                              </button>
                            ))}
                          </div>
                          <label className="flex cursor-pointer items-center justify-between rounded-xl bg-white px-2.5 py-1.5 text-[10.5px] font-bold text-[#112E4D]">
                            <span>{isAr ? "لون التعتيم" : "Overlay Color"}</span>
                            <input
                              type="color"
                              value={
                                currentSec.overlayColor?.startsWith("#")
                                  ? currentSec.overlayColor
                                  : config.imageOverlayColor || "#0B1F35"
                              }
                              onChange={(e) =>
                                updateSection(selectedSection, {
                                  overlayColor: e.target.value,
                                  overlayMode:
                                    currentSec.overlayMode === "off"
                                      ? "on"
                                      : currentSec.overlayMode,
                                })
                              }
                              className="h-5 w-7 cursor-pointer border-0 bg-transparent"
                            />
                          </label>
                          {currentSec.overlayColor ? (
                            <button
                              type="button"
                              onClick={() =>
                                updateSection(selectedSection, { overlayColor: "" })
                              }
                              className="w-full rounded-lg bg-white py-1 text-[9.5px] font-bold text-[#DC2626]"
                            >
                              {isAr ? "استخدام اللون العام" : "Use global overlay color"}
                            </button>
                          ) : null}
                        </div>

                        {/* Per-Section Shadow Mode + Shadow Color */}
                        <div className="space-y-2 rounded-xl bg-[#F4F8FA] p-2.5">
                          <span className="block text-[10.5px] font-extrabold text-[#112E4D]">
                            {isAr ? "ظلال بطاقات القسم" : "Section Card Shadow"}
                          </span>
                          <div className="grid grid-cols-3 gap-1.5">
                            {(["inherit", "off", "custom"] as const).map((sm) => (
                              <button
                                key={`sec-sh-${sm}`}
                                type="button"
                                onClick={() => updateSection(selectedSection, { shadowMode: sm })}
                                className={`rounded-lg py-1.5 text-[10px] font-extrabold transition ${
                                  currentSec.shadowMode === sm
                                    ? "bg-[#112E4D] text-white"
                                    : "bg-white text-[#112E4D]"
                                }`}
                              >
                                {sm === "inherit"
                                  ? isAr
                                    ? "تلقائي"
                                    : "Auto"
                                  : sm === "off"
                                    ? isAr
                                      ? "بدون ظل"
                                      : "Shadow Off"
                                    : isAr
                                      ? "لون مخصص"
                                      : "Custom"}
                              </button>
                            ))}
                          </div>
                          {currentSec.shadowMode === "custom" ? (
                            <label className="flex cursor-pointer items-center justify-between rounded-lg bg-white px-2.5 py-1.5 text-[10.5px] font-bold text-[#112E4D]">
                              <span>{isAr ? "لون الظل" : "Shadow Color"}</span>
                              <input
                                type="color"
                                value={currentSec.shadowColor || "#0B1F35"}
                                onChange={(e) =>
                                  updateSection(selectedSection, { shadowColor: e.target.value })
                                }
                                className="h-5 w-7 cursor-pointer border-0 bg-transparent"
                              />
                            </label>
                          ) : null}
                        </div>

                        {/* Per-Section Border Radius (Corners) */}
                        <div className="space-y-2 rounded-xl bg-[#F4F8FA] p-2.5">
                          <span className="block text-[10.5px] font-extrabold text-[#112E4D]">
                            {isAr ? "استدارة حواف بطاقات القسم" : "Section Border Radius"}
                          </span>
                          <div className="grid grid-cols-3 gap-1.5">
                            {(["inherit", "off", "custom"] as const).map((rm) => (
                              <button
                                key={`sec-rad-${rm}`}
                                type="button"
                                onClick={() => updateSection(selectedSection, { roundedMode: rm })}
                                className={`rounded-lg py-1.5 text-[10px] font-extrabold transition ${
                                  currentSec.roundedMode === rm
                                    ? "bg-[#112E4D] text-white"
                                    : "bg-white text-[#112E4D]"
                                }`}
                              >
                                {rm === "inherit"
                                  ? isAr
                                    ? "تلقائي"
                                    : "Auto"
                                  : rm === "off"
                                    ? isAr
                                      ? "حاد 0px"
                                      : "Sharp 0px"
                                    : isAr
                                      ? "مخصص"
                                      : "Custom"}
                              </button>
                            ))}
                          </div>
                          {currentSec.roundedMode === "custom" ? (
                            <div>
                              <div className="mb-1 flex justify-between text-[10px] font-bold text-[#5A758D]">
                                <span>{isAr ? "درجة الاستدارة" : "Radius"}</span>
                                <span className="font-mono">{currentSec.borderRadiusPx}px</span>
                              </div>
                              <input
                                type="range"
                                min={0}
                                max={40}
                                value={currentSec.borderRadiusPx}
                                onChange={(e) =>
                                  updateSection(selectedSection, {
                                    borderRadiusPx: Number(e.target.value),
                                  })
                                }
                                className="h-1.5 w-full accent-[#112E4D]"
                              />
                            </div>
                          ) : null}
                        </div>
                      </CardBlock>

                      {/* Section Copy Override + Custom Items + Pricing Editor */}
                      <CardBlock
                        title={isAr ? "تعديل نصوص وعناصر القسم" : "Section Content"}
                        action={
                          <button
                            type="button"
                            onClick={() => {
                              resetSection(selectedSection);
                              notify(isAr ? "تمت استعادة القسم" : "Section reset", "info");
                            }}
                            className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#DC2626] hover:underline"
                          >
                            <RotateCcw size={11} />
                            {isAr ? "استعادة" : "Reset"}
                          </button>
                        }
                      >
                        <div className="space-y-2">
                          <input
                            type="text"
                            value={currentSec.customTitle}
                            onChange={(e) =>
                              updateSection(selectedSection, { customTitle: e.target.value })
                            }
                            placeholder={isAr ? "عنوان مخصص للقسم (اختياري)" : "Custom section title (optional)"}
                            className="w-full rounded-xl bg-[#F4F8FA] px-3 py-2 text-xs font-semibold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/8 focus:ring-[#7CC8CE]"
                          />
                          <textarea
                            rows={2}
                            value={currentSec.customSubtitle}
                            onChange={(e) =>
                              updateSection(selectedSection, { customSubtitle: e.target.value })
                            }
                            placeholder={isAr ? "وصف مخصص للقسم (اختياري)" : "Custom section subtitle (optional)"}
                            className="w-full resize-none rounded-xl bg-[#F4F8FA] px-3 py-2 text-xs font-medium text-[#112E4D] outline-none ring-1 ring-[#112E4D]/8 focus:ring-[#7CC8CE]"
                          />

                          {/* Section Featured Image (live instant update on every section) */}
                          <div className="space-y-2 rounded-xl bg-[#F4F8FA] p-2.5">
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5 text-[10.5px] font-extrabold text-[#112E4D]">
                                <ImageIcon size={12} />
                                {isAr ? "صورة القسم الرئيسية" : "Section Featured Image"}
                              </span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => secFeaturedImgFileRef.current?.click()}
                                  className="inline-flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-[10px] font-extrabold text-[#112E4D] shadow-xs hover:bg-[#112E4D] hover:text-white"
                                >
                                  <Upload size={11} />
                                  {isAr ? "رفع" : "Upload"}
                                </button>
                                {currentSec.image ? (
                                  <button
                                    type="button"
                                    onClick={() => updateSection(selectedSection, { image: "" })}
                                    className="text-[10px] font-bold text-[#DC2626]"
                                  >
                                    {isAr ? "مسح" : "Clear"}
                                  </button>
                                ) : null}
                              </div>
                            </div>
                            <input
                              ref={secFeaturedImgFileRef}
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleUploadDataUrl(e, (url) => {
                                  updateSection(selectedSection, { image: url });
                                  notify(
                                    isAr ? "تم تحديث صورة القسم فوراً" : "Section image updated live",
                                    "success",
                                  );
                                })
                              }
                            />
                            <div className="grid grid-cols-6 gap-1.5">
                              {CURATED_IMAGES.map((img) => (
                                <button
                                  key={`feat-${img.id}`}
                                  type="button"
                                  onClick={() => {
                                    updateSection(selectedSection, { image: img.src });
                                    notify(
                                      isAr ? `تم تغيير الصورة: ${img.labelAr}` : `Image set: ${img.labelEn}`,
                                      "success",
                                    );
                                  }}
                                  title={isAr ? img.labelAr : img.labelEn}
                                  className={`relative aspect-square overflow-hidden rounded-lg ring-1 transition hover:scale-105 ${
                                    currentSec.image === img.src
                                      ? "ring-2 ring-[#C5A86E]"
                                      : "ring-[#112E4D]/15"
                                  }`}
                                >
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={img.src}
                                    alt={img.labelEn}
                                    className="h-full w-full object-cover"
                                  />
                                </button>
                              ))}
                            </div>
                            <input
                              type="text"
                              value={currentSec.image}
                              onChange={(e) =>
                                updateSection(selectedSection, { image: e.target.value })
                              }
                              placeholder={
                                isAr ? "رابط صورة القسم (تطبيق فوري)..." : "Section image URL (instant live)..."
                              }
                              dir="ltr"
                              className="w-full rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                            />
                          </div>

                          {/* Multi-Image Slots Uploader for Sections with Multiple Photos */}
                          {SECTION_GALLERY_SLOTS[selectedSection] ? (
                            <div className="space-y-2 rounded-xl bg-[#F4F8FA] p-2.5 ring-1 ring-[#112E4D]/8">
                              <span className="flex items-center gap-1.5 text-[10.5px] font-black text-[#112E4D]">
                                <ImageIcon size={12} className="text-[#2E7F8C]" />
                                {isAr
                                  ? "صور بطاقات وعناصر القسم (رفع مباشر)"
                                  : "Section Card & Slide Images (Upload)"}
                              </span>

                              <input
                                ref={galleryFileRef}
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                  const idx = galleryUploadIndexRef.current;
                                  void handleUploadDataUrl(e, (url) => {
                                    updateSectionGalleryImage(selectedSection, idx, url);
                                  });
                                }}
                              />

                              <div className="space-y-2">
                                {SECTION_GALLERY_SLOTS[selectedSection]!.map((slot) => {
                                  const slotSrc =
                                    currentSec.galleryImages?.[slot.index] || slot.defaultSrc;
                                  return (
                                    <div
                                      key={`${selectedSection}-slot-${slot.index}`}
                                      className="flex items-center gap-2 rounded-xl bg-white p-2 ring-1 ring-[#112E4D]/10"
                                    >
                                      <div className="h-10 w-12 shrink-0 overflow-hidden rounded-lg bg-[#E9F1F5]">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                          src={slotSrc}
                                          alt={slot.labelEn}
                                          className="h-full w-full object-cover"
                                        />
                                      </div>
                                      <div className="min-w-0 flex-1 space-y-1">
                                        <div className="flex items-center justify-between gap-1">
                                          <span className="truncate text-[10px] font-extrabold text-[#112E4D]">
                                            {isAr ? slot.labelAr : slot.labelEn}
                                          </span>
                                          <div className="flex shrink-0 items-center gap-1">
                                            <button
                                              type="button"
                                              onClick={() => {
                                                galleryUploadIndexRef.current = slot.index;
                                                galleryFileRef.current?.click();
                                              }}
                                              className="inline-flex items-center gap-1 rounded-md bg-[#112E4D] px-2 py-0.5 text-[9.5px] font-extrabold text-white hover:bg-[#1E4466]"
                                            >
                                              <Upload size={10} />
                                              <span>{isAr ? "رفع" : "Upload"}</span>
                                            </button>
                                            {currentSec.galleryImages?.[slot.index] ? (
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  updateSectionGalleryImage(
                                                    selectedSection,
                                                    slot.index,
                                                    "",
                                                  )
                                                }
                                                className="rounded-md bg-rose-50 px-1.5 py-0.5 text-[9.5px] font-bold text-rose-600 hover:bg-rose-100"
                                                title={isAr ? "افتراضي" : "Reset"}
                                              >
                                                ×
                                              </button>
                                            ) : null}
                                          </div>
                                        </div>
                                        <input
                                          type="text"
                                          value={currentSec.galleryImages?.[slot.index] || ""}
                                          onChange={(e) =>
                                            updateSectionGalleryImage(
                                              selectedSection,
                                              slot.index,
                                              e.target.value,
                                            )
                                          }
                                          placeholder={slot.defaultSrc}
                                          dir="ltr"
                                          className="w-full rounded-md bg-[#F4F8FA] px-2 py-1 text-[10px] font-medium text-[#112E4D] outline-none ring-1 ring-[#112E4D]/8"
                                        />
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          ) : null}
                        </div>

                        {/* Add Custom Card / Item */}
                        <div className="space-y-2 rounded-xl bg-[#F4F8FA] p-2.5">
                          <span className="block text-[10.5px] font-extrabold text-[#112E4D]">
                            {isAr ? "إضافة بطاقة مخصصة للقسم" : "Add Custom Item"}
                          </span>
                          <div className="grid grid-cols-2 gap-1.5">
                            <input
                              type="text"
                              value={newItemTitle}
                              onChange={(e) => setNewItemTitle(e.target.value)}
                              placeholder={isAr ? "العنوان" : "Title"}
                              className="rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold outline-none ring-1 ring-[#112E4D]/10"
                            />
                            <input
                              type="text"
                              value={newItemTag}
                              onChange={(e) => setNewItemTag(e.target.value)}
                              placeholder={isAr ? "وسم (اختياري)" : "Tag (opt)"}
                              className="rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold outline-none ring-1 ring-[#112E4D]/10"
                            />
                          </div>
                          <div className="flex gap-1.5">
                            <input
                              type="text"
                              value={newItemBody}
                              onChange={(e) => setNewItemBody(e.target.value)}
                              placeholder={isAr ? "الوصف المختصر..." : "Short description..."}
                              className="flex-1 rounded-lg bg-white px-2.5 py-1.5 text-[11px] outline-none ring-1 ring-[#112E4D]/10"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                if (!newItemTitle.trim()) {
                                  notify(isAr ? "أدخل عنوان العنصر أولاً" : "Enter item title first", "alert");
                                  return;
                                }
                                addSectionItem(selectedSection, {
                                  title: newItemTitle.trim(),
                                  body: newItemBody.trim(),
                                  tag: newItemTag.trim() || undefined,
                                });
                                setNewItemTitle("");
                                setNewItemBody("");
                                setNewItemTag("");
                                notify(isAr ? "تمت إضافة العنصر بنجاح" : "Item added to section", "success");
                              }}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#112E4D] px-3 py-1.5 text-[11px] font-extrabold text-white"
                            >
                              <Plus size={12} />
                              {isAr ? "إضافة" : "Add"}
                            </button>
                          </div>

                          {currentSec.customItems.length > 0 ? (
                            <div className="space-y-1 pt-1">
                              {currentSec.customItems.map((it) => (
                                <div
                                  key={it.id}
                                  className="flex items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5 text-[11px]"
                                >
                                  <span className="truncate font-bold text-[#112E4D]">
                                    {it.title}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      removeSectionItem(selectedSection, it.id);
                                      notify(isAr ? "تم حذف العنصر" : "Item removed", "info");
                                    }}
                                    className="text-[#DC2626] hover:opacity-75"
                                  >
                                    <Trash2 size={13} />
                                  </button>
                                </div>
                              ))}
                            </div>
                          ) : null}
                        </div>

                        {/* Live Pricing Plans & Comparison Matrix Editor when Pricing section is selected */}
                        {selectedSection === "pricing" ? (
                          <div className="space-y-3 rounded-xl bg-[#FBF7EE] p-3">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-black text-[#112E4D]">
                                {isAr
                                  ? "إدارة الباقات والأسعار والمزايا (مباشر)"
                                  : "Live Plans & Comparison Table"}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  resetPricingPlans();
                                  notify(
                                    isAr
                                      ? "تمت استعادة الباقات (100 / 300 / 600 ر.س)"
                                      : "Pricing restored (100 / 300 / 600 SAR)",
                                    "info",
                                  );
                                }}
                                className="text-[10px] font-bold text-[#9A7408] hover:underline"
                              >
                                {isAr ? "استعادة الافتراضي" : "Reset All"}
                              </button>
                            </div>

                            {/* Unified Pricing Design & Colors (All 3 Plans Matching) */}
                            <div className="space-y-2 rounded-lg bg-white p-2.5">
                              <span className="block text-[10.5px] font-black text-[#112E4D]">
                                {isAr
                                  ? "ألوان وتصميم الباقات الموحد"
                                  : "Unified Plan Colors & Style"}
                              </span>
                              <div className="flex flex-wrap gap-1">
                                {PRICING_STYLE_PRESETS.map((preset) => (
                                  <button
                                    key={preset.id}
                                    type="button"
                                    onClick={() => {
                                      updatePricingStyle(preset.style);
                                      notify(
                                        isAr
                                          ? `تم تطبيق: ${preset.nameAr}`
                                          : `Applied: ${preset.nameEn}`,
                                        "success",
                                      );
                                    }}
                                    className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1 text-[10px] font-bold text-[#0B1F35] hover:border-[#112E4D]"
                                  >
                                    <span
                                      className="h-2.5 w-2.5 rounded-full border border-black/15"
                                      style={{ backgroundColor: preset.style.headerBg }}
                                    />
                                    <span>{isAr ? preset.nameAr : preset.nameEn}</span>
                                  </button>
                                ))}
                              </div>
                              <div className="grid grid-cols-2 gap-1.5 pt-1">
                                {(
                                  [
                                    { key: "headerBg", ar: "خلفية الرأس", en: "Header BG" },
                                    { key: "headerText", ar: "نص الرأس", en: "Header Text" },
                                    { key: "accentColor", ar: "لون التمييز", en: "Accent" },
                                    { key: "priceBg", ar: "خلفية السعر", en: "Price BG" },
                                    { key: "priceText", ar: "نص السعر", en: "Price Text" },
                                    { key: "textColor", ar: "نص الجدول", en: "Table Text" },
                                    { key: "buttonBg", ar: "خلفية الزر", en: "Button BG" },
                                    { key: "buttonText", ar: "نص الزر", en: "Button Text" },
                                  ] as const
                                ).map((c) => (
                                  <label
                                    key={c.key}
                                    className="flex items-center justify-between rounded-md bg-[#F4F8FA] px-2 py-1 text-[10px] font-bold text-[#0B1F35]"
                                  >
                                    <span>{isAr ? c.ar : c.en}</span>
                                    <input
                                      type="color"
                                      value={config.pricingStyle[c.key]}
                                      onChange={(e) =>
                                        updatePricingStyle({ [c.key]: e.target.value })
                                      }
                                      className="h-5 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                                    />
                                  </label>
                                ))}
                              </div>
                              <div className="flex items-center gap-2 pt-1">
                                <span className="text-[10px] font-bold text-[#0B1F35]">
                                  {isAr ? "استدارة الزوايا" : "Corner Radius"}
                                </span>
                                <input
                                  type="range"
                                  min={8}
                                  max={28}
                                  value={config.pricingStyle.cardRadius}
                                  onChange={(e) =>
                                    updatePricingStyle({ cardRadius: Number(e.target.value) })
                                  }
                                  className="h-1.5 flex-1 accent-[#112E4D]"
                                />
                                <span className="font-mono text-[10px] font-bold text-[#0B1F35]">
                                  {config.pricingStyle.cardRadius}px
                                </span>
                              </div>
                            </div>

                            {/* Edit / Remove Existing Plans */}
                            <div className="space-y-2">
                              {config.pricingPlans.map((pl) => (
                                <div
                                  key={pl.id}
                                  className="space-y-1.5 rounded-lg bg-white p-2 text-[11px] shadow-xs"
                                >
                                  <div className="flex items-center gap-1.5">
                                    <input
                                      type="text"
                                      value={isAr ? pl.nameAr : pl.nameEn}
                                      onChange={(e) =>
                                        updatePricingPlan(
                                          pl.id,
                                          isAr
                                            ? { nameAr: e.target.value }
                                            : { nameEn: e.target.value },
                                        )
                                      }
                                      className="min-w-0 flex-1 rounded-md bg-[#F4F8FA] px-2 py-1 font-bold text-[#112E4D] outline-none"
                                    />
                                    <input
                                      type="number"
                                      min={0}
                                      value={pl.monthly}
                                      onChange={(e) =>
                                        updatePricingPlan(pl.id, {
                                          monthly: Math.max(0, Number(e.target.value) || 0),
                                        })
                                      }
                                      className="w-16 rounded-md bg-[#F4F8FA] px-1.5 py-1 text-center font-mono font-bold text-[#112E4D] outline-none"
                                    />
                                    <span className="text-[10px] font-bold text-[#5A758D]">SAR</span>
                                    {config.pricingPlans.length > 1 ? (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          removePricingPlan(pl.id);
                                          notify(
                                            isAr ? "تم حذف الباقة" : "Plan removed",
                                            "info",
                                          );
                                        }}
                                        className="rounded p-1 text-[#DC2626] hover:bg-[#FEE2E2]"
                                      >
                                        <Trash2 size={12} />
                                      </button>
                                    ) : null}
                                  </div>
                                  <input
                                    type="text"
                                    value={isAr ? pl.descAr : pl.descEn}
                                    onChange={(e) =>
                                      updatePricingPlan(
                                        pl.id,
                                        isAr
                                          ? { descAr: e.target.value }
                                          : { descEn: e.target.value },
                                      )
                                    }
                                    placeholder={isAr ? "وصف الباقة" : "Plan subtitle"}
                                    className="w-full rounded-md bg-[#F7FAFC] px-2 py-1 text-[10.5px] font-semibold text-[#47647D] outline-none"
                                  />
                                </div>
                              ))}
                            </div>

                            {/* Add New Plan */}
                            <div className="flex items-center gap-1.5 pt-1">
                              <input
                                type="text"
                                value={newPlanTitle}
                                onChange={(e) => setNewPlanTitle(e.target.value)}
                                placeholder={isAr ? "اسم باقة جديدة..." : "New plan name..."}
                                className="min-w-0 flex-1 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#112E4D] outline-none"
                              />
                              <input
                                type="number"
                                min={0}
                                value={newPlanSar}
                                onChange={(e) => setNewPlanSar(e.target.value)}
                                className="w-16 rounded-lg bg-white px-1.5 py-1.5 text-center font-mono text-[11px] font-bold text-[#112E4D] outline-none"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const nm = newPlanTitle.trim();
                                  if (!nm) return;
                                  addPricingPlan({
                                    nameAr: nm,
                                    nameEn: nm,
                                    descAr: "باقة مخصصة",
                                    descEn: "Custom plan",
                                    monthly: Math.max(0, Number(newPlanSar) || 0),
                                    featured: false,
                                    tone: "navy",
                                    icon: "rocket",
                                    featuresAr: ["تخصيص كامل"],
                                    featuresEn: ["Full customization"],
                                  });
                                  setNewPlanTitle("");
                                  notify(isAr ? "تمت إضافة الباقة" : "Plan added", "success");
                                }}
                                className="rounded-lg bg-[#112E4D] px-2.5 py-1.5 text-[10.5px] font-extrabold text-white"
                              >
                                <Plus size={12} />
                              </button>
                            </div>

                            {/* Matrix Category & Rows Quick Manager */}
                            <div className="space-y-2 border-t border-[#E6DAC0] pt-2.5">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[10.5px] font-black text-[#112E4D]">
                                  {isAr ? "صفوف ومزايا جدول المقارنة" : "Comparison Matrix Rows"}
                                </span>
                              </div>

                              {/* Add new category */}
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="text"
                                  value={newMatrixCat}
                                  onChange={(e) => setNewMatrixCat(e.target.value)}
                                  placeholder={isAr ? "إضافة قسم مزايا جديد..." : "New category..."}
                                  className="min-w-0 flex-1 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#112E4D] outline-none"
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    const title = newMatrixCat.trim();
                                    if (!title) return;
                                    addPricingCategory({
                                      titleAr: title,
                                      titleEn: title,
                                      icon: "store",
                                    });
                                    setNewMatrixCat("");
                                    notify(
                                      isAr ? "تمت إضافة قسم المزايا" : "Category added",
                                      "success",
                                    );
                                  }}
                                  className="rounded-lg bg-[#158A92] px-2.5 py-1.5 text-[10.5px] font-extrabold text-white"
                                >
                                  <Plus size={12} />
                                </button>
                              </div>

                              {/* Select Category to edit rows */}
                              <div className="flex items-center gap-1.5">
                                <select
                                  value={
                                    config.pricingMatrix.some((c) => c.id === selectedMatrixCatId)
                                      ? selectedMatrixCatId
                                      : (config.pricingMatrix[0]?.id ?? "")
                                  }
                                  onChange={(e) => setSelectedMatrixCatId(e.target.value)}
                                  className="min-w-0 flex-1 rounded-lg bg-white px-2 py-1.5 text-[11px] font-bold text-[#112E4D] outline-none"
                                >
                                  {config.pricingMatrix.map((c) => (
                                    <option key={c.id} value={c.id}>
                                      {isAr ? c.titleAr : c.titleEn} ({c.rows.length})
                                    </option>
                                  ))}
                                </select>
                                {config.pricingMatrix.length > 1 ? (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const activeId = config.pricingMatrix.some(
                                        (c) => c.id === selectedMatrixCatId,
                                      )
                                        ? selectedMatrixCatId
                                        : (config.pricingMatrix[0]?.id ?? "");
                                      if (!activeId) return;
                                      removePricingCategory(activeId);
                                      notify(
                                        isAr ? "تم حذف القسم" : "Category removed",
                                        "info",
                                      );
                                    }}
                                    className="rounded-lg bg-[#FEE2E2] p-1.5 text-[#DC2626]"
                                    title={isAr ? "حذف القسم" : "Remove category"}
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                ) : null}
                              </div>

                              {(() => {
                                const activeCat =
                                  config.pricingMatrix.find(
                                    (c) => c.id === selectedMatrixCatId,
                                  ) ?? config.pricingMatrix[0];
                                if (!activeCat) return null;
                                return (
                                  <div className="space-y-1.5">
                                    {/* Add row to active category */}
                                    <div className="flex items-center gap-1.5">
                                      <input
                                        type="text"
                                        value={newMatrixRowText}
                                        onChange={(e) => setNewMatrixRowText(e.target.value)}
                                        placeholder={
                                          isAr ? "أضف ميزة جديدة للقسم..." : "Add new feature row..."
                                        }
                                        className="min-w-0 flex-1 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#112E4D] outline-none"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const lbl = newMatrixRowText.trim();
                                          if (!lbl) return;
                                          addPricingRow(activeCat.id, {
                                            labelAr: lbl,
                                            labelEn: lbl,
                                          });
                                          setNewMatrixRowText("");
                                          notify(
                                            isAr ? "تمت إضافة الميزة" : "Feature added",
                                            "success",
                                          );
                                        }}
                                        className="rounded-lg bg-[#16A34A] px-2.5 py-1.5 text-[10.5px] font-extrabold text-white"
                                      >
                                        <Plus size={12} />
                                      </button>
                                    </div>

                                    {/* Rows in active category */}
                                    <div className="max-h-56 space-y-1.5 overflow-y-auto pr-0.5">
                                      {activeCat.rows.map((row) => (
                                        <div
                                          key={row.id}
                                          className="space-y-1 rounded-lg bg-white p-2 text-[10.5px]"
                                        >
                                          <div className="flex items-center gap-1">
                                            <input
                                              type="text"
                                              value={isAr ? row.labelAr : row.labelEn}
                                              onChange={(e) =>
                                                updatePricingRow(
                                                  activeCat.id,
                                                  row.id,
                                                  isAr
                                                    ? { labelAr: e.target.value }
                                                    : { labelEn: e.target.value },
                                                )
                                              }
                                              className="min-w-0 flex-1 rounded bg-[#F4F8FA] px-1.5 py-1 font-bold text-[#112E4D] outline-none"
                                            />
                                            <button
                                              type="button"
                                              onClick={() => {
                                                removePricingRow(activeCat.id, row.id);
                                                notify(
                                                  isAr ? "تم حذف الميزة" : "Row removed",
                                                  "info",
                                                );
                                              }}
                                              className="rounded p-1 text-[#DC2626] hover:bg-[#FEE2E2]"
                                            >
                                              <Trash2 size={11} />
                                            </button>
                                          </div>
                                          <div className="grid grid-cols-3 gap-1">
                                            {config.pricingPlans.map((pl) => {
                                              const val = row.values[pl.id];
                                              return (
                                                <input
                                                  key={`${row.id}-${pl.id}`}
                                                  type="text"
                                                  value={val ? (isAr ? val.ar : val.en) : ""}
                                                  onChange={(e) =>
                                                    updatePricingCell(
                                                      activeCat.id,
                                                      row.id,
                                                      pl.id,
                                                      isAr
                                                        ? { ar: e.target.value }
                                                        : { en: e.target.value },
                                                    )
                                                  }
                                                  placeholder={isAr ? pl.nameAr : pl.nameEn}
                                                  className="rounded bg-[#F7FAFC] px-1.5 py-1 text-center text-[10px] font-semibold text-[#112E4D] outline-none"
                                                />
                                              );
                                            })}
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                );
                              })()}
                            </div>
                          </div>
                        ) : null}
                      </CardBlock>
                        </>
                      ) : null}
                    </>
                  ) : null}

                  {/* ========================================================
                      TAB 2: GLOBAL DESIGN, TYPOGRAPHY, BUTTONS, ANIMATION & CAROUSEL
                     ======================================================== */}
                  {normalizedTab === "global" ? (
                    <>
                      {/* Global Alignment */}
                      <CardBlock title={isAr ? "المحاذاة العامة للموقع" : "Global Alignment"}>
                        <div className="grid grid-cols-3 gap-2">
                          {(
                            [
                              { id: "start", icon: AlignLeft, ar: "بداية", en: "Start" },
                              { id: "center", icon: AlignCenter, ar: "توسيط", en: "Center" },
                              { id: "end", icon: AlignRight, ar: "نهاية", en: "End" },
                            ] as const
                          ).map((al) => {
                            const Icon = al.icon;
                            const active = config.globalAlign === al.id;
                            return (
                              <button
                                key={al.id}
                                type="button"
                                onClick={() => updateGlobalStyle({ globalAlign: al.id })}
                                className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold transition ${
                                  active
                                    ? "bg-[#112E4D] text-white shadow-sm"
                                    : "bg-[#F4F8FA] text-[#112E4D] hover:bg-[#E7F2F5]"
                                }`}
                              >
                                <Icon size={14} />
                                <span>{isAr ? al.ar : al.en}</span>
                              </button>
                            );
                          })}
                        </div>
                      </CardBlock>

                      {/* Global Google Fonts Picker (Top 5 Arabic + Top 5 English + Any Custom Google Font) */}
                      <CardBlock
                        title={
                          isAr
                            ? "خطوط الموقع (Google Fonts عربي وإنجليزي)"
                            : "Global Google Fonts (AR & EN)"
                        }
                        action={
                          config.fontFamilyEn || config.fontFamilyAr ? (
                            <button
                              type="button"
                              onClick={() => {
                                updateGlobalStyle({ fontFamilyEn: "", fontFamilyAr: "" });
                                notify(
                                  isAr ? "تمت استعادة الخطوط الافتراضية" : "Default fonts restored",
                                  "info",
                                );
                              }}
                              className="text-[10.5px] font-bold text-[#DC2626] hover:underline"
                            >
                              {isAr ? "افتراضي" : "Reset"}
                            </button>
                          ) : null
                        }
                      >
                        <div className="space-y-3">
                          {/* English Top 5 Google Fonts + Custom */}
                          <div className="space-y-1.5 rounded-xl bg-[#F4F8FA] p-2.5">
                            <span className="block text-[10px] font-black text-[#112E4D]">
                              {isAr ? "خطوط الإنجليزية (أفضل 5 خطوط)" : "English Fonts (Top 5 Google Fonts)"}
                            </span>
                            <div className="flex flex-wrap gap-1">
                              {TOP_GOOGLE_FONTS_EN.map((font) => {
                                const active =
                                  (config.fontFamilyEn || "Plus Jakarta Sans").toLowerCase() ===
                                  font.toLowerCase();
                                return (
                                  <button
                                    key={`en-f-${font}`}
                                    type="button"
                                    onClick={() => {
                                      updateGlobalStyle({ fontFamilyEn: font });
                                      notify(`English font: ${font}`, "success");
                                    }}
                                    className={`rounded-lg px-2 py-1 text-[10px] font-extrabold transition ${
                                      active
                                        ? "bg-[#112E4D] text-white"
                                        : "bg-white text-[#112E4D] hover:bg-[#E7F2F5]"
                                    }`}
                                  >
                                    {font}
                                  </button>
                                );
                              })}
                            </div>
                            <input
                              type="text"
                              value={config.fontFamilyEn ?? ""}
                              onChange={(e) =>
                                updateGlobalStyle({ fontFamilyEn: e.target.value })
                              }
                              dir="ltr"
                              placeholder="Or type any Google Font (e.g. DM Sans, Rubik)..."
                              className="w-full rounded-lg bg-white px-2.5 py-1.5 text-[10.5px] font-semibold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10 focus:ring-[#2E7F8C]"
                            />
                          </div>

                          {/* Arabic Top 5 Google Fonts + Custom */}
                          <div className="space-y-1.5 rounded-xl bg-[#F4F8FA] p-2.5">
                            <span className="block text-[10px] font-black text-[#112E4D]">
                              {isAr ? "خطوط العربية (أفضل 5 خطوط)" : "Arabic Fonts (Top 5 Google Fonts)"}
                            </span>
                            <div className="flex flex-wrap gap-1">
                              {TOP_GOOGLE_FONTS_AR.map((font) => {
                                const active =
                                  (config.fontFamilyAr || "Cairo").toLowerCase() ===
                                  font.toLowerCase();
                                return (
                                  <button
                                    key={`ar-f-${font}`}
                                    type="button"
                                    onClick={() => {
                                      updateGlobalStyle({ fontFamilyAr: font });
                                      notify(
                                        isAr ? `الخط العربي: ${font}` : `Arabic font: ${font}`,
                                        "success",
                                      );
                                    }}
                                    className={`rounded-lg px-2 py-1 text-[10px] font-extrabold transition ${
                                      active
                                        ? "bg-[#112E4D] text-white"
                                        : "bg-white text-[#112E4D] hover:bg-[#E7F2F5]"
                                    }`}
                                  >
                                    {font}
                                  </button>
                                );
                              })}
                            </div>
                            <input
                              type="text"
                              value={config.fontFamilyAr ?? ""}
                              onChange={(e) =>
                                updateGlobalStyle({ fontFamilyAr: e.target.value })
                              }
                              dir="ltr"
                              placeholder="Or type any Arabic Google Font (e.g. Readex Pro, Alexandria)..."
                              className="w-full rounded-lg bg-white px-2.5 py-1.5 text-[10.5px] font-semibold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10 focus:ring-[#2E7F8C]"
                            />
                          </div>
                        </div>
                      </CardBlock>

                      {/* Typography Font & Heading Size Sliders (Desktop + Dedicated Mobile!) */}
                      <CardBlock
                        title={isAr ? "أحجام الخطوط والعناوين (ديسكتوب + موبايل)" : "Typography (Desktop & Mobile)"}
                        action={
                          <button
                            type="button"
                            onClick={() =>
                              updateGlobalStyle({
                                fontScale: 100,
                                headingScale: 100,
                                heroTitleScale: 100,
                                mobileFontScale: 100,
                                mobileHeadingScale: 100,
                                mobileHeroTitleScale: 100,
                              })
                            }
                            className="text-[10.5px] font-bold text-[#2E7F8C] hover:underline"
                          >
                            100%
                          </button>
                        }
                      >
                        <div className="space-y-3">
                          <div>
                            <div className="mb-1 flex items-center justify-between text-[11px] font-bold text-[#112E4D]">
                              <span className="flex items-center gap-1.5">
                                <Monitor size={12} />
                                {isAr ? "عنوان السلايدر (ديسكتوب)" : "Slider Big Title (Desktop)"}
                              </span>
                              <span className="font-mono text-[#2E7F8C]">
                                {config.heroTitleScale ?? 100}%
                              </span>
                            </div>
                            <input
                              type="range"
                              min={40}
                              max={160}
                              step={2}
                              value={config.heroTitleScale ?? 100}
                              onChange={(e) =>
                                updateGlobalStyle({ heroTitleScale: Number(e.target.value) })
                              }
                              className="h-1.5 w-full accent-[#112E4D]"
                            />
                          </div>

                          <div>
                            <div className="mb-1 flex items-center justify-between text-[11px] font-bold text-[#112E4D]">
                              <span className="flex items-center gap-1.5">
                                <Type size={13} />
                                {isAr ? "حجم الخط العام (ديسكتوب)" : "Base Font Size (Desktop)"}
                              </span>
                              <span className="font-mono text-[#2E7F8C]">{config.fontScale}%</span>
                            </div>
                            <input
                              type="range"
                              min={75}
                              max={135}
                              value={config.fontScale}
                              onChange={(e) =>
                                updateGlobalStyle({ fontScale: Number(e.target.value) })
                              }
                              className="h-1.5 w-full accent-[#112E4D]"
                            />
                          </div>

                          <div>
                            <div className="mb-1 flex items-center justify-between text-[11px] font-bold text-[#112E4D]">
                              <span>{isAr ? "حجم عناوين الأقسام (ديسكتوب)" : "Section Headings (Desktop)"}</span>
                              <span className="font-mono text-[#2E7F8C]">{config.headingScale}%</span>
                            </div>
                            <input
                              type="range"
                              min={60}
                              max={160}
                              value={config.headingScale}
                              onChange={(e) =>
                                updateGlobalStyle({ headingScale: Number(e.target.value) })
                              }
                              className="h-1.5 w-full accent-[#112E4D]"
                            />
                          </div>

                          {/* Dedicated Mobile Device Typography */}
                          <div className="space-y-2.5 rounded-xl bg-[#F4F8FA] p-2.5 ring-1 ring-[#2E7F8C]/20">
                            <span className="flex items-center gap-1.5 text-[10.5px] font-black text-[#2E7F8C]">
                              <Smartphone size={12} />
                              {isAr ? "أحجام الخطوط للموبايل فقط (<768px)" : "Mobile Device Font Sizes (<768px)"}
                            </span>
                            <div>
                              <div className="mb-1 flex items-center justify-between text-[10.5px] font-bold text-[#112E4D]">
                                <span>{isAr ? "عنوان السلايدر (موبايل)" : "Mobile Slider Big Title"}</span>
                                <span className="font-mono text-[#2E7F8C]">
                                  {config.mobileHeroTitleScale ?? 100}%
                                </span>
                              </div>
                              <input
                                type="range"
                                min={35}
                                max={150}
                                step={2}
                                value={config.mobileHeroTitleScale ?? 100}
                                onChange={(e) =>
                                  updateGlobalStyle({ mobileHeroTitleScale: Number(e.target.value) })
                                }
                                className="h-1.5 w-full accent-[#2E7F8C]"
                              />
                            </div>
                            <div>
                              <div className="mb-1 flex items-center justify-between text-[10.5px] font-bold text-[#112E4D]">
                                <span>{isAr ? "حجم الخط العام (موبايل)" : "Mobile Base Font Size"}</span>
                                <span className="font-mono text-[#2E7F8C]">
                                  {config.mobileFontScale ?? 100}%
                                </span>
                              </div>
                              <input
                                type="range"
                                min={70}
                                max={135}
                                value={config.mobileFontScale ?? 100}
                                onChange={(e) =>
                                  updateGlobalStyle({ mobileFontScale: Number(e.target.value) })
                                }
                                className="h-1.5 w-full accent-[#2E7F8C]"
                              />
                            </div>
                            <div>
                              <div className="mb-1 flex items-center justify-between text-[10.5px] font-bold text-[#112E4D]">
                                <span>{isAr ? "حجم العناوين (موبايل)" : "Mobile Headings Scale"}</span>
                                <span className="font-mono text-[#2E7F8C]">
                                  {config.mobileHeadingScale ?? 100}%
                                </span>
                              </div>
                              <input
                                type="range"
                                min={55}
                                max={150}
                                value={config.mobileHeadingScale ?? 100}
                                onChange={(e) =>
                                  updateGlobalStyle({ mobileHeadingScale: Number(e.target.value) })
                                }
                                className="h-1.5 w-full accent-[#2E7F8C]"
                              />
                            </div>
                          </div>

                          <p className="rounded-lg bg-[#F4F8FA] px-2.5 py-1.5 text-[10px] font-semibold text-[#4A657D]">
                            {isAr
                              ? "تلميح: انقر نقراً مزدوجاً على أي نص في الموقع لتعديل النص وحجم خطه (A- / A+) وموضعه (↑ / ↓) مباشرة."
                              : "Tip: Double-click any text to edit text, font size (A-/A+) & position (↑/↓) live."}
                          </p>
                        </div>
                      </CardBlock>

                      {/* Advanced Button Designer (Shape + BG + Text + Hover BG!) */}
                      <CardBlock
                        title={isAr ? "تصميم الأزرار والتأثير عند التمرير" : "Buttons & Hover Style"}
                        action={
                          <button
                            type="button"
                            onClick={() => {
                              updateGlobalStyle({
                                buttonShape: "pill",
                                buttonBgColor: "",
                                buttonTextColor: "",
                                buttonHoverBgColor: "",
                              });
                              notify(isAr ? "تمت استعادة تصميم الأزرار" : "Button style reset", "info");
                            }}
                            className="text-[10.5px] font-bold text-[#2E7F8C] hover:underline"
                          >
                            {isAr ? "افتراضي" : "Reset"}
                          </button>
                        }
                      >
                        <div className="grid grid-cols-3 gap-1.5">
                          {(
                            [
                              { id: "pill", ar: "دائري كامل", en: "Pill" },
                              { id: "rounded", ar: "حواف ناعمة", en: "Rounded" },
                              { id: "sharp", ar: "حاد", en: "Sharp" },
                            ] as const
                          ).map((sh) => (
                            <button
                              key={sh.id}
                              type="button"
                              onClick={() =>
                                updateGlobalStyle({ buttonShape: sh.id as ButtonShape })
                              }
                              className={`rounded-xl py-2 text-[11px] font-extrabold transition ${
                                config.buttonShape === sh.id
                                  ? "bg-[#112E4D] text-white"
                                  : "bg-[#F4F8FA] text-[#112E4D]"
                              }`}
                            >
                              {isAr ? sh.ar : sh.en}
                            </button>
                          ))}
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <label className="flex flex-col items-center gap-1 rounded-xl bg-[#F4F8FA] p-2 text-[10px] font-bold text-[#112E4D]">
                            <span>{isAr ? "لون الزر" : "Btn BG"}</span>
                            <input
                              type="color"
                              value={config.buttonBgColor || "#C5A86E"}
                              onChange={(e) =>
                                updateGlobalStyle({ buttonBgColor: e.target.value })
                              }
                              className="h-6 w-10 cursor-pointer border-0 bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col items-center gap-1 rounded-xl bg-[#F4F8FA] p-2 text-[10px] font-bold text-[#112E4D]">
                            <span>{isAr ? "لون النص" : "Btn Text"}</span>
                            <input
                              type="color"
                              value={config.buttonTextColor || "#FFFFFF"}
                              onChange={(e) =>
                                updateGlobalStyle({ buttonTextColor: e.target.value })
                              }
                              className="h-6 w-10 cursor-pointer border-0 bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col items-center gap-1 rounded-xl bg-[#F4F8FA] p-2 text-[10px] font-bold text-[#112E4D]">
                            <span>{isAr ? "لون التمرير" : "Hover BG"}</span>
                            <input
                              type="color"
                              value={config.buttonHoverBgColor || "#112E4D"}
                              onChange={(e) =>
                                updateGlobalStyle({ buttonHoverBgColor: e.target.value })
                              }
                              className="h-6 w-10 cursor-pointer border-0 bg-transparent"
                            />
                          </label>
                        </div>
                      </CardBlock>

                      {/* Master Animations & Hero Carousel Speed */}
                      <CardBlock title={isAr ? "الحركة والكروسيل (السلايدر)" : "Animations & Carousel"}>
                        <ToggleSwitch
                          checked={config.animationsEnabled}
                          onChange={(val) => {
                            updateGlobalStyle({ animationsEnabled: val });
                            notify(
                              val
                                ? isAr
                                  ? "تم تفعيل الحركات السلسة"
                                  : "Animations enabled"
                                : isAr
                                  ? "تم إيقاف جميع الحركات"
                                  : "All animations paused",
                              "info",
                            );
                          }}
                          label={isAr ? "تفعيل حركات الموقع" : "Master Animations"}
                          hint={isAr ? "تشغيل أو إيقاف فوري للانتقالات" : "Instant global motion toggle"}
                        />

                        <div className="grid grid-cols-3 gap-1.5">
                          {(["smooth", "energetic", "minimal"] as MotionStyle[]).map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => updateMotion(m)}
                              className={`rounded-xl py-1.5 text-[11px] font-extrabold capitalize transition ${
                                config.motionStyle === m
                                  ? "bg-[#112E4D] text-white"
                                  : "bg-[#F4F8FA] text-[#112E4D]"
                              }`}
                            >
                              {m}
                            </button>
                          ))}
                        </div>

                        <ToggleSwitch
                          checked={config.carouselAutoPlay}
                          onChange={(val) => updateGlobalStyle({ carouselAutoPlay: val })}
                          label={isAr ? "التشغيل التلقائي للسلايدر" : "Carousel AutoPlay"}
                          hint={isAr ? "تبديل تلقائي لشرائح الهيرو" : "Auto-advance hero slides"}
                        />

                        <div>
                          <div className="mb-1 flex items-center justify-between text-[11px] font-bold text-[#112E4D]">
                            <span className="flex items-center gap-1.5">
                              <Play size={12} />
                              {isAr ? "سرعة تبديل السلايدر" : "Slide Interval"}
                            </span>
                            <span className="font-mono text-[#2E7F8C]">
                              {config.carouselIntervalSec}s
                            </span>
                          </div>
                          <input
                            type="range"
                            min={3}
                            max={10}
                            value={config.carouselIntervalSec}
                            onChange={(e) =>
                              updateGlobalStyle({ carouselIntervalSec: Number(e.target.value) })
                            }
                            className="h-1.5 w-full accent-[#112E4D]"
                          />
                        </div>
                      </CardBlock>

                      {/* Shadows, Rounded Corners & Image Dark Overlay */}
                      <CardBlock title={isAr ? "الظلال والحواف وتعتيم الصور" : "Shadows, Corners & Scrim"}>
                        <ToggleSwitch
                          checked={config.shadowEnabled}
                          onChange={(val) => updateGlobalStyle({ shadowEnabled: val })}
                          label={isAr ? "الظلال الناعمة للبطاقات" : "Card Shadows"}
                        />
                        {config.shadowEnabled ? (
                          <div className="space-y-2">
                            <div className="grid grid-cols-3 gap-1.5">
                              {(["soft", "medium", "strong"] as ShadowStrength[]).map((st) => (
                                <button
                                  key={st}
                                  type="button"
                                  onClick={() => updateGlobalStyle({ shadowStrength: st })}
                                  className={`rounded-xl py-1.5 text-[10.5px] font-extrabold capitalize ${
                                    config.shadowStrength === st
                                      ? "bg-[#112E4D] text-white"
                                      : "bg-[#F4F8FA] text-[#112E4D]"
                                  }`}
                                >
                                  {st}
                                </button>
                              ))}
                            </div>
                            <label className="flex cursor-pointer items-center justify-between rounded-xl bg-[#F4F8FA] px-2.5 py-1.5 text-[10.5px] font-bold text-[#112E4D]">
                              <span>{isAr ? "لون الظل العام" : "Global Shadow Color"}</span>
                              <input
                                type="color"
                                value={config.shadowColor || "#0B1F35"}
                                onChange={(e) =>
                                  updateGlobalStyle({ shadowColor: e.target.value })
                                }
                                className="h-5 w-7 cursor-pointer border-0 bg-transparent"
                              />
                            </label>
                          </div>
                        ) : null}

                        <ToggleSwitch
                          checked={config.roundedEnabled}
                          onChange={(val) => updateGlobalStyle({ roundedEnabled: val })}
                          label={isAr ? "استدارة الحواف" : "Rounded Corners"}
                        />
                        {config.roundedEnabled ? (
                          <div>
                            <div className="mb-1 flex justify-between text-[10.5px] font-bold text-[#5A758D]">
                              <span>{isAr ? "درجة الاستدارة" : "Corner Radius"}</span>
                              <span className="font-mono">{config.borderRadiusPx}px</span>
                            </div>
                            <input
                              type="range"
                              min={0}
                              max={36}
                              value={config.borderRadiusPx}
                              onChange={(e) =>
                                updateGlobalStyle({ borderRadiusPx: Number(e.target.value) })
                              }
                              className="h-1.5 w-full accent-[#112E4D]"
                            />
                          </div>
                        ) : null}

                        <ToggleSwitch
                          checked={config.imageOverlayEnabled}
                          onChange={(val) => updateGlobalStyle({ imageOverlayEnabled: val })}
                          label={isAr ? "تعتيم خلفيات الصور (كل الصفحات)" : "Image Overlay (All Pages)"}
                        />
                        {config.imageOverlayEnabled ? (
                          <div className="space-y-2">
                            <div className="mb-1 flex justify-between text-[10.5px] font-bold text-[#5A758D]">
                              <span>{isAr ? "قوة التعتيم" : "Overlay Opacity"}</span>
                              <span className="font-mono">{config.imageOverlayOpacity}%</span>
                            </div>
                            <input
                              type="range"
                              min={0}
                              max={100}
                              value={config.imageOverlayOpacity}
                              onChange={(e) =>
                                updateGlobalStyle({ imageOverlayOpacity: Number(e.target.value) })
                              }
                              className="h-1.5 w-full accent-[#112E4D]"
                            />
                            <label className="flex cursor-pointer items-center justify-between rounded-xl bg-[#F4F8FA] px-2.5 py-1.5 text-[10.5px] font-bold text-[#112E4D]">
                              <span>{isAr ? "لون التعتيم العام" : "Global Overlay Color"}</span>
                              <input
                                type="color"
                                value={
                                  config.imageOverlayColor?.startsWith("#")
                                    ? config.imageOverlayColor
                                    : "#0B1F35"
                                }
                                onChange={(e) =>
                                  updateGlobalStyle({ imageOverlayColor: e.target.value })
                                }
                                className="h-5 w-7 cursor-pointer border-0 bg-transparent"
                              />
                            </label>
                          </div>
                        ) : null}
                      </CardBlock>
                    </>
                  ) : null}

                  {/* ========================================================
                      TAB 3: COLORS, PAGE BACKGROUND & LOGO STUDIO
                     ======================================================== */}
                  {normalizedTab === "brand" ? (
                    <>
                      {/* 5 One-Click Brand Theme Presets */}
                      <CardBlock title={isAr ? "قوالب الألوان الجاهزة" : "Brand Theme Presets"}>
                        <div className="space-y-1.5">
                          {COLOR_PRESETS.map((preset) => {
                            const active =
                              config.palette.primary.toLowerCase() ===
                                preset.palette.primary.toLowerCase() &&
                              config.palette.gold.toLowerCase() ===
                                preset.palette.gold.toLowerCase();
                            return (
                              <button
                                key={preset.id}
                                type="button"
                                onClick={() => {
                                  applyPreset(preset.palette);
                                  notify(
                                    isAr
                                      ? `تم تطبيق ألوان ${preset.nameAr}`
                                      : `Applied ${preset.nameEn}`,
                                    "success",
                                  );
                                }}
                                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-extrabold transition ${
                                  active
                                    ? "bg-[#112E4D] text-white shadow-sm"
                                    : "bg-[#F4F8FA] text-[#112E4D] hover:bg-[#E7F2F5]"
                                }`}
                              >
                                <span className="flex items-center gap-2">
                                  {active ? <Check size={13} className="text-[#DFC388]" /> : null}
                                  <span>{isAr ? preset.nameAr : preset.nameEn}</span>
                                </span>
                                <span className="flex items-center gap-1">
                                  {[
                                    preset.palette.primary,
                                    preset.palette.accent,
                                    preset.palette.gold,
                                    preset.palette.surface,
                                  ].map((c, idx) => (
                                    <span
                                      key={idx}
                                      className="h-4 w-4 rounded-full ring-1 ring-black/15"
                                      style={{ backgroundColor: c }}
                                    />
                                  ))}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </CardBlock>

                      {/* 4-Color Live Brand Pickers */}
                      <CardBlock title={isAr ? "الألوان الأربعة الرسمية" : "4-Color Brand Palette"}>
                        <div className="grid grid-cols-2 gap-2">
                          {(
                            [
                              { key: "primary", ar: "الكحلي الأساسي", en: "Primary" },
                              { key: "accent", ar: "الأكوا الناعم", en: "Accent" },
                              { key: "gold", ar: "الذهبي الفاخر", en: "Gold" },
                              { key: "surface", ar: "خلفية فاتحة", en: "Surface" },
                            ] as const
                          ).map((item) => (
                            <label
                              key={item.key}
                              className="flex items-center justify-between rounded-xl bg-[#F4F8FA] px-2.5 py-2 text-[11px] font-bold text-[#112E4D]"
                            >
                              <span>{isAr ? item.ar : item.en}</span>
                              <input
                                type="color"
                                value={config.palette[item.key]}
                                onChange={(e) =>
                                  updatePalette({ [item.key]: e.target.value })
                                }
                                className="h-6 w-7 cursor-pointer border-0 bg-transparent"
                              />
                            </label>
                          ))}
                        </div>
                      </CardBlock>

                      {/* Global Page Background + Size + Repeat */}
                      <CardBlock
                        title={isAr ? "خلفية الصفحة بالكامل" : "Global Page Background"}
                        action={
                          <button
                            type="button"
                            onClick={() => updatePageBg({ pageBgColor: "", pageBgImage: "" })}
                            className="text-[10.5px] font-bold text-[#2E7F8C] hover:underline"
                          >
                            {isAr ? "مسح" : "Clear"}
                          </button>
                        }
                      >
                        <div className="flex flex-wrap items-center gap-1.5">
                          {QUICK_ACCENT_SWATCHES.map((sw, idx) => (
                            <button
                              key={`pg-sw-${idx}`}
                              type="button"
                              onClick={() => updatePageBg({ pageBgColor: sw })}
                              className="h-6 w-6 rounded-full ring-1 ring-[#112E4D]/15"
                              style={{
                                background:
                                  sw || "linear-gradient(135deg, #FFFFFF 50%, #F5F9FA 50%)",
                              }}
                            />
                          ))}
                          <input
                            type="color"
                            value={config.pageBgColor?.startsWith("#") ? config.pageBgColor : "#FFFFFF"}
                            onChange={(e) => updatePageBg({ pageBgColor: e.target.value })}
                            className="h-6 w-8 cursor-pointer border-0 bg-transparent"
                          />
                        </div>

                        <input
                          type="text"
                          value={config.pageBgImage}
                          onChange={(e) => updatePageBg({ pageBgImage: e.target.value })}
                          placeholder={isAr ? "رابط صورة خلفية الصفحة..." : "Page background image URL..."}
                          dir="ltr"
                          className="w-full rounded-xl bg-[#F4F8FA] px-3 py-2 text-[11px] font-medium outline-none ring-1 ring-[#112E4D]/10"
                        />

                        <div className="grid grid-cols-2 gap-2">
                          <select
                            value={config.pageBgSize}
                            onChange={(e) =>
                              updatePageBg({ pageBgSize: e.target.value as BgImageSize })
                            }
                            className="rounded-xl bg-[#F4F8FA] px-2.5 py-2 text-[11px] font-bold text-[#112E4D] outline-none"
                          >
                            <option value="cover">Size: Cover</option>
                            <option value="contain">Size: Contain</option>
                            <option value="auto">Size: Auto</option>
                          </select>
                          <select
                            value={config.pageBgRepeat}
                            onChange={(e) =>
                              updatePageBg({ pageBgRepeat: e.target.value as BgImageRepeat })
                            }
                            className="rounded-xl bg-[#F4F8FA] px-2.5 py-2 text-[11px] font-bold text-[#112E4D] outline-none"
                          >
                            <option value="no-repeat">No Repeat</option>
                            <option value="repeat">Repeat</option>
                          </select>
                        </div>
                      </CardBlock>

                      {/* Logo Studio */}
                      <CardBlock title={isAr ? "الشعار والهوية" : "Logo & Identity"}>
                        <div className="grid grid-cols-3 gap-1.5">
                          {(
                            [
                              { id: "official", ar: "الرسمي", en: "Official" },
                              { id: "monogram", ar: "رمز هندسي", en: "Monogram" },
                              { id: "custom", ar: "شعار مخصص", en: "Custom" },
                            ] as const
                          ).map((lm) => (
                            <button
                              key={lm.id}
                              type="button"
                              onClick={() => updateLogo({ mode: lm.id })}
                              className={`rounded-xl py-2 text-[11px] font-extrabold transition ${
                                config.logo.mode === lm.id
                                  ? "bg-[#112E4D] text-white"
                                  : "bg-[#F4F8FA] text-[#112E4D]"
                              }`}
                            >
                              {isAr ? lm.ar : lm.en}
                            </button>
                          ))}
                        </div>

                        {config.logo.mode === "custom" ? (
                          <div className="flex items-center gap-2">
                            <input
                              ref={logoFileRef}
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleUploadDataUrl(e, (url) =>
                                  updateLogo({ customUrl: url, mode: "custom" }),
                                )
                              }
                            />
                            <button
                              type="button"
                              onClick={() => logoFileRef.current?.click()}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-[#112E4D] px-3 py-2 text-[11px] font-extrabold text-white"
                            >
                              <Upload size={12} />
                              {isAr ? "رفع شعار" : "Upload Logo"}
                            </button>
                            <input
                              type="text"
                              value={config.logo.customUrl}
                              onChange={(e) => updateLogo({ customUrl: e.target.value })}
                              placeholder="https://..."
                              dir="ltr"
                              className="flex-1 rounded-xl bg-[#F4F8FA] px-2.5 py-2 text-[11px] outline-none"
                            />
                          </div>
                        ) : null}

                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={config.logo.brandNameAr}
                            onChange={(e) => updateLogo({ brandNameAr: e.target.value })}
                            placeholder="الاسم بالعربية"
                            className="rounded-xl bg-[#F4F8FA] px-2.5 py-2 text-[11px] font-bold outline-none"
                          />
                          <input
                            type="text"
                            value={config.logo.brandNameEn}
                            onChange={(e) => updateLogo({ brandNameEn: e.target.value })}
                            placeholder="English Name"
                            dir="ltr"
                            className="rounded-xl bg-[#F4F8FA] px-2.5 py-2 text-[11px] font-bold outline-none"
                          />
                        </div>

                        <div>
                          <div className="mb-1 flex justify-between text-[10.5px] font-bold text-[#5A758D]">
                            <span>{isAr ? "ارتفاع الشعار" : "Logo Height"}</span>
                            <span className="font-mono">{config.logo.height}px</span>
                          </div>
                          <input
                            type="range"
                            min={24}
                            max={64}
                            value={config.logo.height}
                            onChange={(e) => updateLogo({ height: Number(e.target.value) })}
                            className="h-1.5 w-full accent-[#112E4D]"
                          />
                        </div>
                      </CardBlock>
                    </>
                  ) : null}

                  {/* ========================================================
                      TAB 4: NAVBAR & TOPBAR SETTINGS
                     ======================================================== */}
                  {normalizedTab === "navbar" ? (
                    <>
                      {/* TopBar Controls */}
                      <CardBlock
                        title={isAr ? "الشريط العلوي (TopBar)" : "TopBar Announcement"}
                        action={
                          <button
                            type="button"
                            onClick={() => updateTopbar({ bgColor: "", textColor: "" })}
                            className="text-[10.5px] font-bold text-[#2E7F8C] hover:underline"
                          >
                            {isAr ? "مسح الألوان" : "Reset Colors"}
                          </button>
                        }
                      >
                        <ToggleSwitch
                          checked={config.topbar.visible}
                          onChange={(val) => {
                            updateTopbar({ visible: val });
                            notify(
                              val
                                ? isAr
                                  ? "تم إظهار الشريط العلوي"
                                  : "TopBar shown"
                                : isAr
                                  ? "تم إخفاء الشريط العلوي"
                                  : "TopBar hidden",
                              "info",
                            );
                          }}
                          label={isAr ? "إظهار الشريط العلوي" : "Show TopBar"}
                        />

                        <input
                          type="text"
                          value={config.topbar.promoTextAr}
                          onChange={(e) => updateTopbar({ promoTextAr: e.target.value })}
                          placeholder="النص الترويجي بالعربية"
                          className="w-full rounded-xl bg-[#F4F8FA] px-3 py-2 text-xs font-semibold outline-none"
                        />
                        <input
                          type="text"
                          value={config.topbar.promoTextEn}
                          onChange={(e) => updateTopbar({ promoTextEn: e.target.value })}
                          placeholder="Promo text in English"
                          dir="ltr"
                          className="w-full rounded-xl bg-[#F4F8FA] px-3 py-2 text-xs font-semibold outline-none"
                        />

                        <div className="grid grid-cols-2 gap-2">
                          <label className="flex items-center justify-between rounded-xl bg-[#F4F8FA] px-2.5 py-2 text-[11px] font-bold">
                            <span>{isAr ? "خلفية الشريط" : "TopBar BG"}</span>
                            <input
                              type="color"
                              value={config.topbar.bgColor || "#0B1F35"}
                              onChange={(e) => updateTopbar({ bgColor: e.target.value })}
                              className="h-5 w-7 cursor-pointer border-0 bg-transparent"
                            />
                          </label>
                          <label className="flex items-center justify-between rounded-xl bg-[#F4F8FA] px-2.5 py-2 text-[11px] font-bold">
                            <span>{isAr ? "لون النص" : "Text Color"}</span>
                            <input
                              type="color"
                              value={config.topbar.textColor || "#FFFFFF"}
                              onChange={(e) => updateTopbar({ textColor: e.target.value })}
                              className="h-5 w-7 cursor-pointer border-0 bg-transparent"
                            />
                          </label>
                        </div>
                      </CardBlock>

                      {/* Main Navbar Controls */}
                      <CardBlock
                        title={isAr ? "القائمة الرئيسية (Navbar)" : "Main Navbar"}
                        action={
                          <button
                            type="button"
                            onClick={() =>
                              updateNavbar({ bgColor: "", textColor: "", hoverColor: "" })
                            }
                            className="text-[10.5px] font-bold text-[#2E7F8C] hover:underline"
                          >
                            {isAr ? "مسح الألوان" : "Reset Colors"}
                          </button>
                        }
                      >
                        <ToggleSwitch
                          checked={config.navbar.sticky}
                          onChange={(val) => updateNavbar({ sticky: val })}
                          label={isAr ? "تثبيت القائمة عند التمرير (Sticky)" : "Sticky Navbar"}
                        />

                        <div className="grid grid-cols-3 gap-1.5">
                          {(
                            [
                              { id: "glass", ar: "زجاجي", en: "Glass" },
                              { id: "solid", ar: "أبيض صافي", en: "Solid" },
                              { id: "navy", ar: "كحلي فاخر", en: "Navy" },
                            ] as const
                          ).map((surf) => (
                            <button
                              key={surf.id}
                              type="button"
                              onClick={() => updateNavbar({ surface: surf.id })}
                              className={`rounded-xl py-2 text-[11px] font-extrabold transition ${
                                config.navbar.surface === surf.id
                                  ? "bg-[#112E4D] text-white"
                                  : "bg-[#F4F8FA] text-[#112E4D]"
                              }`}
                            >
                              {isAr ? surf.ar : surf.en}
                            </button>
                          ))}
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <label className="flex flex-col items-center gap-1 rounded-xl bg-[#F4F8FA] p-2 text-[10px] font-bold">
                            <span>{isAr ? "خلفية" : "BG"}</span>
                            <input
                              type="color"
                              value={config.navbar.bgColor || "#FFFFFF"}
                              onChange={(e) => updateNavbar({ bgColor: e.target.value })}
                              className="h-5 w-8 cursor-pointer border-0 bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col items-center gap-1 rounded-xl bg-[#F4F8FA] p-2 text-[10px] font-bold">
                            <span>{isAr ? "النص" : "Text"}</span>
                            <input
                              type="color"
                              value={config.navbar.textColor || "#112E4D"}
                              onChange={(e) => updateNavbar({ textColor: e.target.value })}
                              className="h-5 w-8 cursor-pointer border-0 bg-transparent"
                            />
                          </label>
                          <label className="flex flex-col items-center gap-1 rounded-xl bg-[#F4F8FA] p-2 text-[10px] font-bold">
                            <span>{isAr ? "التمرير" : "Hover"}</span>
                            <input
                              type="color"
                              value={config.navbar.hoverColor || "#7CC8CE"}
                              onChange={(e) => updateNavbar({ hoverColor: e.target.value })}
                              className="h-5 w-8 cursor-pointer border-0 bg-transparent"
                            />
                          </label>
                        </div>

                        <ToggleSwitch
                          checked={config.navbar.showContactBtn}
                          onChange={(val) => updateNavbar({ showContactBtn: val })}
                          label={isAr ? "إظهار زر تواصل معنا" : "Show Contact Button"}
                        />

                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={config.navbar.ctaLabelAr}
                            onChange={(e) => updateNavbar({ ctaLabelAr: e.target.value })}
                            placeholder="نص الزر (عربي)"
                            className="rounded-xl bg-[#F4F8FA] px-2.5 py-2 text-[11px] font-bold outline-none"
                          />
                          <input
                            type="text"
                            value={config.navbar.ctaLabelEn}
                            onChange={(e) => updateNavbar({ ctaLabelEn: e.target.value })}
                            placeholder="CTA Label (EN)"
                            dir="ltr"
                            className="rounded-xl bg-[#F4F8FA] px-2.5 py-2 text-[11px] font-bold outline-none"
                          />
                        </div>
                      </CardBlock>
                    </>
                  ) : null}

                  {/* ========================================================
                      TAB 5: SYSTEM SETTINGS (WHATSAPP, FOOTER, POPUP, BACKUP)
                     ======================================================== */}
                  {normalizedTab === "system" ? (
                    <>
                      {/* WhatsApp & Contact Phone */}
                      <CardBlock title={isAr ? "واتساب ورقم التواصل المباشر" : "WhatsApp & Phone"}>
                        <div className="space-y-2">
                          <label className="block">
                            <span className="mb-1 flex items-center gap-1.5 text-[10.5px] font-bold text-[#5A758D]">
                              <MessageCircle size={12} className="text-[#25D366]" />
                              {isAr ? "رقم الواتساب (مع مفتاح الدولة)" : "WhatsApp Number (with country code)"}
                            </span>
                            <input
                              type="text"
                              value={config.system.whatsappNumber}
                              onChange={(e) =>
                                updateSystem({ whatsappNumber: e.target.value })
                              }
                              placeholder="+966500000000"
                              dir="ltr"
                              className="w-full rounded-xl bg-[#F4F8FA] px-3 py-2 font-mono text-xs font-bold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                            />
                          </label>

                          <ToggleSwitch
                            checked={config.system.whatsappFloatVisible}
                            onChange={(val) => {
                              updateSystem({ whatsappFloatVisible: val });
                              notify(
                                val
                                  ? isAr
                                    ? "تم تفعيل زر الواتساب العائم"
                                    : "Floating WhatsApp enabled"
                                  : isAr
                                    ? "تم إخفاء زر الواتساب العائم"
                                    : "Floating WhatsApp hidden",
                                "info",
                              );
                            }}
                            label={isAr ? "إظهار زر واتساب العائم" : "Floating WhatsApp Button"}
                          />

                          <label className="block">
                            <span className="mb-1 flex items-center gap-1.5 text-[10.5px] font-bold text-[#5A758D]">
                              <Phone size={12} />
                              {isAr ? "رقم الهاتف في الشريط العلوي" : "TopBar Phone Number"}
                            </span>
                            <input
                              type="text"
                              value={config.system.phoneNumber}
                              onChange={(e) => updateSystem({ phoneNumber: e.target.value })}
                              placeholder="+966 50 000 0000"
                              dir="ltr"
                              className="w-full rounded-xl bg-[#F4F8FA] px-3 py-2 font-mono text-xs font-bold text-[#112E4D] outline-none ring-1 ring-[#112E4D]/10"
                            />
                          </label>
                        </div>
                      </CardBlock>

                      {/* Footer Settings */}
                      <CardBlock title={isAr ? "إعدادات التذييل (Footer)" : "Footer Settings"}>
                        <ToggleSwitch
                          checked={config.sections.footer.visible}
                          onChange={(val) => updateSection("footer", { visible: val })}
                          label={isAr ? "إظهار التذييل (Footer)" : "Show Footer"}
                        />

                        <div className="grid grid-cols-3 gap-1.5">
                          {(
                            [
                              { id: "layout1", ar: "كحلي ٤ أعمدة", en: "Navy 4-Col" },
                              { id: "layout2", ar: "توسيط أنيق", en: "Centered" },
                              { id: "layout3", ar: "فاتح نظيف", en: "Crisp Light" },
                            ] as const
                          ).map((fl) => (
                            <button
                              key={fl.id}
                              type="button"
                              onClick={() =>
                                updateSection("footer", { layout: fl.id as LayoutVariant })
                              }
                              className={`rounded-xl py-2 text-[10.5px] font-extrabold transition ${
                                config.sections.footer.layout === fl.id
                                  ? "bg-[#112E4D] text-white"
                                  : "bg-[#F4F8FA] text-[#112E4D]"
                              }`}
                            >
                              {isAr ? fl.ar : fl.en}
                            </button>
                          ))}
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <ToggleSwitch
                            checked={config.system.footerShowSocial}
                            onChange={(val) => updateSystem({ footerShowSocial: val })}
                            label={isAr ? "روابط التواصل" : "Social Links"}
                          />
                          <ToggleSwitch
                            checked={config.system.footerShowStores}
                            onChange={(val) => updateSystem({ footerShowStores: val })}
                            label={isAr ? "المتاجر الحية" : "Live Stores"}
                          />
                        </div>

                        <input
                          type="text"
                          value={config.system.footerCopyrightAr}
                          onChange={(e) => updateSystem({ footerCopyrightAr: e.target.value })}
                          placeholder={isAr ? "حقوق الملكية بالعربية (اختياري)" : "Custom Arabic copyright"}
                          className="w-full rounded-xl bg-[#F4F8FA] px-3 py-2 text-xs font-medium outline-none"
                        />
                        <input
                          type="text"
                          value={config.system.footerCopyrightEn}
                          onChange={(e) => updateSystem({ footerCopyrightEn: e.target.value })}
                          placeholder="Custom English copyright (optional)"
                          dir="ltr"
                          className="w-full rounded-xl bg-[#F4F8FA] px-3 py-2 text-xs font-medium outline-none"
                        />
                      </CardBlock>

                      {/* Managed Pages, Policies, FAQ, Install Guide & Blogspot Hub */}
                      <CardBlock
                        title={
                          isAr
                            ? "إدارة الصفحات والمدونة والسياسات (7 صفحات)"
                            : "Pages, Blog & Policies (7 Pages)"
                        }
                      >
                        <p className="text-[11px] leading-relaxed text-[#5A758D]">
                          {isAr
                            ? "افتح أي صفحة لتعديل الهيرو والمحتوى أو غيّر تصميمها (3 تصاميم) مباشرة:"
                            : "Open any page to edit its hero & content live, or switch between 3 designs:"}
                        </p>
                        <div className="space-y-1.5">
                          {MANAGED_PAGE_META.map((pg) => {
                            const pgCfg = config.managedPages?.[pg.id];
                            return (
                              <div
                                key={pg.id}
                                className="flex items-center justify-between gap-2 rounded-xl bg-[#F4F8FA] px-2.5 py-2"
                              >
                                <Link
                                  href={`/${locale}/${pg.routeSlug}`}
                                  onClick={() => setDrawerOpen(false)}
                                  className="min-w-0 flex-1 truncate text-[11px] font-extrabold text-[#112E4D] hover:text-[#2E7F8C] hover:underline"
                                >
                                  {isAr ? pg.labelAr : pg.labelEn}
                                </Link>
                                <div className="flex shrink-0 items-center gap-1">
                                  {(["layout1", "layout2", "layout3"] as PageLayoutVariant[]).map(
                                    (lv, idx) => (
                                      <button
                                        key={`${pg.id}-${lv}`}
                                        type="button"
                                        onClick={() => {
                                          updateManagedPage(pg.id, { layout: lv });
                                          notify(
                                            isAr
                                              ? `تم تحديث تصميم ${pg.labelAr} → 0${idx + 1}`
                                              : `${pg.labelEn} layout → 0${idx + 1}`,
                                            "success",
                                          );
                                        }}
                                        className={`h-6 w-6 rounded-md text-[10px] font-black transition ${
                                          (pgCfg?.layout ?? "layout1") === lv
                                            ? "bg-[#112E4D] text-white"
                                            : "bg-white text-[#112E4D] hover:bg-[#E7F2F5]"
                                        }`}
                                      >
                                        0{idx + 1}
                                      </button>
                                    ),
                                  )}
                                </div>
                              </div>
                            );
                          })}

                          <div className="flex items-center justify-between gap-2 rounded-xl bg-[#EAF4F6] px-2.5 py-2 border border-[#112E4D]/10">
                            <Link
                              href={`/${locale}/contact`}
                              onClick={() => setDrawerOpen(false)}
                              className="min-w-0 flex-1 truncate text-[11px] font-black text-[#112E4D] hover:text-[#2E7F8C] hover:underline"
                            >
                              {isAr ? "تواصل معنا (واتساب · اتصال · بريد · AI)" : "Contact Us (WA · Phone · Email · AI)"}
                            </Link>
                            <div className="flex shrink-0 items-center gap-1">
                              {(["layout1", "layout2", "layout3"] as PageLayoutVariant[]).map(
                                (lv, idx) => (
                                  <button
                                    key={`contact-${lv}`}
                                    type="button"
                                    onClick={() => {
                                      updateContactConfig({ layout: lv });
                                      notify(
                                        isAr
                                          ? `تم تحديث تصميم صفحة التواصل → 0${idx + 1}`
                                          : `Contact Us layout → 0${idx + 1}`,
                                        "success",
                                      );
                                    }}
                                    className={`h-6 w-6 rounded-md text-[10px] font-black transition ${
                                      (config.contactConfig?.layout ?? "layout1") === lv
                                        ? "bg-[#112E4D] text-white"
                                        : "bg-white text-[#112E4D] hover:bg-[#E7F2F5]"
                                    }`}
                                  >
                                    0{idx + 1}
                                  </button>
                                ),
                              )}
                            </div>
                          </div>

                          <div className="pt-2">
                            <p className="mb-1.5 text-[10px] font-black uppercase tracking-wider text-[#1D7893]">
                              {isAr
                                ? "الصفحات الأساسية (تعديل النص والصور مباشرة):"
                                : "Core Inner Pages (Live Text & Image Editing):"}
                            </p>
                            <div className="grid grid-cols-2 gap-1.5">
                              {INNER_PAGE_META.map((ip) => (
                                <Link
                                  key={ip.id}
                                  href={`/${locale}/${ip.routeSlug}`}
                                  onClick={() => setDrawerOpen(false)}
                                  className="rounded-xl bg-[#F4F8FA] px-2.5 py-2 text-[11px] font-extrabold text-[#112E4D] transition hover:bg-[#E7F2F5] hover:text-[#1D7893]"
                                >
                                  {isAr ? ip.labelAr : ip.labelEn}
                                </Link>
                              ))}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-1.5 pt-1">
                            <button
                              type="button"
                              onClick={() => {
                                setDrawerOpen(false);
                                openSupportChat("inbox");
                              }}
                              className="rounded-xl bg-[#112E4D] px-2.5 py-2 text-[11px] font-extrabold text-white hover:bg-[#193d63] transition cursor-pointer"
                            >
                              {isAr ? "صندوق تذاكر SuperAdmin" : "SuperAdmin Tokens Inbox"}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setDrawerOpen(false);
                                openSupportChat("faqs");
                              }}
                              className="rounded-xl bg-[#F4F8FA] border border-[#112E4D]/15 px-2.5 py-2 text-[11px] font-extrabold text-[#112E4D] hover:bg-[#E7F2F5] transition cursor-pointer"
                            >
                              {isAr ? "إدارة أسئلة FAQ الحية" : "Manage Live Chat FAQs"}
                            </button>
                          </div>
                        </div>
                      </CardBlock>

                      {/* Live Announcement Popup Builder */}
                      <CardBlock
                        title={isAr ? "النافذة المنبثقة للعروض (Popup)" : "Site Offer Popup"}
                        action={
                          <button
                            type="button"
                            onClick={() => setPopupPreviewOpen(true)}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#112E4D] px-2.5 py-1 text-[10px] font-extrabold text-white"
                          >
                            <Eye size={11} />
                            {isAr ? "معاينة" : "Preview"}
                          </button>
                        }
                      >
                        <ToggleSwitch
                          checked={config.system.popupEnabled}
                          onChange={(val) => {
                            updateSystem({ popupEnabled: val });
                            notify(
                              val
                                ? isAr
                                  ? "تم تفعيل نافذة العرض للزوار"
                                  : "Site offer popup enabled"
                                : isAr
                                  ? "تم إيقاف نافذة العرض"
                                  : "Site offer popup disabled",
                              "info",
                            );
                          }}
                          label={isAr ? "تفعيل النافذة المنبثقة للزوار" : "Enable Visitor Popup"}
                        />

                        <div className="space-y-2">
                          <input
                            type="text"
                            value={config.system.popupTitleAr}
                            onChange={(e) => updateSystem({ popupTitleAr: e.target.value })}
                            placeholder="عنوان العرض (عربي)"
                            className="w-full rounded-xl bg-[#F4F8FA] px-3 py-2 text-xs font-bold outline-none"
                          />
                          <input
                            type="text"
                            value={config.system.popupTitleEn}
                            onChange={(e) => updateSystem({ popupTitleEn: e.target.value })}
                            placeholder="Popup Title (EN)"
                            dir="ltr"
                            className="w-full rounded-xl bg-[#F4F8FA] px-3 py-2 text-xs font-bold outline-none"
                          />
                          <textarea
                            rows={2}
                            value={isAr ? config.system.popupBodyAr : config.system.popupBodyEn}
                            onChange={(e) =>
                              updateSystem(
                                isAr
                                  ? { popupBodyAr: e.target.value }
                                  : { popupBodyEn: e.target.value },
                              )
                            }
                            placeholder={isAr ? "نص العرض..." : "Offer body text..."}
                            className="w-full resize-none rounded-xl bg-[#F4F8FA] px-3 py-2 text-xs outline-none"
                          />
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={isAr ? config.system.popupCtaAr : config.system.popupCtaEn}
                              onChange={(e) =>
                                updateSystem(
                                  isAr
                                    ? { popupCtaAr: e.target.value }
                                    : { popupCtaEn: e.target.value },
                                )
                              }
                              placeholder={isAr ? "نص الزر" : "CTA Label"}
                              className="flex-1 rounded-xl bg-[#F4F8FA] px-3 py-2 text-xs font-bold outline-none"
                            />
                            <label className="flex items-center gap-1.5 rounded-xl bg-[#F4F8FA] px-2.5 py-1.5 text-[10.5px] font-bold">
                              <span>{isAr ? "اللون" : "BG"}</span>
                              <input
                                type="color"
                                value={config.system.popupBgColor || "#112E4D"}
                                onChange={(e) => updateSystem({ popupBgColor: e.target.value })}
                                className="h-5 w-6 cursor-pointer border-0 bg-transparent"
                              />
                            </label>
                          </div>
                        </div>
                      </CardBlock>

                      {/* Backup Export / Import / Reset All */}
                      <CardBlock title={isAr ? "النسخ الاحتياطي والاستعادة" : "Backup & Reset"}>
                        <input
                          ref={importFileRef}
                          type="file"
                          accept="application/json"
                          className="hidden"
                          onChange={handleImportJson}
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={handleExportJson}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F4F8FA] py-2.5 text-xs font-extrabold text-[#112E4D] transition hover:bg-[#E7F2F5]"
                          >
                            <Download size={14} />
                            <span>{isAr ? "تصدير JSON" : "Export JSON"}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => importFileRef.current?.click()}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F4F8FA] py-2.5 text-xs font-extrabold text-[#112E4D] transition hover:bg-[#E7F2F5]"
                          >
                            <Upload size={14} />
                            <span>{isAr ? "استيراد JSON" : "Import JSON"}</span>
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => setConfirmAction("reset")}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FEF2F2] py-2.5 text-xs font-black text-[#DC2626] transition hover:bg-[#FEE2E2]"
                        >
                          <RotateCcw size={14} />
                          <span>{isAr ? "استعادة جميع الإعدادات الافتراضية" : "Reset All to Default"}</span>
                        </button>
                      </CardBlock>
                    </>
                  ) : null}
                </div>

                {/* STICKY FOOTER BAR */}
                <div className="flex shrink-0 items-center justify-between gap-2 bg-white px-4 py-2.5 shadow-[0_-4px_18px_-10px_rgba(17,46,77,0.14)]">
                  <span
                    className={`flex items-center gap-1.5 text-[11px] font-bold ${
                      serverPersistStatus === "error"
                        ? "text-[#B42318]"
                        : serverPersistStatus === "saving"
                          ? "text-[#9A6B00]"
                          : "text-[#0E7A4B]"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        serverPersistStatus === "error"
                          ? "bg-[#F04438]"
                          : serverPersistStatus === "saving"
                            ? "bg-[#FDB022]"
                            : "bg-[#10B981]"
                      }`}
                    />
                    {serverPersistStatus === "error"
                      ? isAr
                        ? "فشل الحفظ على السيرفر"
                        : "Server save failed"
                      : serverPersistStatus === "saving"
                        ? isAr
                          ? "جاري الحفظ على السيرفر…"
                          : "Saving to server…"
                        : isAr
                          ? "محفوظ على السيرفر"
                          : "Saved on server"}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      void (async () => {
                        const ok = await flushServerPersist();
                        if (ok) {
                          notify(
                            isAr ? "تم حفظ جميع التعديلات بنجاح" : "All customizations saved",
                            "success",
                          );
                          setDrawerOpen(false);
                        } else {
                          notify(
                            isAr
                              ? "تعذر الحفظ على السيرفر — حاول مرة أخرى"
                              : "Could not save to server — try again",
                            "alert",
                          );
                        }
                      })();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#112E4D] px-4 py-2 text-xs font-black text-white shadow-sm transition hover:bg-[#193F68]"
                  >
                    <Check size={14} />
                    <span>{isAr ? "حفظ وإغلاق" : "Done"}</span>
                  </button>
                </div>
              </motion.aside>
            ) : null}
          </AnimatePresence>
    </>
  );
}
