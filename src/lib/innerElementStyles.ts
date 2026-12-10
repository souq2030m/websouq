/** Full chrome for one selectable inner element inside a section */
export type InnerElStyle = {
  bg: string;
  /** If set, used as CSS background (overrides solid bg) e.g. linear-gradient(...) */
  gradient: string;
  text: string;
  iconColor: string;
  iconBg: string;
  borderColor: string;
  borderWidthPx: number;
  borderRadiusPx: number;
  shadowColor: string;
  shadowMode: "inherit" | "off" | "soft" | "medium" | "strong";
  hoverBg: string;
  hoverText: string;
  hoverBorder: string;
};

export type InnerElMeta = {
  id: string;
  labelAr: string;
  labelEn: string;
};

export const EMPTY_INNER_EL_STYLE: InnerElStyle = {
  bg: "",
  gradient: "",
  text: "",
  iconColor: "",
  iconBg: "",
  borderColor: "",
  borderWidthPx: 0,
  borderRadiusPx: -1,
  shadowColor: "",
  shadowMode: "inherit",
  hoverBg: "",
  hoverText: "",
  hoverBorder: "",
};

/** Shared slots every section can use */
export const COMMON_INNER_ELS: InnerElMeta[] = [
  { id: "eyebrow", labelAr: "العنوان الصغير", labelEn: "Eyebrow / Label" },
  { id: "title", labelAr: "العنوان الرئيسي", labelEn: "Title" },
  { id: "subtitle", labelAr: "الوصف", labelEn: "Subtitle" },
  { id: "card", labelAr: "البطاقات", labelEn: "Cards" },
  { id: "cardIcon", labelAr: "أيقونة البطاقة", labelEn: "Card Icon" },
  { id: "cardTitle", labelAr: "عنوان البطاقة", labelEn: "Card Title" },
  { id: "cardBody", labelAr: "نص البطاقة", labelEn: "Card Body" },
  { id: "btnPrimary", labelAr: "الزر الرئيسي", labelEn: "Primary Button" },
  { id: "btnSecondary", labelAr: "الزر الثانوي", labelEn: "Secondary Button" },
  { id: "banner", labelAr: "شريط أسفل القسم", labelEn: "Bottom Banner" },
  { id: "bannerText", labelAr: "نص الشريط", labelEn: "Banner Text" },
];

const EXTRA_BY_SECTION: Record<string, InnerElMeta[]> = {
  categories: [
    { id: "btnAdd", labelAr: "زر إضافة قطاع", labelEn: "Add Category Button" },
    { id: "btnExplore", labelAr: "زر استكشاف الكل", labelEn: "Explore All Button" },
    { id: "cardBtn", labelAr: "زر تثبيت البطاقة", labelEn: "Card Install Button" },
  ],
  hero: [
    { id: "cta", labelAr: "أزرار الهيرو", labelEn: "Hero CTAs" },
    { id: "slideCard", labelAr: "شريحة السلايدر", labelEn: "Slide Panel" },
  ],
  pricing: [
    { id: "planCard", labelAr: "بطاقة الباقة", labelEn: "Plan Card" },
    { id: "price", labelAr: "السعر", labelEn: "Price" },
  ],
  footer: [
    { id: "link", labelAr: "روابط الفوتر", labelEn: "Footer Links" },
    { id: "social", labelAr: "أيقونات التواصل", labelEn: "Social Icons" },
  ],
};

export function getInnerElsForSection(sectionId: string): InnerElMeta[] {
  const extra = EXTRA_BY_SECTION[sectionId] ?? [];
  const seen = new Set<string>();
  const out: InnerElMeta[] = [];
  for (const el of [...COMMON_INNER_ELS, ...extra]) {
    if (seen.has(el.id)) continue;
    seen.add(el.id);
    out.push(el);
  }
  return out;
}

