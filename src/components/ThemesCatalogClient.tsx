"use client";

import { AnimatePresence, motion } from "motion/react";
import { Image as ImageIcon, Pencil, Plus, Rocket, RotateCcw, Search, Trash2, Upload, X } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { STORE_CATEGORY_THEMES, type StoreCategoryTheme } from "@/lib/catalogData";
import { onboardingUrl } from "@/lib/env";
import { easeOutExpo } from "@/lib/motion";
import {
  CURATED_IMAGES,
  DEFAULT_INNER_PAGES,
  SectionIconView,
  useStoreCustomizer,
  type IconKey,
} from "@/lib/storeCustomizer";
import { HoverRevealImageCard } from "./MotionPrimitives";
import { InnerPageBanner } from "./InnerPageBanner";

type FilterTag = "all" | "luxury" | "retail" | "food" | "services";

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

export function ThemesCatalogClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const {
    config,
    adminMode,
    notify,
    addCustomCategory,
    removeCustomCategory,
    updateInnerPage,
    resetInnerPage,
    updateThemeCardOverride,
    resetThemeCardOverrides,
  } = useStoreCustomizer();
  const installHref = onboardingUrl();
  const themesPage = config.innerPages?.themes ?? DEFAULT_INNER_PAGES.themes;

  const [filter, setFilter] = useState<FilterTag>("all");
  const [query, setQuery] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [pageEditorOpen, setPageEditorOpen] = useState(false);
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const heroUploadRef = useRef<HTMLInputElement>(null);
  const cardUploadRef = useRef<HTMLInputElement>(null);

  const [nameInput, setNameInput] = useState("");
  const [descInput, setDescInput] = useState("");
  const [countInput, setCountInput] = useState("10");
  const [iconInput, setIconInput] = useState<IconKey>("store");
  const [imageInput, setImageInput] = useState<string>(CURATED_IMAGES[0].src);
  const [tagInput, setTagInput] = useState<"retail" | "luxury" | "food" | "services">("retail");

  const combined: Array<StoreCategoryTheme & { isCustom?: boolean }> = useMemo(() => {
    const overrides = config.themeCardOverrides ?? {};
    const applyOverride = (item: StoreCategoryTheme & { isCustom?: boolean }) => {
      const ov = overrides[item.id];
      if (!ov) return item;
      return {
        ...item,
        nameAr: ov.nameAr ?? item.nameAr,
        nameEn: ov.nameEn ?? item.nameEn,
        descAr: ov.descAr ?? item.descAr,
        descEn: ov.descEn ?? item.descEn,
        templatesCount: ov.templatesCount ?? item.templatesCount,
        image: ov.image ?? item.image,
      };
    };
    return [
      ...config.customCategories.map((c) => applyOverride({ ...c, isCustom: true })),
      ...STORE_CATEGORY_THEMES.map((c) => applyOverride(c)),
    ];
  }, [config.customCategories, config.themeCardOverrides]);

  const editingCard = useMemo(
    () => (editingCardId ? combined.find((c) => c.id === editingCardId) ?? null : null),
    [combined, editingCardId],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return combined.filter((item) => {
      if (filter !== "all" && item.tag !== filter) return false;
      if (!q) return true;
      return (
        item.nameAr.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.descAr.toLowerCase().includes(q) ||
        item.descEn.toLowerCase().includes(q)
      );
    });
  }, [combined, filter, query]);

  const filterTabs: Array<{ id: FilterTag; labelAr: string; labelEn: string }> = [
    { id: "all", labelAr: "الكل", labelEn: "All Categories" },
    { id: "luxury", labelAr: "الأزياء والفخامة", labelEn: "Luxury & Fashion" },
    { id: "retail", labelAr: "التجزئة والتقنية", labelEn: "Retail & Tech" },
    { id: "food", labelAr: "المطاعم والقهوة", labelEn: "Food & Coffee" },
    { id: "services", labelAr: "الخدمات والرقمي", labelEn: "Services & B2B" },
  ];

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
          ? "قالب متجر وموقع احترافي جاهز للإطلاق الفوري بكل بوابات الدفع."
          : "Ready-to-launch storefront theme engineered for Saudi commerce."),
      descEn:
        descInput.trim() ||
        "Ready-to-launch storefront theme engineered for Saudi commerce.",
      templatesCount: Math.max(1, Number(countInput) || 8),
      icon: iconInput,
      image: imageInput,
      tag: tagInput,
    });
    setNameInput("");
    setDescInput("");
    setAddOpen(false);
  };

  const handleHeroUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateInnerPage("themes", { heroImage: reader.result });
        notify(isAr ? "تم تحديث صورة الهيرو بنجاح" : "Hero banner image updated", "success");
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleCardImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editingCardId) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateThemeCardOverride(editingCardId, { image: reader.result });
        notify(isAr ? "تم تحديث صورة البطاقة" : "Theme card image updated", "success");
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  return (
    <div
      className="min-h-screen transition-colors duration-200"
      style={{
        backgroundColor: themesPage.bgColor || "var(--souq-mist)",
        color: themesPage.textColor || "#0B1F35",
      }}
    >
      {/* Topic-Matched Store Themes Hero Banner */}
      <InnerPageBanner
        locale={locale}
        image={themesPage.heroImage || "/images/souq-parallax-aistudio.webp"}
        breadcrumbLabel={isAr ? themesPage.titleAr : themesPage.titleEn}
        eyebrow={isAr ? themesPage.eyebrowAr : themesPage.eyebrowEn}
        title={isAr ? themesPage.titleAr : themesPage.titleEn}
        subtitle={isAr ? themesPage.subtitleAr : themesPage.subtitleEn}
        bottomSlot={
          <div className="flex flex-wrap items-center gap-3">
            {adminMode ? (
              <>
                <button
                  type="button"
                  onClick={() => setAddOpen(true)}
                  className="btn btn-gold btn-shine"
                >
                  <Plus size={16} />
                  <span>{isAr ? "إضافة قطاع / ثيم جديد" : "Add New Category / Theme"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPageEditorOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-[#0B1F35] shadow-md transition hover:bg-[color:var(--souq-accent-soft)]"
                >
                  <Pencil size={13} />
                  <span>{isAr ? "تعديل هيرو وألوان الصفحة" : "Edit Page Hero & Colors"}</span>
                </button>
              </>
            ) : null}
            <a
              href={installHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/12 px-5 py-3 text-xs font-extrabold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <Rocket size={15} />
              <span>{isAr ? "تثبيت متجرك الآن" : "Install Your Store"}</span>
            </a>
          </div>
        }
      />

      {/* Filters + Search + Cards Grid */}
      <section className="souq-section">
        <div className="souq-container">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-2xl px-4 py-2.5 text-xs font-extrabold transition ${
                    filter === tab.id
                      ? "bg-[color:var(--souq-primary)] text-white shadow-md"
                      : "bg-white text-[color:var(--souq-primary)] shadow-[0_10px_24px_-14px_rgba(17,46,77,0.16)] hover:bg-[color:var(--souq-accent-soft)]/30"
                  }`}
                >
                  {isAr ? tab.labelAr : tab.labelEn}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                size={15}
                className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-[color:var(--souq-text-muted)]"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isAr ? "ابحث عن قطاع أو ثيم..." : "Search categories or themes..."}
                className="w-full rounded-2xl bg-white py-3 pe-4 ps-11 text-xs font-bold text-[color:var(--souq-primary)] shadow-[0_12px_28px_-14px_rgba(17,46,77,0.16)] outline-none"
              />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((cat) => (
              <div key={cat.id} className="relative">
                {adminMode ? (
                  <div className="absolute end-3 top-3 z-20 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setEditingCardId(cat.id)}
                      aria-label={isAr ? "تعديل البطاقة" : "Edit Card"}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#0B1F35] shadow-md transition hover:bg-[#ECCF91]"
                    >
                      <Pencil size={13} />
                    </button>
                    {cat.isCustom ? (
                      <button
                        type="button"
                        onClick={() => removeCustomCategory(cat.id)}
                        aria-label={isAr ? "حذف" : "Remove"}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-500/95 text-white shadow-md transition hover:bg-rose-600"
                      >
                        <Trash2 size={13} />
                      </button>
                    ) : null}
                  </div>
                ) : null}
                <HoverRevealImageCard
                  src={cat.image}
                  alt={isAr ? cat.nameAr : cat.nameEn}
                  kicker={`${cat.templatesCount} ${isAr ? "قالب جاهز" : "READY THEMES"}`}
                  title={isAr ? cat.nameAr : cat.nameEn}
                  body={isAr ? cat.descAr : cat.descEn}
                  badge={
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[color:var(--souq-primary)]/85 text-[color:var(--souq-gold-soft)] backdrop-blur-md">
                      <SectionIconView name={cat.icon} size={19} />
                    </span>
                  }
                  actionLabel={isAr ? "تثبيت هذا القالب" : "Install This Theme"}
                  href={installHref}
                  external
                  aspectClass="min-h-[290px]"
                />
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="rounded-3xl bg-white p-12 text-center shadow-[0_20px_50px_-24px_rgba(17,46,77,0.16)]">
              <p className="font-display text-lg font-black text-[color:var(--souq-primary)]">
                {isAr ? "لم يتم العثور على قطاع مطابق" : "No matching category found"}
              </p>
              <button
                type="button"
                onClick={() => setAddOpen(true)}
                className="btn btn-gold mt-4"
              >
                <Plus size={15} />
                <span>{isAr ? "أضفه الآن كقطاع جديد" : "Add It As a New Category"}</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Runtime "+ Add New Category / Theme" Modal */}
      <AnimatePresence>
        {addOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[220] flex items-center justify-center overflow-y-auto bg-[#081526]/75 p-3 sm:p-5 backdrop-blur-sm"
            onClick={() => setAddOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.3, ease: easeOutExpo }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-white p-6 text-[color:var(--souq-primary)] shadow-[0_32px_90px_-20px_rgba(8,21,38,0.65)]"
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[color:var(--souq-gold)]">
                    {isAr ? "إضافة فورية للمكتبة" : "RUNTIME THEME BUILDER"}
                  </p>
                  <h3 className="font-display text-xl font-black">
                    {isAr ? "إضافة قطاع أو ثيم جديد" : "Add New Category / Theme"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setAddOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--souq-mist)]"
                  aria-label="Close"
                >
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleAdd} className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-extrabold">
                    {isAr ? "اسم القطاع / الثيم" : "Category / Theme Name"}
                  </label>
                  <input
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder={isAr ? "مثال: متاجر الصيدليات والفيتامينات" : "e.g., Pharmacy & Wellness"}
                    className="w-full rounded-xl bg-[var(--souq-mist)] px-3.5 py-2.5 text-sm font-semibold outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-extrabold">
                    {isAr ? "وصف مختصر" : "Description"}
                  </label>
                  <textarea
                    rows={2}
                    value={descInput}
                    onChange={(e) => setDescInput(e.target.value)}
                    placeholder={isAr ? "وصف سريع لهذا القالب..." : "Short pitch for this category..."}
                    className="w-full rounded-xl bg-[var(--souq-mist)] px-3.5 py-2.5 text-sm outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-extrabold">
                      {isAr ? "المجموعة" : "Group"}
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
                      {isAr ? "عدد القوالب" : "Templates"}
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
                    {isAr ? "الأيقونة" : "Icon"}
                  </label>
                  <div className="grid grid-cols-8 gap-1.5">
                    {PICKABLE_ICONS.map((ic) => (
                      <button
                        key={ic}
                        type="button"
                        onClick={() => setIconInput(ic)}
                        className={`flex h-9 items-center justify-center rounded-xl transition ${
                          iconInput === ic
                            ? "bg-[color:var(--souq-primary)] text-[color:var(--souq-gold-soft)]"
                            : "bg-[var(--souq-mist)] text-[color:var(--souq-primary)]"
                        }`}
                      >
                        <SectionIconView name={ic} size={16} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-extrabold">
                    {isAr ? "صورة الغلاف" : "Cover Photo"}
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
                    className="rounded-xl bg-[var(--souq-mist)] px-4 py-2.5 text-xs font-extrabold"
                  >
                    {isAr ? "إلغاء" : "Cancel"}
                  </button>
                  <button type="submit" className="btn btn-gold">
                    <Plus size={14} />
                    <span>{isAr ? "إضافة للمكتبة" : "Save Category"}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* SuperAdmin Hero & Page Colors Drawer */}
      <AnimatePresence>
        {adminMode && pageEditorOpen ? (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPageEditorOpen(false)}
              className="fixed inset-0 z-50 bg-[#081526]/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: isAr ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: isAr ? "-100%" : "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 end-0 z-50 flex w-full max-w-md flex-col bg-white text-[#0B1F35] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <h3 className="text-sm font-black">
                  {isAr ? "تعديل صفحة الثيمات (النصوص والصور)" : "Edit Themes Page (Text & Images)"}
                </h3>
                <button
                  type="button"
                  onClick={() => setPageEditorOpen(false)}
                  aria-label="Close"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto p-5">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#354E68]">
                    {isAr ? "عنوان الهيرو" : "Hero Heading"}
                  </label>
                  <input
                    type="text"
                    value={isAr ? themesPage.titleAr : themesPage.titleEn}
                    onChange={(e) =>
                      updateInnerPage(
                        "themes",
                        isAr ? { titleAr: e.target.value } : { titleEn: e.target.value },
                      )
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#1D7893]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#354E68]">
                    {isAr ? "الوصف الفرعي" : "Hero Subheading"}
                  </label>
                  <textarea
                    rows={3}
                    value={isAr ? themesPage.subtitleAr : themesPage.subtitleEn}
                    onChange={(e) =>
                      updateInnerPage(
                        "themes",
                        isAr ? { subtitleAr: e.target.value } : { subtitleEn: e.target.value },
                      )
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#1D7893]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold">
                    <ImageIcon size={13} />
                    <span>{isAr ? "صورة الهيرو بانر" : "Hero Banner Image"}</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={themesPage.heroImage}
                      onChange={(e) => updateInnerPage("themes", { heroImage: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#1D7893]"
                    />
                    <input
                      ref={heroUploadRef}
                      type="file"
                      accept="image/*"
                      onChange={handleHeroUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => heroUploadRef.current?.click()}
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold hover:bg-slate-50"
                    >
                      <Upload size={13} />
                      <span>{isAr ? "رفع" : "Upload"}</span>
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {CURATED_IMAGES.slice(0, 6).map((img) => (
                      <button
                        key={`th-hero-${img.id}`}
                        type="button"
                        onClick={() => updateInnerPage("themes", { heroImage: img.src })}
                        className="rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-semibold hover:border-[#1D7893]"
                      >
                        {isAr ? img.labelAr : img.labelEn}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#354E68]">
                      {isAr ? "لون الخلفية" : "Background"}
                    </label>
                    <input
                      type="color"
                      value={themesPage.bgColor || "#F4F8FA"}
                      onChange={(e) => updateInnerPage("themes", { bgColor: e.target.value })}
                      className="h-10 w-full cursor-pointer rounded-xl border border-slate-300 bg-white p-1"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#354E68]">
                      {isAr ? "لون النص" : "Text Color"}
                    </label>
                    <input
                      type="color"
                      value={themesPage.textColor || "#0B1F35"}
                      onChange={(e) => updateInnerPage("themes", { textColor: e.target.value })}
                      className="h-10 w-full cursor-pointer rounded-xl border border-slate-300 bg-white p-1"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => {
                    resetInnerPage("themes");
                    resetThemeCardOverrides();
                    notify(isAr ? "تمت استعادة الإعدادات الافتراضية" : "Reset to defaults", "success");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold hover:bg-slate-50"
                >
                  <RotateCcw size={13} />
                  <span>{isAr ? "استعادة الكل" : "Reset All"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPageEditorOpen(false)}
                  className="rounded-xl bg-[#112E4D] px-4 py-2 text-xs font-extrabold text-white"
                >
                  {isAr ? "تم" : "Done"}
                </button>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>

      {/* SuperAdmin Single Theme Card Editor Modal */}
      <AnimatePresence>
        {adminMode && editingCard ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[220] flex items-center justify-center overflow-y-auto bg-[#081526]/75 p-3 sm:p-5 backdrop-blur-sm"
            onClick={() => setEditingCardId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md space-y-4 rounded-3xl bg-white p-6 text-[#0B1F35] shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black">
                  {isAr ? "تعديل بطاقة الثيم (نص + صورة)" : "Edit Theme Card (Text & Image)"}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingCardId(null)}
                  aria-label="Close"
                  className="rounded-full p-1.5 hover:bg-slate-100"
                >
                  <X size={16} />
                </button>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#354E68]">
                  {isAr ? "اسم القطاع / الثيم" : "Theme Title"}
                </label>
                <input
                  type="text"
                  value={isAr ? editingCard.nameAr : editingCard.nameEn}
                  onChange={(e) =>
                    updateThemeCardOverride(
                      editingCard.id,
                      isAr ? { nameAr: e.target.value } : { nameEn: e.target.value },
                    )
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#1D7893]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#354E68]">
                  {isAr ? "الوصف" : "Description"}
                </label>
                <textarea
                  rows={2}
                  value={isAr ? editingCard.descAr : editingCard.descEn}
                  onChange={(e) =>
                    updateThemeCardOverride(
                      editingCard.id,
                      isAr ? { descAr: e.target.value } : { descEn: e.target.value },
                    )
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#1D7893]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#354E68]">
                  {isAr ? "صورة البطاقة (رابط أو رفع)" : "Card Photo (URL or Upload)"}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editingCard.image}
                    onChange={(e) =>
                      updateThemeCardOverride(editingCard.id, { image: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#1D7893]"
                  />
                  <input
                    ref={cardUploadRef}
                    type="file"
                    accept="image/*"
                    onChange={handleCardImageUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => cardUploadRef.current?.click()}
                    className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold hover:bg-slate-50"
                  >
                    <Upload size={13} />
                    <span>{isAr ? "رفع" : "Upload"}</span>
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {CURATED_IMAGES.slice(0, 6).map((img) => (
                    <button
                      key={`card-img-${img.id}`}
                      type="button"
                      onClick={() => updateThemeCardOverride(editingCard.id, { image: img.src })}
                      className="rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-semibold hover:border-[#1D7893]"
                    >
                      {isAr ? img.labelAr : img.labelEn}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setEditingCardId(null)}
                  className="rounded-xl bg-[#112E4D] px-4 py-2 text-xs font-extrabold text-white"
                >
                  {isAr ? "حفظ وإغلاق" : "Save & Close"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
