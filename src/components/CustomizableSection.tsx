"use client";

import {
  ArrowDown,
  ArrowUp,
  Copy,
  Plus,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import {
  useEffect,
  useRef,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import type { Locale } from "@/i18n/config";
import {
  DEFAULT_CUSTOMIZER_CONFIG,
  SECTION_META,
  SectionIconView,
  buildShadowCss,
  useSectionConfig,
  useStoreCustomizer,
  type SectionId,
} from "@/lib/storeCustomizer";
import {
  buildInnerElScopedCss,
  innerStylesToCssVars,
} from "@/lib/innerElementStyles";
import { HoverRevealImageCard, ModernSweepCard } from "./MotionPrimitives";

/** Auto-tag common landmarks so every section supports click-to-edit inners */
const AUTO_INNER_TAGS: Array<{ sel: string; elId: string }> = [
  { sel: ".souq-eyebrow", elId: "eyebrow" },
  { sel: ".souq-title", elId: "title" },
  { sel: ".souq-lead", elId: "subtitle" },
  { sel: ".sp-sweep-card", elId: "card" },
  { sel: ".sp-hover-card", elId: "card" },
  { sel: ".btn.btn-dark, .btn.btn-gold, a.btn-dark, a.btn-gold", elId: "btnPrimary" },
  { sel: ".btn.btn-outline, a.btn-outline, .btn.btn-ghost", elId: "btnSecondary" },
];

const NATIVE_IMAGE_SECTIONS = new Set<SectionId>([
  "hero",
  "offerBanner",
  "advancedFeatures",
  "contactInfo",
  "dualBenefits",
  "dashboardFeatures",
  "cursorTour",
  "bentoBuild",
  "processDraw",
  "beforeAfter",
  "services",
  "portfolio",
  "invite",
]);

export function CustomizableSection({
  sectionId,
  locale,
  children,
  className = "",
  id,
  blockKey,
  isDuplicate = false,
}: {
  sectionId: SectionId;
  locale: Locale;
  children: ReactNode;
  className?: string;
  id?: string;
  blockKey?: string;
  isDuplicate?: boolean;
}) {
  const { section, openEditor, editOverlay } = useSectionConfig(sectionId);
  const {
    adminMode,
    drawerOpen,
    selectedSection,
    setSelectedSection,
    setActiveTab,
    setDrawerOpen,
    moveSectionUp,
    moveSectionDown,
    duplicateSectionBlock,
    removeDuplicateBlock,
    removeSectionItem,
    resetSection,
    clearSectionEditing,
    updateSection,
    selectedInnerCardId,
    setSelectedInnerCardId,
    selectedInnerElId,
    setSelectedInnerElId,
    selectInnerCard,
    selectInnerEl,
  } = useStoreCustomizer();
  const meta = SECTION_META.find((m) => m.id === sectionId);
  const isAr = locale === "ar";
  const isSelected = editOverlay && selectedSection === sectionId;
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = wrapRef.current;
    if (!root) return;

    for (const { sel, elId } of AUTO_INNER_TAGS) {
      root.querySelectorAll(sel).forEach((node) => {
        const el = node as HTMLElement;
        if (el.closest(".section-quick-edit-btn")) return;
        if (!el.getAttribute("data-inner-el")) {
          el.setAttribute("data-inner-el", elId);
        }
      });
    }

    const live = adminMode && (editOverlay || drawerOpen);
    root.querySelectorAll("[data-inner-el]").forEach((node) => {
      const el = node as HTMLElement;
      const id = el.getAttribute("data-inner-el");
      const on =
        live &&
        selectedSection === sectionId &&
        Boolean(id) &&
        selectedInnerElId === id;
      el.classList.toggle("is-inner-selected", on);
    });
  }, [
    adminMode,
    drawerOpen,
    editOverlay,
    sectionId,
    selectedInnerElId,
    selectedSection,
    section.innerStyles,
    children,
  ]);

  if (!section.visible) return null;

  const hasBgColor = Boolean(section.bgColor);
  const hasBgImage = Boolean(section.bgImage || section.mobileBgImage);
  const hasMobileBgImage = Boolean(section.mobileBgImage);
  const hasTextColor = Boolean(section.textColor);
  const hasAccentColor = Boolean(section.accentColor);
  const hasCardBg = Boolean(section.cardBg);
  const hasCardText = Boolean(section.cardText);
  const hasIconColor = Boolean(section.iconColor);
  const hasButtonBg = Boolean(section.buttonBg);
  const hasButtonText = Boolean(section.buttonText);
  const hasInnerChrome =
    hasCardBg || hasCardText || hasIconColor || hasButtonBg || hasButtonText;

  const customStyle: CSSProperties = {};
  const vars = customStyle as Record<string, string>;

  if (hasBgColor) {
    customStyle.background = section.bgColor;
    vars["--sec-bg"] = section.bgColor;
    vars["--bg-section-alt"] = section.bgColor;
    vars["--souq-mist"] = section.bgColor;
  }

  if (hasTextColor) {
    customStyle.color = section.textColor;
    vars["--sec-text"] = section.textColor;
    vars["--souq-primary"] = section.textColor;
    vars["--souq-deep"] = section.textColor;
    vars["--souq-text"] = section.textColor;
    vars["--souq-text-muted"] = section.textColor;
  }

  if (hasAccentColor) {
    vars["--sec-accent"] = section.accentColor;
    vars["--souq-accent"] = section.accentColor;
    vars["--souq-accent-soft"] = section.accentColor;
    vars["--souq-gold"] = section.accentColor;
    vars["--souq-gold-soft"] = section.accentColor;
    vars["--souq-mid"] = section.accentColor;
  }

  if (hasCardBg) vars["--sec-card-bg"] = section.cardBg;
  if (hasCardText) vars["--sec-card-text"] = section.cardText;
  if (hasIconColor) vars["--sec-icon-color"] = section.iconColor;
  if (hasButtonBg) vars["--sec-btn-bg"] = section.buttonBg;
  if (hasButtonText) vars["--sec-btn-text"] = section.buttonText;

  Object.assign(vars, innerStylesToCssVars(section.innerStyles));

  if (section.shadowMode === "custom") {
    vars["--sec-card-shadow"] = buildShadowCss(section.shadowColor || "#0B1F35", "medium");
  }

  if (section.roundedMode === "custom") {
    vars["--sec-radius"] = `${section.borderRadiusPx}px`;
  }

  if (section.overlayColor) {
    vars["--souq-img-overlay-color"] = section.overlayColor;
    vars["--sec-overlay-color"] = section.overlayColor;
  }

  const scopedInnerCss = buildInnerElScopedCss(sectionId, section.innerStyles);

  // Click inner el / card → select with animation; otherwise select the whole section
  const handleSectionSelectClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!adminMode || (!drawerOpen && !editOverlay)) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest("input, textarea, select, label")) return;
    const innerEl = target?.closest("[data-inner-el]") as HTMLElement | null;
    if (innerEl) {
      const elId = innerEl.getAttribute("data-inner-el");
      if (elId) {
        e.preventDefault();
        e.stopPropagation();
        selectInnerEl(sectionId, elId);
        return;
      }
    }
    const inner = target?.closest("[data-inner-card]") as HTMLElement | null;
    if (inner) {
      const cardId = inner.getAttribute("data-inner-card");
      if (cardId) {
        e.preventDefault();
        e.stopPropagation();
        selectInnerCard(sectionId, cardId);
        return;
      }
    }
    if (target?.closest("a, button")) return;
    setSelectedSection(sectionId);
    setSelectedInnerCardId(null);
    setSelectedInnerElId(null);
    setActiveTab("sections");
  };

  const spacingClass =
    section.spacing === "compact"
      ? "[&_.souq-section]:py-8"
      : section.spacing === "spacious"
        ? "[&_.souq-section]:py-24"
        : "";

  const alignClass =
    section.align === "center"
      ? "text-center"
      : section.align === "start"
        ? "text-start"
        : section.align === "end"
          ? "text-end"
          : "";

  return (
    <div
      ref={wrapRef}
      id={id}
      onClick={handleSectionSelectClick}
      data-section-id={sectionId}
      data-section-layout={section.layout}
      data-section-align={section.align !== "inherit" ? section.align : undefined}
      data-section-spacing={section.spacing !== "normal" ? section.spacing : undefined}
      data-has-bg={hasBgColor ? "true" : undefined}
      data-has-bg-image={hasBgImage ? "true" : undefined}
      data-has-text={hasTextColor ? "true" : undefined}
      data-has-accent={hasAccentColor ? "true" : undefined}
      data-has-inner-chrome={hasInnerChrome ? "true" : undefined}
      data-selected-inner={selectedInnerCardId && isSelected ? selectedInnerCardId : undefined}
      data-selected-el={selectedInnerElId && isSelected ? selectedInnerElId : undefined}
      data-sec-shadow={section.shadowMode !== "inherit" ? section.shadowMode : undefined}
      data-sec-rounded={section.roundedMode === "off" ? "off" : undefined}
      data-sec-radius-custom={section.roundedMode === "custom" ? "true" : undefined}
      data-sec-overlay={section.overlayMode !== "inherit" ? section.overlayMode : undefined}
      data-sec-overlay-tint={section.overlayColor ? "true" : undefined}
      style={customStyle}
      className={`customizable-section-wrap group/sec relative overflow-x-clip ${spacingClass} ${alignClass} ${
        isSelected
          ? "ring-2 ring-inset ring-[color:var(--souq-gold)]"
          : editOverlay
            ? "ring-1 ring-inset ring-[color:var(--souq-accent)]/40"
            : ""
      } ${className}`.trim()}
    >
      {scopedInnerCss ? (
        <style dangerouslySetInnerHTML={{ __html: scopedInnerCss }} />
      ) : null}
      {hasBgImage ? (
        <>
          {section.bgImage ? (
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${
                hasMobileBgImage ? "hidden md:block" : ""
              }`}
              style={{
                backgroundImage: `url("${section.bgImage}")`,
                backgroundSize: section.bgImageSize || "cover",
                backgroundPosition: section.bgImagePosition || "center",
                backgroundRepeat: section.bgImageRepeat || "no-repeat",
              }}
            >
              <div
                className={`sp-media-scrim absolute inset-0 ${hasBgColor ? "" : "sp-media-scrim--full"}`}
                style={
                  hasBgColor
                    ? { background: section.bgColor, opacity: 0.65 }
                    : undefined
                }
              />
            </div>
          ) : null}
          {hasMobileBgImage ? (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-0 overflow-hidden md:hidden"
              style={{
                backgroundImage: `url("${section.mobileBgImage}")`,
                backgroundSize: section.bgImageSize || "cover",
                backgroundPosition: section.bgImagePosition || "center",
                backgroundRepeat: section.bgImageRepeat || "no-repeat",
              }}
            >
              <div
                className={`sp-media-scrim absolute inset-0 ${hasBgColor ? "" : "sp-media-scrim--full"}`}
                style={
                  hasBgColor
                    ? { background: section.bgColor, opacity: 0.65 }
                    : undefined
                }
              />
            </div>
          ) : null}
        </>
      ) : null}

      {/* Admin-Only Quick Floating Toolbar per Section: Edit, Up, Down, Copy/Duplicate, Add */}
      {editOverlay ? (
        <div className="section-quick-edit-btn flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openEditor();
            }}
            className="inline-flex items-center gap-1.5"
            title={isAr ? "تخصيص هذا القسم" : "Customize this section"}
          >
            <SlidersHorizontal size={12} />
            <span>{meta ? (isAr ? meta.nameAr : meta.nameEn) : sectionId}</span>
          </button>

          {sectionId !== "footer" ? (
            <>
              <span className="h-3 w-px bg-white/25" aria-hidden />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  moveSectionUp(sectionId);
                }}
                className="rounded p-0.5 text-white/90 transition hover:bg-white/15"
                title={isAr ? "تحريك للأعلى" : "Move Section Up"}
                aria-label={isAr ? "تحريك للأعلى" : "Move Up"}
              >
                <ArrowUp size={12} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  moveSectionDown(sectionId);
                }}
                className="rounded p-0.5 text-white/90 transition hover:bg-white/15"
                title={isAr ? "تحريك للأسفل" : "Move Section Down"}
                aria-label={isAr ? "تحريك للأسفل" : "Move Down"}
              >
                <ArrowDown size={12} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  duplicateSectionBlock(sectionId);
                }}
                className="rounded p-0.5 text-[color:var(--souq-accent-soft)] transition hover:bg-white/15"
                title={isAr ? "نسخ / تكرار القسم" : "Duplicate / Copy Section"}
                aria-label={isAr ? "نسخ القسم" : "Duplicate Section"}
              >
                <Copy size={12} />
              </button>
            </>
          ) : null}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedSection(sectionId);
              setActiveTab("sections");
              setDrawerOpen(true);
            }}
            className="rounded p-0.5 text-[color:var(--souq-gold-soft)] transition hover:bg-white/15"
            title={isAr ? "تنسيق القسم" : "Section style"}
            aria-label={isAr ? "تنسيق" : "Style"}
          >
            <SlidersHorizontal size={12} />
          </button>

          {isDuplicate && blockKey ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                removeDuplicateBlock(blockKey);
              }}
              className="rounded p-0.5 text-rose-300 transition hover:bg-rose-500/30"
              title={isAr ? "حذف النسخة" : "Remove Copy"}
            >
              <Trash2 size={12} />
            </button>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                resetSection(sectionId);
              }}
              className="rounded p-0.5 text-rose-300 transition hover:bg-rose-500/30"
              title={isAr ? "إعادة ضبط التنسيق" : "Reset section style"}
            >
              <Trash2 size={12} />
            </button>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              clearSectionEditing(sectionId);
            }}
            className="rounded px-1 py-0.5 text-[9px] font-black uppercase tracking-wide text-amber-200 transition hover:bg-amber-500/25"
            title={isAr ? "مسح التعديل" : "Clear editing"}
          >
            {isAr ? "مسح" : "Clear"}
          </button>

          <span className="h-3 w-px bg-white/25" aria-hidden />
          <label
            className="inline-flex cursor-pointer items-center gap-1 rounded px-1 py-0.5 text-[10px] font-bold text-white/90 transition hover:bg-white/15"
            title={isAr ? "لون خلفية القسم" : "Section BG color"}
            onClick={(e) => e.stopPropagation()}
          >
            <input
              type="color"
              value={section.bgColor?.startsWith("#") ? section.bgColor : "#112E4D"}
              onChange={(e) => updateSection(sectionId, { bgColor: e.target.value })}
              className="h-3.5 w-3.5 cursor-pointer border-0 bg-transparent p-0"
            />
            <span>BG</span>
          </label>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openEditor();
            }}
            className="inline-flex items-center gap-1 text-[color:var(--souq-gold-soft)]"
          >
            <Plus size={12} />
            <span>{isAr ? "إضافة" : "Add"}</span>
          </button>
        </div>
      ) : null}

      <div className="relative z-[1]">
        {children}

        {/* Featured Section Image Banner when SuperAdmin sets a custom image on sections without a native single photo slot */}
        {!NATIVE_IMAGE_SECTIONS.has(sectionId) &&
        Boolean(section.image) &&
        section.image !== DEFAULT_CUSTOMIZER_CONFIG.sections[sectionId]?.image ? (
          <div className="souq-container pb-10">
            <div className="sp-media-stage relative overflow-hidden rounded-[var(--radius-xl)] shadow-[var(--souq-card-shadow)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={section.image}
                alt={section.customTitle || (meta ? (isAr ? meta.nameAr : meta.nameEn) : sectionId)}
                className="h-[260px] w-full object-cover sm:h-[340px]"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        ) : null}

        {/* Runtime Custom Items Added by User to This Section */}
        {section.customItems.length > 0 ? (
          <div className="souq-container pb-12">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {section.customItems.map((item) => (
                <div key={item.id} className="relative">
                  {item.image ? (
                    <HoverRevealImageCard
                      src={item.image}
                      alt={item.title}
                      kicker={item.tag || (isAr ? "مضاف حديثاً" : "Added Item")}
                      title={item.title}
                      body={item.body}
                      aspectClass="min-h-[290px]"
                      badge={
                        item.icon ? (
                          <span
                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-md"
                            style={{ background: "var(--souq-primary)" }}
                          >
                            <SectionIconView
                              name={item.icon}
                              size={17}
                              style={{ color: "var(--souq-accent-soft)" }}
                            />
                          </span>
                        ) : undefined
                      }
                    />
                  ) : (
                    <ModernSweepCard variant="white" className="h-full p-7">
                      <div className="mb-4 flex items-center justify-between">
                        <span
                          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl"
                          style={{
                            background: "var(--souq-mist)",
                            color: "var(--souq-primary)",
                          }}
                        >
                          <SectionIconView name={item.icon || "sparkles"} size={19} />
                        </span>
                        {item.tag ? (
                          <span
                            className="text-xs font-extrabold uppercase tracking-wider"
                            style={{ color: "var(--souq-gold)" }}
                          >
                            {item.tag}
                          </span>
                        ) : null}
                      </div>
                      <h3 className="font-display text-xl font-extrabold text-[color:var(--souq-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[color:var(--souq-text-muted)]">
                        {item.body}
                      </p>
                    </ModernSweepCard>
                  )}

                  {editOverlay ? (
                    <button
                      type="button"
                      onClick={() => removeSectionItem(sectionId, item.id)}
                      className="absolute end-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-rose-600 text-white shadow-lg transition hover:scale-105"
                      title={isAr ? "حذف العنصر" : "Remove item"}
                    >
                      <Trash2 size={13} />
                    </button>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