export function normalizeInnerElStyle(raw: unknown): InnerElStyle {
  if (!raw || typeof raw !== "object") return { ...EMPTY_INNER_EL_STYLE };
  const r = raw as Partial<InnerElStyle>;
  return {
    bg: typeof r.bg === "string" ? r.bg : "",
    gradient: typeof r.gradient === "string" ? r.gradient : "",
    text: typeof r.text === "string" ? r.text : "",
    iconColor: typeof r.iconColor === "string" ? r.iconColor : "",
    iconBg: typeof r.iconBg === "string" ? r.iconBg : "",
    borderColor: typeof r.borderColor === "string" ? r.borderColor : "",
    borderWidthPx:
      typeof r.borderWidthPx === "number" && Number.isFinite(r.borderWidthPx)
        ? Math.max(0, Math.min(12, r.borderWidthPx))
        : 0,
    borderRadiusPx:
      typeof r.borderRadiusPx === "number" && Number.isFinite(r.borderRadiusPx)
        ? Math.max(-1, Math.min(64, r.borderRadiusPx))
        : -1,
    shadowColor: typeof r.shadowColor === "string" ? r.shadowColor : "",
    shadowMode:
      r.shadowMode === "off" ||
      r.shadowMode === "soft" ||
      r.shadowMode === "medium" ||
      r.shadowMode === "strong"
        ? r.shadowMode
        : "inherit",
    hoverBg: typeof r.hoverBg === "string" ? r.hoverBg : "",
    hoverText: typeof r.hoverText === "string" ? r.hoverText : "",
    hoverBorder: typeof r.hoverBorder === "string" ? r.hoverBorder : "",
  };
}

export function normalizeInnerStylesMap(
  raw: unknown,
): Record<string, InnerElStyle> {
  if (!raw || typeof raw !== "object") return {};
  const out: Record<string, InnerElStyle> = {};
  for (const [key, val] of Object.entries(raw as Record<string, unknown>)) {
    if (!key) continue;
    out[key] = normalizeInnerElStyle(val);
  }
  return out;
}

function shadowCss(color: string, mode: InnerElStyle["shadowMode"]): string {
  if (mode === "off" || mode === "inherit") return "";
  const c = color || "rgba(11,31,53,0.28)";
  if (mode === "soft") return `0 10px 28px -14px ${c}`;
  if (mode === "strong") return `0 28px 64px -18px ${c}`;
  return `0 18px 44px -16px ${c}`;
}

/** Inline style object for a data-inner-el node */
export function innerElToReactStyle(
  style: InnerElStyle | undefined,
): Record<string, string> {
  if (!style) return {};
  const out: Record<string, string> = {};
  if (style.gradient) out.background = style.gradient;
  else if (style.bg) out.background = style.bg;
  if (style.text) out.color = style.text;
  if (style.borderColor) {
    out.borderColor = style.borderColor;
    out.borderStyle = "solid";
    out.borderWidth = `${Math.max(1, style.borderWidthPx || 1)}px`;
  } else if (style.borderWidthPx > 0) {
    out.borderWidth = `${style.borderWidthPx}px`;
    out.borderStyle = "solid";
  }
  if (style.borderRadiusPx >= 0) out.borderRadius = `${style.borderRadiusPx}px`;
  const sh = shadowCss(style.shadowColor, style.shadowMode);
  if (sh) out.boxShadow = sh;
  if (style.shadowMode === "off") out.boxShadow = "none";
  return out;
}

/** CSS custom properties on section wrap for global class hooks */
export function innerStylesToCssVars(
  map: Record<string, InnerElStyle> | undefined,
): Record<string, string> {
  const vars: Record<string, string> = {};
  if (!map) return vars;
  for (const [id, style] of Object.entries(map)) {
    const p = `--el-${id}`;
    if (style.gradient) vars[`${p}-bg`] = style.gradient;
    else if (style.bg) vars[`${p}-bg`] = style.bg;
    if (style.text) vars[`${p}-text`] = style.text;
    if (style.iconColor) vars[`${p}-icon`] = style.iconColor;
    if (style.iconBg) vars[`${p}-icon-bg`] = style.iconBg;
    if (style.borderColor) vars[`${p}-border`] = style.borderColor;
    if (style.borderRadiusPx >= 0) vars[`${p}-radius`] = `${style.borderRadiusPx}px`;
    if (style.hoverBg) vars[`${p}-hover-bg`] = style.hoverBg;
    if (style.hoverText) vars[`${p}-hover-text`] = style.hoverText;
    if (style.hoverBorder) vars[`${p}-hover-border`] = style.hoverBorder;
    const sh = shadowCss(style.shadowColor, style.shadowMode);
    if (sh) vars[`${p}-shadow`] = sh;
    if (style.shadowMode === "off") vars[`${p}-shadow`] = "none";
  }
  return vars;
}

/** Scoped CSS rules injected per section for [data-inner-el] + hover */
export function buildInnerElScopedCss(
  sectionId: string,
  map: Record<string, InnerElStyle> | undefined,
): string {
  if (!map || Object.keys(map).length === 0) return "";
  const parts: string[] = [];
  for (const [id, style] of Object.entries(map)) {
    const sel = `.customizable-section-wrap[data-section-id="${sectionId}"] [data-inner-el="${id}"]`;
    const decls: string[] = [];
    if (style.gradient) decls.push(`background:${style.gradient}`);
    else if (style.bg) decls.push(`background:${style.bg}`, `background-color:${style.bg}`);
    if (style.text) decls.push(`color:${style.text}`);
    if (style.borderColor) {
      decls.push(`border-color:${style.borderColor}`);
      decls.push(`border-style:solid`);
      decls.push(`border-width:${Math.max(1, style.borderWidthPx || 1)}px`);
    }
    if (style.borderRadiusPx >= 0) decls.push(`border-radius:${style.borderRadiusPx}px`);
    const sh = shadowCss(style.shadowColor, style.shadowMode);
    if (style.shadowMode === "off") decls.push(`box-shadow:none`);
    else if (sh) decls.push(`box-shadow:${sh}`);
    if (decls.length) parts.push(`${sel}{${decls.join(";")}}`);

    const iconSel = `${sel} .sp-inner-icon, ${sel}.sp-inner-icon`;
    const iconDecls: string[] = [];
    if (style.iconColor) iconDecls.push(`color:${style.iconColor}`);
    if (style.iconBg) iconDecls.push(`background:${style.iconBg}`);
    if (iconDecls.length) parts.push(`${iconSel}{${iconDecls.join(";")}}`);

    const hoverDecls: string[] = [];
    if (style.hoverBg) hoverDecls.push(`background:${style.hoverBg}`, `background-color:${style.hoverBg}`);
    if (style.hoverText) hoverDecls.push(`color:${style.hoverText}`);
    if (style.hoverBorder) hoverDecls.push(`border-color:${style.hoverBorder}`);
    if (hoverDecls.length) parts.push(`${sel}:hover{${hoverDecls.join(";")}}`);
  }
  return parts.join("\n");
}

/** Migrate legacy cardBg/cardText/iconColor/button* into innerStyles */
export function migrateLegacyCardFields(section: {
  cardBg?: string;
  cardText?: string;
  iconColor?: string;
  buttonBg?: string;
  buttonText?: string;
  innerStyles?: Record<string, InnerElStyle>;
}): Record<string, InnerElStyle> {
  const map = { ...(section.innerStyles ?? {}) };
  const ensure = (id: string) => {
    if (!map[id]) map[id] = { ...EMPTY_INNER_EL_STYLE };
    return map[id];
  };
  if (section.cardBg) ensure("card").bg = section.cardBg;
  if (section.cardText) {
    ensure("card").text = section.cardText;
    ensure("cardTitle").text = section.cardText;
    ensure("cardBody").text = section.cardText;
  }
  if (section.iconColor) ensure("cardIcon").iconColor = section.iconColor;
  if (section.buttonBg) {
    ensure("btnPrimary").bg = section.buttonBg;
    ensure("cardBtn").bg = section.buttonBg;
    ensure("btnExplore").bg = section.buttonBg;
  }
  if (section.buttonText) {
    ensure("btnPrimary").text = section.buttonText;
    ensure("cardBtn").text = section.buttonText;
    ensure("btnExplore").text = section.buttonText;
  }
  return map;
}
