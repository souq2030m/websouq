"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  Award,
  Car,
  Coffee,
  Crown,
  Cpu,
  Flower2,
  Gem,
  Gift,
  Globe,
  Layers,
  LayoutDashboard,
  MessageCircle,
  Palette,
  Rocket,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Smartphone,
  Sofa,
  Sparkles,
  Store,
  TrendingUp,
  UtensilsCrossed,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  OFFICIAL_SOUQ_POINT_COLORS,
  buildThemeFromPalette,
  themeToCssVars,
  type FourColorPalette,
} from "@/lib/theme";
import {
  DEFAULT_PRICING_MATRIX,
  DEFAULT_PRICING_PLANS,
  DEFAULT_PRICING_STYLE,
  PRICING_DATA_VERSION,
  PRICING_STYLE_PRESETS,
  type EditablePricingPlan,
  type PricingCategoryIcon,
  type PricingCellStatus,
  type PricingCellValue,
  type PricingComparisonCategory,
  type PricingComparisonRow,
  type PricingPlanIcon,
  type PricingPlanTone,
  type PricingStyleConfig,
} from "@/lib/pricingData";
import {
  EMPTY_INNER_EL_STYLE,
  migrateLegacyCardFields,
  normalizeInnerElStyle,
  normalizeInnerStylesMap,
  type InnerElStyle,
} from "@/lib/innerElementStyles";
import {
  DEFAULT_BLOG_POSTS,
  DEFAULT_CONTACT_CONFIG,
  DEFAULT_INNER_PAGES,
  DEFAULT_MANAGED_PAGES,
  INNER_PAGE_META,
  MANAGED_PAGE_META,
  cloneContactConfig,
  cloneDefaultBlogPosts,
  cloneInnerPages,
  cloneManagedPages,
  type AboutPillarItem,
  type ContactPageConfig,
  type EditableBlogPost,
  type EditableInnerPageId,
  type EditableThemeCardOverride,
  type InnerPageConfig,
  type InstallStepOverride,
  type ManagedPageConfig,
  type ManagedPageId,
  type PageContentItem,
  type PageLayoutVariant,
  type ServiceCardItem,
} from "@/lib/pagesData";

export {
  DEFAULT_BLOG_POSTS,
  DEFAULT_CONTACT_CONFIG,
  DEFAULT_INNER_PAGES,
  DEFAULT_MANAGED_PAGES,
  INNER_PAGE_META,
  MANAGED_PAGE_META,
  type AboutPillarItem,
  type ContactPageConfig,
  type EditableBlogPost,
  type EditableInnerPageId,
  type EditableThemeCardOverride,
  type InnerPageConfig,
  type InstallStepOverride,
  type ManagedPageConfig,
  type ManagedPageId,
  type PageContentItem,
  type PageLayoutVariant,
  type ServiceCardItem,
};

export {
  DEFAULT_PRICING_MATRIX,
  DEFAULT_PRICING_PLANS,
  DEFAULT_PRICING_STYLE,
  PRICING_DATA_VERSION,
  PRICING_STYLE_PRESETS,
  type EditablePricingPlan,
  type PricingCategoryIcon,
  type PricingCellStatus,
  type PricingCellValue,
  type PricingComparisonCategory,
  type PricingComparisonRow,
  type PricingPlanIcon,
  type PricingPlanTone,
  type PricingStyleConfig,
};

export type PreviewDevice = "desktop" | "tablet" | "mobile";
export type LayoutVariant = "layout1" | "layout2" | "layout3";
export type MotionStyle = "smooth" | "energetic" | "minimal";
export type RadiusStyle = "sharp" | "modern" | "soft";
export type LogoMode = "official" | "monogram" | "custom";
export type ShadowStrength = "soft" | "medium" | "strong";
export type HeroShapeStyle = "auto" | "arch" | "diagonal" | "organic" | "circle" | "hexagon";

export const TOP_GOOGLE_FONTS_EN = [
  "Plus Jakarta Sans",
  "Inter",
  "Poppins",
  "Montserrat",
  "Outfit",
] as const;

export const TOP_GOOGLE_FONTS_AR = [
  "Cairo",
  "Tajawal",
  "IBM Plex Sans Arabic",
  "Almarai",
  "Changa",
] as const;

export type SectionId =
  | "hero"
  | "counters"
  | "categories"
  | "agencyShowcase"
  | "offerBanner"
  | "advancedFeatures"
  | "contactInfo"
  | "partners"
  | "dualBenefits"
  | "dashboardFeatures"
  | "cursorTour"
  | "bentoBuild"
  | "processDraw"
  | "beforeAfter"
  | "usVsThem"
  | "services"
  | "portfolio"
  | "pricing"
  | "blog"
  | "marketplaceExtras"
  | "reviews"
  | "invite"
  | "faq"
  | "footer";

export type HomeBlock = {
  key: string;
  sectionId: Exclude<SectionId, "footer">;
};

export const DEFAULT_HOME_BLOCKS: HomeBlock[] = [
  { key: "blk-hero", sectionId: "hero" },
  { key: "blk-counters", sectionId: "counters" },
  { key: "blk-categories", sectionId: "categories" },
  { key: "blk-agencyShowcase", sectionId: "agencyShowcase" },
  { key: "blk-offerBanner", sectionId: "offerBanner" },
  { key: "blk-advancedFeatures", sectionId: "advancedFeatures" },
  { key: "blk-contactInfo", sectionId: "contactInfo" },
  { key: "blk-partners", sectionId: "partners" },
  { key: "blk-dualBenefits", sectionId: "dualBenefits" },
  { key: "blk-dashboardFeatures", sectionId: "dashboardFeatures" },
  { key: "blk-cursorTour", sectionId: "cursorTour" },
  { key: "blk-bentoBuild", sectionId: "bentoBuild" },
  { key: "blk-processDraw", sectionId: "processDraw" },
  { key: "blk-beforeAfter", sectionId: "beforeAfter" },
  { key: "blk-usVsThem", sectionId: "usVsThem" },
  { key: "blk-services", sectionId: "services" },
  { key: "blk-portfolio", sectionId: "portfolio" },
  { key: "blk-pricing", sectionId: "pricing" },
  { key: "blk-blog", sectionId: "blog" },
  { key: "blk-marketplaceExtras", sectionId: "marketplaceExtras" },
  { key: "blk-reviews", sectionId: "reviews" },
  { key: "blk-invite", sectionId: "invite" },
  { key: "blk-faq", sectionId: "faq" },
];

export type IconKey =
  | "sparkles"
  | "rocket"
  | "store"
  | "layers"
  | "cpu"
  | "shield"
  | "zap"
  | "crown"
  | "palette"
  | "bag"
  | "trending"
  | "award"
  | "globe"
  | "chat"
  | "gift"
  | "dashboard"
  | "shirt"
  | "coffee"
  | "flower"
  | "smartphone"
  | "gem"
  | "sofa"
  | "car"
  | "food";

export const ICON_REGISTRY: Record<IconKey, LucideIcon> = {
  sparkles: Sparkles,
  rocket: Rocket,
  store: Store,
  layers: Layers,
  cpu: Cpu,
  shield: ShieldCheck,
  zap: Zap,
  crown: Crown,
  palette: Palette,
  bag: ShoppingBag,
  trending: TrendingUp,
  award: Award,
  globe: Globe,
  chat: MessageCircle,
  gift: Gift,
  dashboard: LayoutDashboard,
  shirt: Shirt,
  coffee: Coffee,
  flower: Flower2,
  smartphone: Smartphone,
  gem: Gem,
  sofa: Sofa,
  car: Car,
  food: UtensilsCrossed,
};

export const CURATED_IMAGES = [
  { id: "parallax-launch", labelAr: "بوتيك الرياض الفاخر", labelEn: "01 Riyadh Flagship Boutique", src: "/images/souq-parallax-launch.webp" },
  { id: "parallax-aistudio", labelAr: "استوديو التصوير الفاخر", labelEn: "02 Luxury Product Studio", src: "/images/souq-parallax-aistudio.webp" },
  { id: "parallax-growth", labelAr: "مكتب الرياض — أفق المملكة", labelEn: "03 Riyadh Executive Desk", src: "/images/souq-parallax-growth.webp" },
  { id: "parallax-scale", labelAr: "المركز المالي — المساء", labelEn: "04 Riyadh Financial Twilight", src: "/images/souq-parallax-scale.webp" },
  { id: "banner-payment", labelAr: "بانر الدفع والفوترة", labelEn: "05 Payment Terminal Banner", src: "/images/banners/banner-payment-terms.webp" },
  { id: "banner-shipping", labelAr: "بانر الشحن واللوجستيات", labelEn: "06 Fulfillment & Shipping Banner", src: "/images/banners/banner-shipping-terms.webp" },
  { id: "banner-privacy", labelAr: "بانر الخصوصية والأمان", labelEn: "07 Privacy & Security Banner", src: "/images/banners/banner-privacy-policy.webp" },
  { id: "banner-return", labelAr: "بانر الإرجاع والاسترداد", labelEn: "08 Returns & Care Banner", src: "/images/banners/banner-return-refund.webp" },
  { id: "banner-faq", labelAr: "بانر مركز المساعدة", labelEn: "09 Help Center & FAQ Banner", src: "/images/banners/banner-faq-help.webp" },
  { id: "banner-blog", labelAr: "بانر المدونة والتحرير", labelEn: "10 Editorial Blog Banner", src: "/images/banners/banner-blog-editorial.webp" },
  { id: "office-contact", labelAr: "مكتب الدعم والتواصل", labelEn: "11 Support Office Banner", src: "/images/souq-onboarding.webp" },
  { id: "coffee", labelAr: "متجر القهوة المختصة", labelEn: "12 Specialty Coffee", src: "/images/souq-coffee.webp" },
] as const;

export const GRADIENT_PRESETS = [
  {
    id: "navy-aqua",
    labelAr: "كحلي أكوا فاخر",
    labelEn: "Navy Aqua",
    value: "linear-gradient(135deg, #0B1F35 0%, #112E4D 52%, #2E7F8C 100%)",
  },
  {
    id: "navy-gold",
    labelAr: "كحلي وذهبي",
    labelEn: "Navy Gold",
    value: "linear-gradient(135deg, #112E4D 0%, #1E4466 55%, #C5A86E 100%)",
  },
  {
    id: "aqua-mist",
    labelAr: "أكوا فاتح ناعم",
    labelEn: "Aqua Mist",
    value: "linear-gradient(135deg, #F6FAFB 0%, #D9F1F3 52%, #FBF6EC 100%)",
  },
  {
    id: "gold-silk",
    labelAr: "حرير ذهبي",
    labelEn: "Champagne Silk",
    value: "linear-gradient(135deg, #FFFFFF 0%, #FBF5E8 55%, #EADBC0 100%)",
  },
  {
    id: "emerald-horizon",
    labelAr: "زمرد الدرعية",
    labelEn: "Emerald Horizon",
    value: "linear-gradient(135deg, #0B2B26 0%, #14534B 55%, #62BDB0 100%)",
  },
  {
    id: "sunset-royal",
    labelAr: "غروب ملكي",
    labelEn: "Royal Dusk",
    value: "linear-gradient(135deg, #1A1730 0%, #312B59 50%, #C5A86E 100%)",
  },
] as const;

export const COLOR_PRESETS: Array<{
  id: string;
  nameAr: string;
  nameEn: string;
  palette: FourColorPalette;
}> = [
  {
    id: "souq-point",
    nameAr: "سوق بوينت (الأصلي)",
    nameEn: "Souq Point Official",
    palette: OFFICIAL_SOUQ_POINT_COLORS,
  },
  {
    id: "riyadh-royal",
    nameAr: "الرياض الملكي",
    nameEn: "Riyadh Royal Sand",
    palette: { primary: "#16243D", accent: "#4EA5A8", gold: "#D4AF37", surface: "#FAF8F4" },
  },
  {
    id: "diriyah-emerald",
    nameAr: "زمرد الدرعية",
    nameEn: "Diriyah Emerald",
    palette: { primary: "#0F3D36", accent: "#62BDB0", gold: "#C8A45D", surface: "#F4FAF8" },
  },
  {
    id: "obsidian-aqua",
    nameAr: "كحلي عصري",
    nameEn: "Midnight Horizon",
    palette: { primary: "#0D1B2A", accent: "#56CFE1", gold: "#E0B462", surface: "#F5F8FC" },
  },
  {
    id: "desert-silk",
    nameAr: "حرير الصحراء",
    nameEn: "Desert Silk",
    palette: { primary: "#231F36", accent: "#74B9C2", gold: "#D4A36A", surface: "#FAF8FB" },
  },
];

export type CustomSectionItem = {
  id: string;
  title: string;
  body: string;
  tag?: string;
  image?: string;
  icon?: IconKey;
};

// EditablePricingPlan & comparison matrix types are re-exported from @/lib/pricingData

export type CustomCategoryTheme = {
  id: string;
  nameAr: string;
  nameEn: string;
  descAr: string;
  descEn: string;
  templatesCount: number;
  icon: IconKey;
  image: string;
  tag: "retail" | "luxury" | "food" | "services";
};

export type CustomBlogPost = {
  id: string;
  slug: string;
  titleAr: string;
  titleEn: string;
  excerptAr: string;
  excerptEn: string;
  contentAr: string;
  contentEn: string;
  categoryAr: string;
  categoryEn: string;
  readTimeAr: string;
  readTimeEn: string;
  date: string;
  image: string;
};

export type BgImageSize = "cover" | "contain" | "auto";
export type BgImagePosition = "center" | "top" | "bottom";
export type BgImageRepeat = "no-repeat" | "repeat";
export type ContentAlign = "inherit" | "start" | "center" | "end";
export type SectionSpacing = "compact" | "normal" | "spacious";
export type ButtonShape = "pill" | "rounded" | "sharp";
export type CustomizerTab = "sections" | "global" | "brand" | "navbar" | "system" | "logo" | "motion";

export type ToastNotice = {
  id: number;
  type: "success" | "alert" | "info";
  message: string;
};

export type TopbarConfig = {
  visible: boolean;
  bgColor: string;
  textColor: string;
  promoTextAr: string;
  promoTextEn: string;
};

export type NavbarConfig = {
  sticky: boolean;
  surface: "glass" | "solid" | "navy";
  bgColor: string;
  textColor: string;
  hoverColor: string;
  showContactBtn: boolean;
  ctaLabelAr: string;
  ctaLabelEn: string;
};

export type SystemConfig = {
  whatsappNumber: string;
  whatsappFloatVisible: boolean;
  phoneNumber: string;
  footerShowSocial: boolean;
  footerShowStores: boolean;
  footerCopyrightAr: string;
  footerCopyrightEn: string;
  popupEnabled: boolean;
  popupTitleAr: string;
  popupTitleEn: string;
  popupBodyAr: string;
  popupBodyEn: string;
  popupCtaAr: string;
  popupCtaEn: string;
  popupBgColor: string;
};

export type HeroSlidesConfig = {
  slider1: string[]; // 4-Chapter Parallax (4 slides)
  slider2: string[]; // Minimal Typography (3 slides)
  slider3: string[]; // Charts & Graphs (3 slides, optional background photos)
};

export type HeroSlideTextOverride = {
  titleAr?: string;
  titleEn?: string;
  subtitleAr?: string;
  subtitleEn?: string;
};

export type HeroSlideTextsConfig = {
  slider1: HeroSlideTextOverride[]; // 4 chapters (Giant Word + Tagline)
  slider2: HeroSlideTextOverride[]; // 3 slides (Big Headline + Subtitle)
  slider3: HeroSlideTextOverride[]; // 3 slides (Big Headline + Subtitle)
};

export const DEFAULT_HERO_SLIDES_MOBILE: HeroSlidesConfig = {
  slider1: ["", "", "", ""],
  slider2: ["", "", ""],
  slider3: ["", "", ""],
};

export const DEFAULT_HERO_SLIDE_TEXTS: HeroSlideTextsConfig = {
  slider1: [{}, {}, {}, {}],
  slider2: [{}, {}, {}],
  slider3: [{}, {}, {}],
};

export const HERO_SLIDE_PLACEHOLDERS: Record<
  keyof HeroSlidesConfig,
  Array<{ titleEn: string; titleAr: string; subtitleEn: string; subtitleAr: string }>
> = {
  slider1: [
    {
      titleEn: "LAUNCH",
      titleAr: "التأسيس",
      subtitleEn: "Launch Your Saudi Store in Minutes — Zero Code.",
      subtitleAr: "أطلق متجرك في السعودية بدقائق — بدون برمجة.",
    },
    {
      titleEn: "AI STUDIO",
      titleAr: "الذكاء",
      subtitleEn: "Turn Every Click Into a Real Sale.",
      subtitleAr: "ليس مجرد متجر — حوّل كل زيارة إلى مبيعة فعلية.",
    },
    {
      titleEn: "CONTROL",
      titleAr: "التحكم",
      subtitleEn: "One Dashboard. Unlimited Growth.",
      subtitleAr: "لوحة تحكم واحدة. نمو بلا حدود.",
    },
    {
      titleEn: "SCALE",
      titleAr: "التوسّع",
      subtitleEn: "Built for Ramadan & National Day Peaks.",
      subtitleAr: "جاهز لرمضان واليوم الوطني بدون توقف.",
    },
  ],
  slider2: [
    {
      titleEn: "Launch Your / Saudi Store / Zero Code.",
      titleAr: "أطلق متجرك / في السعودية / بدون برمجة.",
      subtitleEn: "Mada, Apple Pay, Tabby, Tamara & local shipping pre-connected.",
      subtitleAr: "مدى، Apple Pay، تابي، تمارا وشركات الشحن مربوطة وجاهزة.",
    },
    {
      titleEn: "Turn Every / Single Click / Into a Sale.",
      titleAr: "حوّل كل / زيارة فوراً / إلى مبيعة.",
      subtitleEn: "Built-in AI product creatives, WhatsApp ordering & social links.",
      subtitleAr: "استوديو تصميم بالذكاء الاصطناعي وطلبات واتساب مباشرة.",
    },
    {
      titleEn: "One Cockpit. / Unlimited / Growth.",
      titleAr: "لوحة واحدة. / نمو سريع / بلا حدود.",
      subtitleEn: "Manage multiple stores, inventory, coupons & reports.",
      subtitleAr: "أدر متاجرك والمخزون والكوبونات والتقارير من لوحة واحدة.",
    },
  ],
  slider3: [
    {
      titleEn: "Launch Your Store / In Minutes.",
      titleAr: "أطلق متجرك / خلال دقائق.",
      subtitleEn: "Mada, Apple Pay, Tabby, Tamara & local Saudi shipping ready.",
      subtitleAr: "مدى، Apple Pay، تابي، تمارا وشركات الشحن السعودية جاهزة.",
    },
    {
      titleEn: "Turn Every Click / Into a Sale.",
      titleAr: "حوّل كل زيارة / إلى مبيعة.",
      subtitleEn: "AI product creatives, WhatsApp ordering & Ramadan campaigns.",
      subtitleAr: "تصاميم منتجات ذكية وطلبات واتساب وعروض رمضان بضغطة زر.",
    },
    {
      titleEn: "One Dashboard. / Unlimited Growth.",
      titleAr: "لوحة واحدة. / نمو بلا حدود.",
      subtitleEn: "Manage stores, stock, coupons & ZATCA reports.",
      subtitleAr: "أدر متاجرك والمخزون والكوبونات وتقارير الزكاة.",
    },
  ],
};

export const DEFAULT_HERO_SLIDES: HeroSlidesConfig = {
  slider1: [
    "/images/souq-parallax-launch.webp",
    "/images/souq-parallax-aistudio.webp",
    "/images/souq-parallax-growth.webp",
    "/images/souq-parallax-scale.webp",
  ],
  slider2: [
    "/images/souq-parallax-launch.webp",
    "/images/souq-parallax-aistudio.webp",
    "/images/souq-parallax-scale.webp",
  ],
  slider3: [
    "/images/souq-parallax-launch.webp",
    "/images/souq-parallax-aistudio.webp",
    "/images/souq-parallax-growth.webp",
  ],
};

export type SectionImageSlotMeta = {
  index: number;
  labelAr: string;
  labelEn: string;
  defaultSrc: string;
};

export const SECTION_GALLERY_SLOTS: Partial<Record<SectionId, SectionImageSlotMeta[]>> = {
  agencyShowcase: [
    { index: 0, labelAr: "صورة القدرة 01 (الإطلاق)", labelEn: "Capability 01 (Launch)", defaultSrc: "/images/souq-parallax-launch.webp" },
    { index: 1, labelAr: "صورة القدرة 02 (الذكاء)", labelEn: "Capability 02 (AI Studio)", defaultSrc: "/images/souq-parallax-aistudio.webp" },
    { index: 2, labelAr: "صورة القدرة 03 (النمو)", labelEn: "Capability 03 (Growth)", defaultSrc: "/images/souq-parallax-growth.webp" },
    { index: 3, labelAr: "صورة القدرة 04 (التوسع)", labelEn: "Capability 04 (Scale)", defaultSrc: "/images/souq-parallax-scale.webp" },
  ],
  advancedFeatures: [
    { index: 0, labelAr: "بطاقة الميزة 01", labelEn: "Feature Card 01", defaultSrc: "/images/souq-ai-studio.webp" },
    { index: 1, labelAr: "بطاقة الميزة 02", labelEn: "Feature Card 02", defaultSrc: "/images/souq-onboarding.webp" },
    { index: 2, labelAr: "بطاقة الميزة 03", labelEn: "Feature Card 03", defaultSrc: "/images/souq-gifts.webp" },
  ],
  dualBenefits: [
    { index: 0, labelAr: "صورة التاجر", labelEn: "Merchant Panel Photo", defaultSrc: "/images/souq-onboarding.webp" },
    { index: 1, labelAr: "صورة المتسوق", labelEn: "Shopper Panel Photo", defaultSrc: "/images/souq-coffee.webp" },
  ],
  dashboardFeatures: [
    { index: 0, labelAr: "صورة العمليات (Ops)", labelEn: "Operations Tab Photo", defaultSrc: "/images/souq-onboarding.webp" },
    { index: 1, labelAr: "صورة النمو (Growth)", labelEn: "Growth Tab Photo", defaultSrc: "/images/souq-gifts.webp" },
    { index: 2, labelAr: "صورة التصميم (Design)", labelEn: "Design Tab Photo", defaultSrc: "/images/souq-ai-studio.webp" },
  ],
  cursorTour: [
    { index: 0, labelAr: "جولة 01", labelEn: "Tour Slide 01", defaultSrc: "/images/souq-onboarding.webp" },
    { index: 1, labelAr: "جولة 02", labelEn: "Tour Slide 02", defaultSrc: "/images/souq-ai-studio.webp" },
    { index: 2, labelAr: "جولة 03", labelEn: "Tour Slide 03", defaultSrc: "/images/souq-gifts.webp" },
    { index: 3, labelAr: "جولة 04", labelEn: "Tour Slide 04", defaultSrc: "/images/souq-coffee.webp" },
  ],
  beforeAfter: [
    { index: 0, labelAr: "صورة قبل (Before)", labelEn: "Before Photo", defaultSrc: "/images/souq-auto.webp" },
    { index: 1, labelAr: "صورة بعد (After)", labelEn: "After Photo", defaultSrc: "/images/souq-gifts.webp" },
  ],
  services: [
    { index: 0, labelAr: "خدمة 01", labelEn: "Service 01", defaultSrc: "/images/souq-hero-flagship.webp" },
    { index: 1, labelAr: "خدمة 02", labelEn: "Service 02", defaultSrc: "/images/souq-ai-studio.webp" },
    { index: 2, labelAr: "خدمة 03", labelEn: "Service 03", defaultSrc: "/images/souq-gifts.webp" },
    { index: 3, labelAr: "خدمة 04", labelEn: "Service 04", defaultSrc: "/images/souq-onboarding.webp" },
    { index: 4, labelAr: "خدمة 05", labelEn: "Service 05", defaultSrc: "/images/souq-coffee.webp" },
    { index: 5, labelAr: "خدمة 06", labelEn: "Service 06", defaultSrc: "/images/souq-auto.webp" },
  ],
  portfolio: [
    { index: 0, labelAr: "متجر 01 (هدايا)", labelEn: "Store 01 (Gifts)", defaultSrc: "/images/souq-gifts.webp" },
    { index: 1, labelAr: "متجر 02 (قهوة)", labelEn: "Store 02 (Coffee)", defaultSrc: "/images/souq-coffee.webp" },
    { index: 2, labelAr: "متجر 03 (سيارات)", labelEn: "Store 03 (Auto)", defaultSrc: "/images/souq-auto.webp" },
  ],
};

export type SectionConfig = {
  visible: boolean;
  layout: LayoutVariant;
  bgColor: string;
  bgImage: string;
  mobileBgImage?: string;
  bgImageSize: BgImageSize;
  bgImagePosition: BgImagePosition;
  bgImageRepeat: BgImageRepeat;
  align: ContentAlign;
  spacing: SectionSpacing;
  textColor: string;
  accentColor: string;
  /** Inner card / tile surface color (legacy — also synced into innerStyles.card) */
  cardBg: string;
  /** Inner card title / body text (legacy) */
  cardText: string;
  /** Icons inside cards / eyebrow (legacy) */
  iconColor: string;
  /** CTA / Install / button fill inside section (legacy) */
  buttonBg: string;
  /** CTA / Install / button label (legacy) */
  buttonText: string;
  /** Per-element styles: title, card, buttons, icons, banner, … */
  innerStyles: Record<string, InnerElStyle>;
  shadowMode: "inherit" | "off" | "custom";
  shadowColor: string;
  roundedMode: "inherit" | "off" | "custom";
  borderRadiusPx: number;
  overlayMode: "inherit" | "off" | "on";
  /** Per-section image scrim / overlay tint (empty = inherit global) */
  overlayColor: string;
  image: string;
  galleryImages?: string[];
  icon: IconKey;
  customTitle: string;
  customSubtitle: string;
  customItems: CustomSectionItem[];
};

export type LogoConfig = {
  mode: LogoMode;
  customUrl: string;
  height: number;
  brandNameAr: string;
  brandNameEn: string;
  showFrame: boolean;
};

export type StoreCustomizerConfig = {
  palette: FourColorPalette;
  pageBgColor: string;
  pageBgImage: string;
  pageBgSize: BgImageSize;
  pageBgRepeat: BgImageRepeat;
  globalAlign: "start" | "center" | "end";
  fontScale: number;
  headingScale: number;
  heroTitleScale: number;
  mobileFontScale: number;
  mobileHeadingScale: number;
  mobileHeroTitleScale: number;
  fontFamilyEn: string;
  fontFamilyAr: string;
  buttonShape: ButtonShape;
  buttonBgColor: string;
  buttonTextColor: string;
  buttonHoverBgColor: string;
  animationsEnabled: boolean;
  carouselAutoPlay: boolean;
  carouselIntervalSec: number;
  shadowEnabled: boolean;
  shadowColor: string;
  shadowStrength: ShadowStrength;
  roundedEnabled: boolean;
  borderRadiusPx: number;
  radiusStyle: RadiusStyle;
  motionStyle: MotionStyle;
  imageOverlayEnabled: boolean;
  imageOverlayOpacity: number;
  /** Global tint for image card / hero / media scrims */
  imageOverlayColor: string;
  heroVideoEnabled: boolean;
  heroVideoUrl: string;
  heroShowPrimaryBtn: boolean;
  heroPrimaryBtnUrl: string;
  heroShowSecondaryBtn: boolean;
  heroSecondaryBtnUrl: string;
  heroShapeStyle: HeroShapeStyle;
  heroSlides: HeroSlidesConfig;
  heroSlidesMobile: HeroSlidesConfig;
  heroSlideTexts: HeroSlideTextsConfig;
  inlineTextOverrides: Record<string, string>;
  inlineFontSizeOverrides: Record<string, number>;
  inlineOffsetYOverrides: Record<string, number>;
  inlineTextAlignOverrides: Record<string, "left" | "center" | "right">;
  topbar: TopbarConfig;
  navbar: NavbarConfig;
  system: SystemConfig;
  logo: LogoConfig;
  homeBlocks: HomeBlock[];
  pricingVersion: number;
  pricingPlans: EditablePricingPlan[];
  pricingMatrix: PricingComparisonCategory[];
  pricingStyle: PricingStyleConfig;
  customCategories: CustomCategoryTheme[];
  customBlogPosts: CustomBlogPost[];
  blogPosts: EditableBlogPost[];
  managedPages: Record<ManagedPageId, ManagedPageConfig>;
  innerPages: Record<EditableInnerPageId, InnerPageConfig>;
  themeCardOverrides: Record<string, EditableThemeCardOverride>;
  installStepOverrides: Record<string, InstallStepOverride>;
  contactConfig: ContactPageConfig;
  sections: Record<SectionId, SectionConfig>;
};

export const OFFICIAL_LOGO_PATH = "/images/souq-point-logo.png";
export const OFFICIAL_LOGO_LIGHT_PATH = "/images/souq-point-logo-light.png";

export const DEFAULT_HERO_VIDEO_URL = "/videos/souq-hero-cinema.mp4";

// DEFAULT_PRICING_PLANS & DEFAULT_PRICING_MATRIX are imported & re-exported from @/lib/pricingData

export type SectionMeta = {
  id: SectionId;
  nameAr: string;
  nameEn: string;
  supportsImage: boolean;
  layouts: {
    layout1: { ar: string; en: string };
    layout2: { ar: string; en: string };
    layout3: { ar: string; en: string };
  };
};

export const SECTION_META: SectionMeta[] = [
  {
    id: "hero",
    nameAr: "السلايدر الرئيسي (٣ تصاميم)",
    nameEn: "Hero Sliders (01 · 02 · 03)",
    supportsImage: true,
    layouts: {
      layout1: { ar: "سلايدر ١ · بارالاكس رباعي", en: "Slider 01 · 4-Parallax" },
      layout2: { ar: "سلايدر ٢ · فيديو سينمائي", en: "Slider 02 · Cinema Video" },
      layout3: { ar: "سلايدر ٣ · أشكال عصرية", en: "Slider 03 · Modern Shapes" },
    },
  },
  {
    id: "counters",
    nameAr: "الأرقام والإحصائيات",
    nameEn: "Stats & Counters",
    supportsImage: false,
    layouts: {
      layout1: { ar: "شريط كحلي عائم", en: "Navy Ribbon" },
      layout2: { ar: "بطاقات زجاجية", en: "4-Card Glass" },
      layout3: { ar: "شريط تحريري أنيق", en: "Editorial Strip" },
    },
  },
  {
    id: "categories",
    nameAr: "القطاعات والثيمات (10+)",
    nameEn: "Categories & Themes",
    supportsImage: true,
    layouts: {
      layout1: { ar: "شبكة ١٠ قطاعات بهوفر", en: "10-Category Hover Grid" },
      layout2: { ar: "أيقونات وبطاقات مدمجة", en: "Icon Cards Matrix" },
      layout3: { ar: "عرض تحريري مميز", en: "Editorial Showcase" },
    },
  },
  {
    id: "agencyShowcase",
    nameAr: "استوديو الوكالة الإبداعية",
    nameEn: "Modern Agency Studio",
    supportsImage: true,
    layouts: {
      layout1: { ar: "مسرح الوكالة التفاعلي 3D", en: "3D Agency Stage" },
      layout2: { ar: "قائمة قدرات سينمائية", en: "Editorial Capabilities" },
      layout3: { ar: "شبكة بنتو إبداعية", en: "Creative Bento Grid" },
    },
  },
  {
    id: "offerBanner",
    nameAr: "شريط العرض الخاص",
    nameEn: "Offer Banner",
    supportsImage: true,
    layouts: {
      layout1: { ar: "بطاقة عرض كحلية", en: "Signature Banner" },
      layout2: { ar: "عرض بصورة جانبية", en: "Split Showcase" },
      layout3: { ar: "شريط ذهبي مضغوط", en: "Gold Ribbon" },
    },
  },
  {
    id: "advancedFeatures",
    nameAr: "المزايا المتقدمة والذكاء",
    nameEn: "Advanced AI Features",
    supportsImage: true,
    layouts: {
      layout1: { ar: "صور كاملة بهوفر + شبكة", en: "Hover Images + Grid" },
      layout2: { ar: "أيقونات وصور (بنتو)", en: "Icons + Image Bento" },
      layout3: { ar: "نص وصور تحريرية", en: "Editorial Text + Image" },
    },
  },
  {
    id: "contactInfo",
    nameAr: "معلومات التواصل السريع",
    nameEn: "Quick Contact Bar",
    supportsImage: false,
    layouts: {
      layout1: { ar: "بطاقات تواصل", en: "Contact Cards" },
      layout2: { ar: "شريط مدمج", en: "Compact Strip" },
      layout3: { ar: "عرض كحلي", en: "Dark Highlight" },
    },
  },
  {
    id: "partners",
    nameAr: "شركاء الدفع والشحن",
    nameEn: "Partners & Payments",
    supportsImage: false,
    layouts: {
      layout1: { ar: "مسارات متحركة", en: "Motion Marquee" },
      layout2: { ar: "شبكة متوازنة", en: "Structured Grid" },
      layout3: { ar: "عرض كحلي فاخر", en: "Dark Showcase" },
    },
  },
  {
    id: "dualBenefits",
    nameAr: "مزايا التاجر والمتسوق",
    nameEn: "Merchant & Shopper",
    supportsImage: true,
    layouts: {
      layout1: { ar: "مقارنة مزدوجة بالصور", en: "Dual Media Panels" },
      layout2: { ar: "تبويبات تفاعلية", en: "Interactive Tabs" },
      layout3: { ar: "قائمة مرقمة عصرية", en: "Editorial Split" },
    },
  },
  {
    id: "dashboardFeatures",
    nameAr: "أدوات إدارة المتجر",
    nameEn: "Store Tools",
    supportsImage: true,
    layouts: {
      layout1: { ar: "صورة هوفر + أيقونات", en: "Image + Icons Mix" },
      layout2: { ar: "قائمة عريضة بعمودين", en: "2-Col Feature List" },
      layout3: { ar: "أشرطة أيقونات مدمجة", en: "Compact Strips" },
    },
  },
  {
    id: "cursorTour",
    nameAr: "الجولة التفاعلية الحية",
    nameEn: "Interactive Store Tour",
    supportsImage: true,
    layouts: {
      layout1: { ar: "جولة تفاعلية كاملة", en: "Interactive Stage" },
      layout2: { ar: "عرض عريض", en: "Wide Showcase" },
      layout3: { ar: "تخطيط مدمج", en: "Compact Tour" },
    },
  },
  {
    id: "bentoBuild",
    nameAr: "شبكة بناء المتجر (بنتو)",
    nameEn: "Store Build Bento",
    supportsImage: false,
    layouts: {
      layout1: { ar: "شبكة بنتو ذكية", en: "Smart Bento" },
      layout2: { ar: "عرض متناظر", en: "Balanced Grid" },
      layout3: { ar: "بطاقات داكنة", en: "Dark Bento" },
    },
  },
  {
    id: "processDraw",
    nameAr: "خطوات الإطلاق السريع",
    nameEn: "Launch Steps",
    supportsImage: false,
    layouts: {
      layout1: { ar: "مسار خطوات متدرج", en: "Step Timeline" },
      layout2: { ar: "شبكة خطوات", en: "Step Grid" },
      layout3: { ar: "قائمة أفقية", en: "Horizontal Flow" },
    },
  },
  {
    id: "beforeAfter",
    nameAr: "مقارنة قبل وبعد",
    nameEn: "Before & After",
    supportsImage: true,
    layouts: {
      layout1: { ar: "سلايدر مقارنة تفاعلي", en: "Interactive Slider" },
      layout2: { ar: "عرض جنباً إلى جنب", en: "Side Comparison" },
      layout3: { ar: "بطاقات مقارنة", en: "Card Compare" },
    },
  },
  {
    id: "usVsThem",
    nameAr: "لماذا سوق بوينت؟",
    nameEn: "Us vs Others",
    supportsImage: false,
    layouts: {
      layout1: { ar: "جدول مقارنة مباشر", en: "Comparison Table" },
      layout2: { ar: "بطاقات مزدوجة", en: "Dual Cards" },
      layout3: { ar: "قائمة مميزات", en: "Feature Matrix" },
    },
  },
  {
    id: "services",
    nameAr: "خدمات المنصة",
    nameEn: "Platform Services",
    supportsImage: true,
    layouts: {
      layout1: { ar: "صور كاملة بسحب أفقي", en: "Hover Image Track" },
      layout2: { ar: "بنتو صور وأيقونات", en: "Image + Icon Bento" },
      layout3: { ar: "بطاقات صفوف عصرية", en: "Editorial List" },
    },
  },
  {
    id: "portfolio",
    nameAr: "معرض المتاجر الحية",
    nameEn: "Live Store Portfolio",
    supportsImage: true,
    layouts: {
      layout1: { ar: "معرض هوفر غير متماثل", en: "Hover Gallery Split" },
      layout2: { ar: "شبكة ٣ صور بهوفر", en: "3-Col Hover Gallery" },
      layout3: { ar: "بطاقات أفقية فاخرة", en: "Horizontal Editorial" },
    },
  },
  {
    id: "pricing",
    nameAr: "الباقات والأسعار",
    nameEn: "Pricing Plans",
    supportsImage: false,
    layouts: {
      layout1: { ar: "بطاقات الباقات الثلاث", en: "3-Col Tier Cards" },
      layout2: { ar: "إبراز الباقة الاحترافية", en: "Navy Highlight" },
      layout3: { ar: "صفوف مقارنة أفقية", en: "Horizontal Tiers" },
    },
  },
  {
    id: "blog",
    nameAr: "المدونة والمقالات",
    nameEn: "Blog & Insights",
    supportsImage: true,
    layouts: {
      layout1: { ar: "بطاقات صور كاملة بهوفر", en: "Hover Image Cards" },
      layout2: { ar: "مقال بارز + قائمة", en: "Featured + Grid" },
      layout3: { ar: "صفوف تحريرية مفصلة", en: "Editorial Rows" },
    },
  },
  {
    id: "marketplaceExtras",
    nameAr: "تطبيقات وإضافات المتجر",
    nameEn: "Marketplace Apps",
    supportsImage: false,
    layouts: {
      layout1: { ar: "شبكة التطبيقات", en: "Apps Grid" },
      layout2: { ar: "صفوف إضافات", en: "Plugin Rows" },
      layout3: { ar: "عرض مميز", en: "Featured Apps" },
    },
  },
  {
    id: "reviews",
    nameAr: "آراء التجار",
    nameEn: "Merchant Reviews",
    supportsImage: false,
    layouts: {
      layout1: { ar: "عرض مميز متبدل", en: "Featured Shuffle" },
      layout2: { ar: "شبكة ٣ بطاقات", en: "3-Col Grid" },
      layout3: { ar: "اقتباسات تحريرية", en: "Editorial Quotes" },
    },
  },
  {
    id: "invite",
    nameAr: "طلب الدعوة والتسجيل",
    nameEn: "Invite & Onboarding",
    supportsImage: true,
    layouts: {
      layout1: { ar: "صورة + نموذج", en: "Split Media Form" },
      layout2: { ar: "نموذج مركزي نظيف", en: "Centered Card" },
      layout3: { ar: "خلفية كحلية فاخرة", en: "Navy Showcase" },
    },
  },
  {
    id: "faq",
    nameAr: "الأسئلة الشائعة",
    nameEn: "FAQ Section",
    supportsImage: false,
    layouts: {
      layout1: { ar: "قائمة منسدلة كلاسيكية", en: "Classic Accordion" },
      layout2: { ar: "شبكة عمودين", en: "2-Column Grid" },
      layout3: { ar: "بطاقات مفتوحة منظمة", en: "Open Cards" },
    },
  },
  {
    id: "footer",
    nameAr: "التذييل (Footer)",
    nameEn: "Footer Section",
    supportsImage: false,
    layouts: {
      layout1: { ar: "تذييل كحلي فاخر (٤ أعمدة)", en: "4-Col Luxury Navy" },
      layout2: { ar: "تذييل مركزي عصري", en: "Centered Editorial" },
      layout3: { ar: "تذييل فاتح ناعم", en: "Light Surface Footer" },
    },
  },
];

function makeSection(icon: IconKey, image = ""): SectionConfig {
  return {
    visible: true,
    layout: "layout1",
    bgColor: "",
    bgImage: "",
    bgImageSize: "cover",
    bgImagePosition: "center",
    bgImageRepeat: "no-repeat",
    align: "inherit",
    spacing: "normal",
    textColor: "",
    accentColor: "",
    cardBg: "",
    cardText: "",
    iconColor: "",
    buttonBg: "",
    buttonText: "",
    innerStyles: {},
    shadowMode: "inherit",
    shadowColor: "#0B1F35",
    roundedMode: "inherit",
    borderRadiusPx: 24,
    overlayMode: "inherit",
    overlayColor: "",
    image,
    icon,
    customTitle: "",
    customSubtitle: "",
    customItems: [],
  };
}

export const DEFAULT_CUSTOMIZER_CONFIG: StoreCustomizerConfig = {
  palette: OFFICIAL_SOUQ_POINT_COLORS,
  pageBgColor: "",
  pageBgImage: "",
  pageBgSize: "cover",
  pageBgRepeat: "no-repeat",
  globalAlign: "start",
  fontScale: 100,
  headingScale: 100,
  heroTitleScale: 100,
  mobileFontScale: 100,
  mobileHeadingScale: 100,
  mobileHeroTitleScale: 100,
  fontFamilyEn: "",
  fontFamilyAr: "",
  buttonShape: "pill",
  buttonBgColor: "",
  buttonTextColor: "",
  buttonHoverBgColor: "",
  animationsEnabled: true,
  carouselAutoPlay: true,
  carouselIntervalSec: 6,
  shadowEnabled: true,
  shadowColor: "#0B1F35",
  shadowStrength: "medium",
  roundedEnabled: true,
  borderRadiusPx: 24,
  radiusStyle: "modern",
  motionStyle: "smooth",
  imageOverlayEnabled: true,
  imageOverlayOpacity: 92,
  imageOverlayColor: "#0B1F35",
  heroVideoEnabled: false,
  heroVideoUrl: DEFAULT_HERO_VIDEO_URL,
  heroShowPrimaryBtn: true,
  heroPrimaryBtnUrl: "",
  heroShowSecondaryBtn: true,
  heroSecondaryBtnUrl: "",
  heroShapeStyle: "auto",
  heroSlides: DEFAULT_HERO_SLIDES,
  heroSlidesMobile: DEFAULT_HERO_SLIDES_MOBILE,
  heroSlideTexts: DEFAULT_HERO_SLIDE_TEXTS,
  inlineTextOverrides: {},
  inlineFontSizeOverrides: {},
  inlineOffsetYOverrides: {},
  inlineTextAlignOverrides: {},
  topbar: {
    visible: true,
    bgColor: "",
    textColor: "",
    promoTextAr: "",
    promoTextEn: "",
  },
  navbar: {
    sticky: true,
    surface: "glass",
    bgColor: "",
    textColor: "",
    hoverColor: "",
    showContactBtn: true,
    ctaLabelAr: "",
    ctaLabelEn: "",
  },
  system: {
    whatsappNumber: "+966500000000",
    whatsappFloatVisible: true,
    phoneNumber: "+966500000000",
    footerShowSocial: true,
    footerShowStores: true,
    footerCopyrightAr: "",
    footerCopyrightEn: "",
    popupEnabled: false,
    popupTitleAr: "عرض الإطلاق الحصري — عمولة مبيعات 0%",
    popupTitleEn: "Exclusive Launch Offer — 0% Sales Commission",
    popupBodyAr: "أطلق متجرك الإلكتروني اليوم بباقات تبدأ من 100 ريال شهرياً مع ربط فوري لمدى وأبل باي وتمارا.",
    popupBodyEn: "Launch your Saudi online store today with plans starting at 100 SAR/mo and instant Mada, Apple Pay & Tamara.",
    popupCtaAr: "أطلق متجرك الآن",
    popupCtaEn: "Launch Your Store",
    popupBgColor: "#112E4D",
  },
  logo: {
    mode: "official",
    customUrl: OFFICIAL_LOGO_PATH,
    height: 44,
    brandNameAr: "سوق بوينت",
    brandNameEn: "Souq Point",
    showFrame: false,
  },
  homeBlocks: DEFAULT_HOME_BLOCKS,
  pricingVersion: PRICING_DATA_VERSION,
  pricingPlans: DEFAULT_PRICING_PLANS,
  pricingMatrix: DEFAULT_PRICING_MATRIX,
  pricingStyle: DEFAULT_PRICING_STYLE,
  customCategories: [],
  customBlogPosts: [],
  blogPosts: DEFAULT_BLOG_POSTS,
  managedPages: DEFAULT_MANAGED_PAGES,
  innerPages: DEFAULT_INNER_PAGES,
  themeCardOverrides: {},
  installStepOverrides: {},
  contactConfig: DEFAULT_CONTACT_CONFIG,
  sections: {
    hero: makeSection("rocket", "/images/souq-hero-flagship.webp"),
    counters: makeSection("trending"),
    categories: makeSection("palette", "/images/souq-hero-flagship.webp"),
    agencyShowcase: makeSection("sparkles", "/images/souq-ai-studio.webp"),
    offerBanner: makeSection("gift", "/images/souq-ai-studio.webp"),
    advancedFeatures: makeSection("cpu", "/images/souq-ai-studio.webp"),
    contactInfo: makeSection("chat"),
    partners: makeSection("globe"),
    dualBenefits: makeSection("store", "/images/souq-onboarding.webp"),
    dashboardFeatures: makeSection("dashboard", "/images/souq-onboarding.webp"),
    cursorTour: makeSection("zap", "/images/souq-hero-flagship.webp"),
    bentoBuild: makeSection("layers"),
    processDraw: makeSection("rocket"),
    beforeAfter: makeSection("sparkles", "/images/souq-gifts.webp"),
    usVsThem: makeSection("shield"),
    services: makeSection("layers", "/images/souq-hero-flagship.webp"),
    portfolio: makeSection("bag", "/images/souq-gifts.webp"),
    pricing: makeSection("crown"),
    blog: makeSection("sparkles", "/images/souq-ai-studio.webp"),
    marketplaceExtras: makeSection("bag"),
    reviews: makeSection("award"),
    invite: makeSection("sparkles", "/images/souq-onboarding.webp"),
    faq: makeSection("chat"),
    footer: makeSection("store"),
  },
};

const STORAGE_KEY = "souq_point_customizer_v5";
const ADMIN_STORAGE_KEY = "souq_point_admin_mode_v1";

function hexToRgba(hex: string, alpha: number) {
  const clean = hex.replace("#", "").trim();
  if (clean.length !== 6) return `rgba(11, 31, 53, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
    return `rgba(11, 31, 53, ${alpha})`;
  }
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function buildShadowCss(color: string, strength: ShadowStrength) {
  if (strength === "soft") {
    return `0 12px 30px -14px ${hexToRgba(color, 0.16)}`;
  }
  if (strength === "strong") {
    return `0 32px 76px -18px ${hexToRgba(color, 0.42)}`;
  }
  return `0 22px 54px -20px ${hexToRgba(color, 0.28)}`;
}

type CopiedSectionStyle = Pick<
  SectionConfig,
  | "bgColor"
  | "bgImage"
  | "bgImageSize"
  | "bgImagePosition"
  | "bgImageRepeat"
  | "align"
  | "spacing"
  | "textColor"
  | "accentColor"
  | "cardBg"
  | "cardText"
  | "iconColor"
  | "buttonBg"
  | "buttonText"
  | "shadowMode"
  | "shadowColor"
  | "roundedMode"
  | "borderRadiusPx"
  | "overlayMode"
  | "overlayColor"
>;

export type ServerPersistStatus = "idle" | "saving" | "saved" | "error";

type CustomizerContextValue = {
  config: StoreCustomizerConfig;
  adminMode: boolean;
  adminEmail: string | null;
  setAdminMode: (v: boolean) => void;
  customizerBtnVisible: boolean;
  setCustomizerBtnVisible: (v: boolean) => void;
  logoutSuperAdmin: () => Promise<void>;
  serverPersistStatus: ServerPersistStatus;
  flushServerPersist: () => Promise<boolean>;
  toast: ToastNotice | null;
  notify: (message: string, type?: ToastNotice["type"]) => void;
  dismissToast: () => void;
  popupPreviewOpen: boolean;
  setPopupPreviewOpen: (v: boolean) => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  activeTab: CustomizerTab;
  setActiveTab: (tab: CustomizerTab) => void;
  selectedSection: SectionId;
  setSelectedSection: (id: SectionId) => void;
  selectedInnerCardId: string | null;
  setSelectedInnerCardId: (id: string | null) => void;
  selectedInnerElId: string | null;
  setSelectedInnerElId: (id: string | null) => void;
  selectInnerCard: (sectionId: SectionId, cardId: string) => void;
  selectInnerEl: (sectionId: SectionId, elId: string) => void;
  updateInnerElStyle: (sectionId: SectionId, elId: string, partial: Partial<InnerElStyle>) => void;
  clearInnerElStyle: (sectionId: SectionId, elId: string) => void;
  openSectionEditor: (id: SectionId, scrollToSection?: boolean) => void;
  device: PreviewDevice;
  setDevice: (device: PreviewDevice) => void;
  editOverlay: boolean;
  setEditOverlay: (v: boolean) => void;
  inlineEditEnabled: boolean;
  setInlineEditEnabled: (v: boolean) => void;
  updateHeroSlideImage: (
    sliderKey: keyof HeroSlidesConfig,
    index: number,
    url: string,
  ) => void;
  updateHeroSlideMobileImage: (
    sliderKey: keyof HeroSlidesConfig,
    index: number,
    url: string,
  ) => void;
  updateHeroSlideText: (
    sliderKey: keyof HeroSlidesConfig,
    index: number,
    partial: Partial<HeroSlideTextOverride>,
  ) => void;
  resetHeroSlides: () => void;
  updateSectionGalleryImage: (id: SectionId, index: number, url: string) => void;
  setInlineTextOverride: (key: string, text: string) => void;
  removeInlineTextOverride: (key: string) => void;
  setInlineFontSizeOverride: (key: string, sizePx: number) => void;
  removeInlineFontSizeOverride: (key: string) => void;
  setInlineOffsetYOverride: (key: string, offsetPx: number) => void;
  removeInlineOffsetYOverride: (key: string) => void;
  setInlineTextAlignOverride: (key: string, align: "left" | "center" | "right") => void;
  removeInlineTextAlignOverride: (key: string) => void;
  resetAllInlineTextOverrides: () => void;
  copiedStyle: CopiedSectionStyle | null;
  copySectionStyle: (id: SectionId) => void;
  pasteSectionStyle: (id: SectionId) => void;
  moveSectionUp: (id: SectionId) => void;
  moveSectionDown: (id: SectionId) => void;
  duplicateSectionBlock: (id: SectionId) => void;
  removeDuplicateBlock: (blockKey: string) => void;
  updatePalette: (partial: Partial<FourColorPalette>) => void;
  updatePageBg: (partial: {
    pageBgColor?: string;
    pageBgImage?: string;
    pageBgSize?: BgImageSize;
    pageBgRepeat?: BgImageRepeat;
  }) => void;
  updateGlobalStyle: (partial: {
    globalAlign?: "start" | "center" | "end";
    fontScale?: number;
    headingScale?: number;
    heroTitleScale?: number;
    mobileFontScale?: number;
    mobileHeadingScale?: number;
    mobileHeroTitleScale?: number;
    fontFamilyEn?: string;
    fontFamilyAr?: string;
    buttonShape?: ButtonShape;
    buttonBgColor?: string;
    buttonTextColor?: string;
    buttonHoverBgColor?: string;
    animationsEnabled?: boolean;
    carouselAutoPlay?: boolean;
    carouselIntervalSec?: number;
    shadowEnabled?: boolean;
    shadowColor?: string;
    shadowStrength?: ShadowStrength;
    roundedEnabled?: boolean;
    borderRadiusPx?: number;
    imageOverlayEnabled?: boolean;
    imageOverlayOpacity?: number;
    imageOverlayColor?: string;
    heroVideoEnabled?: boolean;
    heroVideoUrl?: string;
    heroShowPrimaryBtn?: boolean;
    heroPrimaryBtnUrl?: string;
    heroShowSecondaryBtn?: boolean;
    heroSecondaryBtnUrl?: string;
    heroShapeStyle?: HeroShapeStyle;
  }) => void;
  updateTopbar: (partial: Partial<TopbarConfig>) => void;
  updateNavbar: (partial: Partial<NavbarConfig>) => void;
  updateSystem: (partial: Partial<SystemConfig>) => void;
  applyPreset: (palette: FourColorPalette) => void;
  updateLogo: (partial: Partial<LogoConfig>) => void;
  updateRadius: (radius: RadiusStyle) => void;
  updateMotion: (motion: MotionStyle) => void;
  updateSection: (id: SectionId, partial: Partial<SectionConfig>) => void;
  addSectionItem: (id: SectionId, item: Omit<CustomSectionItem, "id">) => void;
  removeSectionItem: (id: SectionId, itemId: string) => void;
  updatePricingPlan: (planId: string, partial: Partial<EditablePricingPlan>) => void;
  addPricingPlan: (plan: Omit<EditablePricingPlan, "id">) => void;
  removePricingPlan: (planId: string) => void;
  resetPricingPlans: () => void;
  updatePricingStyle: (partial: Partial<PricingStyleConfig>) => void;
  updatePricingCategory: (
    catId: string,
    partial: Partial<Omit<PricingComparisonCategory, "id" | "rows">>,
  ) => void;
  addPricingCategory: (cat: {
    titleAr: string;
    titleEn: string;
    icon: PricingCategoryIcon;
  }) => void;
  removePricingCategory: (catId: string) => void;
  updatePricingRow: (
    catId: string,
    rowId: string,
    partial: Partial<Omit<PricingComparisonRow, "id" | "values">>,
  ) => void;
  updatePricingCell: (
    catId: string,
    rowId: string,
    planId: string,
    cell: Partial<PricingCellValue>,
  ) => void;
  addPricingRow: (
    catId: string,
    row: {
      labelAr: string;
      labelEn: string;
      values?: Record<string, PricingCellValue>;
    },
  ) => void;
  removePricingRow: (catId: string, rowId: string) => void;
  addCustomCategory: (cat: Omit<CustomCategoryTheme, "id">) => void;
  removeCustomCategory: (catId: string) => void;
  addCustomBlogPost: (post: Omit<CustomBlogPost, "id" | "slug">) => void;
  removeCustomBlogPost: (postId: string) => void;
  upsertBlogPost: (post: EditableBlogPost) => void;
  deleteBlogPost: (postId: string) => void;
  resetBlogPosts: () => void;
  updateManagedPage: (
    pageId: ManagedPageId,
    partial: Partial<Omit<ManagedPageConfig, "id" | "routeSlug">>,
  ) => void;
  updateInnerPage: (
    pageId: EditableInnerPageId,
    partial: Partial<Omit<InnerPageConfig, "id" | "routeSlug">>,
  ) => void;
  resetInnerPage: (pageId: EditableInnerPageId) => void;
  updateThemeCardOverride: (themeId: string, partial: Partial<EditableThemeCardOverride>) => void;
  resetThemeCardOverrides: () => void;
  updateInstallStepOverride: (stepId: string, partial: Partial<InstallStepOverride>) => void;
  resetInstallStepOverrides: () => void;
  addManagedPageItem: (pageId: ManagedPageId, item: Omit<PageContentItem, "id">) => void;
  updateManagedPageItem: (
    pageId: ManagedPageId,
    itemId: string,
    partial: Partial<Omit<PageContentItem, "id">>,
  ) => void;
  removeManagedPageItem: (pageId: ManagedPageId, itemId: string) => void;
  moveManagedPageItem: (pageId: ManagedPageId, itemId: string, dir: "up" | "down") => void;
  resetManagedPage: (pageId: ManagedPageId) => void;
  updateContactConfig: (partial: Partial<ContactPageConfig>) => void;
  resetContactConfig: () => void;
  supportChatOpen: boolean;
  setSupportChatOpen: (open: boolean) => void;
  supportChatTab: "chat" | "inbox" | "faqs";
  setSupportChatTab: (tab: "chat" | "inbox" | "faqs") => void;
  openSupportChat: (tab?: "chat" | "inbox" | "faqs") => void;
  resetSection: (id: SectionId) => void;
  clearSectionEditing: (id: SectionId) => void;
  resetAll: () => void;
  importConfig: (raw: Partial<StoreCustomizerConfig>) => void;
  canUndo: boolean;
  canRedo: boolean;
  historyPastCount: number;
  historyFutureCount: number;
  historyLabels: string[];
  undo: () => void;
  redo: () => void;
  jumpHistoryBack: (steps: number) => void;
  clearHistory: () => void;
};

type HistoryEntry = {
  id: number;
  label: string;
  at: number;
  snapshot: string;
};

const HISTORY_LIMIT = 40;

const CustomizerContext = createContext<CustomizerContextValue | null>(null);

/**
 * Strictly validates media URLs (images, logos, background images, hero video).
 * Allows only relative local paths (/...), http(s):// URLs, or raster base64
 * data URIs (png/jpeg/jpg/webp/gif). Blocks javascript:, vbscript:, data:text/html,
 * data:image/svg+xml, and characters that could break out of CSS url("...").
 */
export function sanitizeMediaUrl(raw: unknown): string {
  if (typeof raw !== "string") return "";
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 2_000_000) return "";
  if (/["'\\\r\n\0<>]/.test(trimmed)) return "";

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  if (/^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    // invalid URL
  }
  return "";
}

function mergeStoredConfig(raw: unknown): StoreCustomizerConfig {
  if (!raw || typeof raw !== "object") return DEFAULT_CUSTOMIZER_CONFIG;
  const parsed = raw as Partial<StoreCustomizerConfig>;
  const mergedSections = { ...DEFAULT_CUSTOMIZER_CONFIG.sections };
  if (parsed.sections && typeof parsed.sections === "object") {
    for (const key of Object.keys(mergedSections) as SectionId[]) {
      const incoming = parsed.sections[key];
      if (incoming && typeof incoming === "object") {
        mergedSections[key] = {
          ...mergedSections[key],
          ...incoming,
          bgImage:
            incoming.bgImage !== undefined
              ? sanitizeMediaUrl(incoming.bgImage)
              : mergedSections[key].bgImage,
          mobileBgImage:
            incoming.mobileBgImage !== undefined
              ? sanitizeMediaUrl(incoming.mobileBgImage)
              : mergedSections[key].mobileBgImage,
          image:
            incoming.image !== undefined
              ? sanitizeMediaUrl(incoming.image)
              : mergedSections[key].image,
          galleryImages: Array.isArray(incoming.galleryImages)
            ? incoming.galleryImages.map((u) => (typeof u === "string" ? sanitizeMediaUrl(u) : ""))
            : mergedSections[key].galleryImages,
          bgImageSize: incoming.bgImageSize ?? "cover",
          bgImagePosition: incoming.bgImagePosition ?? "center",
          bgImageRepeat: incoming.bgImageRepeat ?? "no-repeat",
          align: incoming.align ?? "inherit",
          spacing: incoming.spacing ?? "normal",
          overlayMode: incoming.overlayMode ?? "inherit",
          overlayColor:
            typeof incoming.overlayColor === "string"
              ? incoming.overlayColor
              : mergedSections[key].overlayColor,
          cardBg: typeof incoming.cardBg === "string" ? incoming.cardBg : mergedSections[key].cardBg,
          cardText:
            typeof incoming.cardText === "string" ? incoming.cardText : mergedSections[key].cardText,
          iconColor:
            typeof incoming.iconColor === "string"
              ? incoming.iconColor
              : mergedSections[key].iconColor,
          buttonBg:
            typeof incoming.buttonBg === "string" ? incoming.buttonBg : mergedSections[key].buttonBg,
          buttonText:
            typeof incoming.buttonText === "string"
              ? incoming.buttonText
              : mergedSections[key].buttonText,
          innerStyles: migrateLegacyCardFields({
            cardBg:
              typeof incoming.cardBg === "string" ? incoming.cardBg : mergedSections[key].cardBg,
            cardText:
              typeof incoming.cardText === "string"
                ? incoming.cardText
                : mergedSections[key].cardText,
            iconColor:
              typeof incoming.iconColor === "string"
                ? incoming.iconColor
                : mergedSections[key].iconColor,
            buttonBg:
              typeof incoming.buttonBg === "string"
                ? incoming.buttonBg
                : mergedSections[key].buttonBg,
            buttonText:
              typeof incoming.buttonText === "string"
                ? incoming.buttonText
                : mergedSections[key].buttonText,
            innerStyles: normalizeInnerStylesMap(
              incoming.innerStyles ?? mergedSections[key].innerStyles,
            ),
          }),
          customItems: Array.isArray(incoming.customItems)
            ? incoming.customItems.map((it) => ({
                ...it,
                image: it.image ? sanitizeMediaUrl(it.image) : undefined,
              }))
            : [],
        };
      }
    }
  }

  let mergedBlocks = DEFAULT_HOME_BLOCKS;
  if (Array.isArray(parsed.homeBlocks) && parsed.homeBlocks.length > 0) {
    const validIds = new Set(DEFAULT_HOME_BLOCKS.map((b) => b.sectionId));
    const cleaned = parsed.homeBlocks.filter(
      (b) => b && typeof b.key === "string" && validIds.has(b.sectionId),
    );
    const presentIds = new Set(cleaned.map((b) => b.sectionId));
    const missing = DEFAULT_HOME_BLOCKS.filter((b) => !presentIds.has(b.sectionId));
    mergedBlocks = [...cleaned, ...missing];
  }

  return {
    palette: { ...DEFAULT_CUSTOMIZER_CONFIG.palette, ...(parsed.palette ?? {}) },
    pageBgColor: parsed.pageBgColor ?? DEFAULT_CUSTOMIZER_CONFIG.pageBgColor,
    pageBgImage:
      parsed.pageBgImage !== undefined
        ? sanitizeMediaUrl(parsed.pageBgImage)
        : DEFAULT_CUSTOMIZER_CONFIG.pageBgImage,
    pageBgSize: parsed.pageBgSize ?? DEFAULT_CUSTOMIZER_CONFIG.pageBgSize,
    pageBgRepeat: parsed.pageBgRepeat ?? DEFAULT_CUSTOMIZER_CONFIG.pageBgRepeat,
    globalAlign: parsed.globalAlign ?? DEFAULT_CUSTOMIZER_CONFIG.globalAlign,
    fontScale:
      typeof parsed.fontScale === "number"
        ? parsed.fontScale
        : DEFAULT_CUSTOMIZER_CONFIG.fontScale,
    headingScale:
      typeof parsed.headingScale === "number"
        ? parsed.headingScale
        : DEFAULT_CUSTOMIZER_CONFIG.headingScale,
    heroTitleScale:
      typeof parsed.heroTitleScale === "number"
        ? parsed.heroTitleScale
        : DEFAULT_CUSTOMIZER_CONFIG.heroTitleScale,
    mobileFontScale:
      typeof parsed.mobileFontScale === "number"
        ? parsed.mobileFontScale
        : DEFAULT_CUSTOMIZER_CONFIG.mobileFontScale,
    mobileHeadingScale:
      typeof parsed.mobileHeadingScale === "number"
        ? parsed.mobileHeadingScale
        : DEFAULT_CUSTOMIZER_CONFIG.mobileHeadingScale,
    mobileHeroTitleScale:
      typeof parsed.mobileHeroTitleScale === "number"
        ? parsed.mobileHeroTitleScale
        : DEFAULT_CUSTOMIZER_CONFIG.mobileHeroTitleScale,
    fontFamilyEn:
      typeof parsed.fontFamilyEn === "string"
        ? parsed.fontFamilyEn.trim().slice(0, 60)
        : DEFAULT_CUSTOMIZER_CONFIG.fontFamilyEn,
    fontFamilyAr:
      typeof parsed.fontFamilyAr === "string"
        ? parsed.fontFamilyAr.trim().slice(0, 60)
        : DEFAULT_CUSTOMIZER_CONFIG.fontFamilyAr,
    buttonShape: parsed.buttonShape ?? DEFAULT_CUSTOMIZER_CONFIG.buttonShape,
    buttonBgColor: parsed.buttonBgColor ?? DEFAULT_CUSTOMIZER_CONFIG.buttonBgColor,
    buttonTextColor: parsed.buttonTextColor ?? DEFAULT_CUSTOMIZER_CONFIG.buttonTextColor,
    buttonHoverBgColor:
      parsed.buttonHoverBgColor ?? DEFAULT_CUSTOMIZER_CONFIG.buttonHoverBgColor,
    animationsEnabled:
      parsed.animationsEnabled ?? DEFAULT_CUSTOMIZER_CONFIG.animationsEnabled,
    carouselAutoPlay:
      parsed.carouselAutoPlay ?? DEFAULT_CUSTOMIZER_CONFIG.carouselAutoPlay,
    carouselIntervalSec:
      typeof parsed.carouselIntervalSec === "number"
        ? parsed.carouselIntervalSec
        : DEFAULT_CUSTOMIZER_CONFIG.carouselIntervalSec,
    shadowEnabled: parsed.shadowEnabled ?? DEFAULT_CUSTOMIZER_CONFIG.shadowEnabled,
    shadowColor: parsed.shadowColor ?? DEFAULT_CUSTOMIZER_CONFIG.shadowColor,
    shadowStrength: parsed.shadowStrength ?? DEFAULT_CUSTOMIZER_CONFIG.shadowStrength,
    roundedEnabled: parsed.roundedEnabled ?? DEFAULT_CUSTOMIZER_CONFIG.roundedEnabled,
    borderRadiusPx:
      typeof parsed.borderRadiusPx === "number"
        ? parsed.borderRadiusPx
        : DEFAULT_CUSTOMIZER_CONFIG.borderRadiusPx,
    radiusStyle: parsed.radiusStyle ?? DEFAULT_CUSTOMIZER_CONFIG.radiusStyle,
    motionStyle: parsed.motionStyle ?? DEFAULT_CUSTOMIZER_CONFIG.motionStyle,
    imageOverlayEnabled:
      parsed.imageOverlayEnabled ?? DEFAULT_CUSTOMIZER_CONFIG.imageOverlayEnabled,
    imageOverlayOpacity:
      typeof parsed.imageOverlayOpacity === "number"
        ? parsed.imageOverlayOpacity
        : DEFAULT_CUSTOMIZER_CONFIG.imageOverlayOpacity,
    imageOverlayColor:
      typeof parsed.imageOverlayColor === "string" && parsed.imageOverlayColor
        ? parsed.imageOverlayColor
        : DEFAULT_CUSTOMIZER_CONFIG.imageOverlayColor,
    heroVideoEnabled: parsed.heroVideoEnabled ?? DEFAULT_CUSTOMIZER_CONFIG.heroVideoEnabled,
    heroVideoUrl:
      parsed.heroVideoUrl !== undefined
        ? sanitizeMediaUrl(parsed.heroVideoUrl) || DEFAULT_CUSTOMIZER_CONFIG.heroVideoUrl
        : DEFAULT_CUSTOMIZER_CONFIG.heroVideoUrl,
    heroShowPrimaryBtn:
      parsed.heroShowPrimaryBtn ?? DEFAULT_CUSTOMIZER_CONFIG.heroShowPrimaryBtn,
    heroPrimaryBtnUrl:
      typeof parsed.heroPrimaryBtnUrl === "string"
        ? parsed.heroPrimaryBtnUrl.trim()
        : DEFAULT_CUSTOMIZER_CONFIG.heroPrimaryBtnUrl,
    heroShowSecondaryBtn:
      parsed.heroShowSecondaryBtn ?? DEFAULT_CUSTOMIZER_CONFIG.heroShowSecondaryBtn,
    heroSecondaryBtnUrl:
      typeof parsed.heroSecondaryBtnUrl === "string"
        ? parsed.heroSecondaryBtnUrl.trim()
        : DEFAULT_CUSTOMIZER_CONFIG.heroSecondaryBtnUrl,
    heroShapeStyle: parsed.heroShapeStyle ?? DEFAULT_CUSTOMIZER_CONFIG.heroShapeStyle,
    heroSlides: {
      slider1: DEFAULT_HERO_SLIDES.slider1.map((def, i) => {
        const val = parsed.heroSlides?.slider1?.[i];
        return typeof val === "string" && sanitizeMediaUrl(val) ? sanitizeMediaUrl(val) : def;
      }),
      slider2: DEFAULT_HERO_SLIDES.slider2.map((def, i) => {
        const val = parsed.heroSlides?.slider2?.[i];
        return typeof val === "string" && sanitizeMediaUrl(val) ? sanitizeMediaUrl(val) : def;
      }),
      slider3: DEFAULT_HERO_SLIDES.slider3.map((def, i) => {
        const val = parsed.heroSlides?.slider3?.[i];
        return typeof val === "string" && sanitizeMediaUrl(val) ? sanitizeMediaUrl(val) : def;
      }),
    },
    heroSlidesMobile: {
      slider1: DEFAULT_HERO_SLIDES_MOBILE.slider1.map((_, i) => {
        const val = parsed.heroSlidesMobile?.slider1?.[i];
        return typeof val === "string" ? sanitizeMediaUrl(val) : "";
      }),
      slider2: DEFAULT_HERO_SLIDES_MOBILE.slider2.map((_, i) => {
        const val = parsed.heroSlidesMobile?.slider2?.[i];
        return typeof val === "string" ? sanitizeMediaUrl(val) : "";
      }),
      slider3: DEFAULT_HERO_SLIDES_MOBILE.slider3.map((_, i) => {
        const val = parsed.heroSlidesMobile?.slider3?.[i];
        return typeof val === "string" ? sanitizeMediaUrl(val) : "";
      }),
    },
    heroSlideTexts: {
      slider1: DEFAULT_HERO_SLIDE_TEXTS.slider1.map((_, i) => {
        const val = parsed.heroSlideTexts?.slider1?.[i];
        return val && typeof val === "object" ? { ...val } : {};
      }),
      slider2: DEFAULT_HERO_SLIDE_TEXTS.slider2.map((_, i) => {
        const val = parsed.heroSlideTexts?.slider2?.[i];
        return val && typeof val === "object" ? { ...val } : {};
      }),
      slider3: DEFAULT_HERO_SLIDE_TEXTS.slider3.map((_, i) => {
        const val = parsed.heroSlideTexts?.slider3?.[i];
        return val && typeof val === "object" ? { ...val } : {};
      }),
    },
    inlineTextOverrides:
      parsed.inlineTextOverrides && typeof parsed.inlineTextOverrides === "object"
        ? Object.fromEntries(
            Object.entries(parsed.inlineTextOverrides).filter(
              ([k, v]) => typeof k === "string" && typeof v === "string",
            ),
          )
        : {},
    inlineFontSizeOverrides:
      parsed.inlineFontSizeOverrides && typeof parsed.inlineFontSizeOverrides === "object"
        ? Object.fromEntries(
            Object.entries(parsed.inlineFontSizeOverrides).filter(
              ([k, v]) => typeof k === "string" && typeof v === "number" && v >= 10 && v <= 260,
            ),
          )
        : {},
    inlineOffsetYOverrides:
      parsed.inlineOffsetYOverrides && typeof parsed.inlineOffsetYOverrides === "object"
        ? Object.fromEntries(
            Object.entries(parsed.inlineOffsetYOverrides).filter(
              ([k, v]) => typeof k === "string" && typeof v === "number" && v >= -400 && v <= 400,
            ),
          )
        : {},
    inlineTextAlignOverrides:
      parsed.inlineTextAlignOverrides && typeof parsed.inlineTextAlignOverrides === "object"
        ? Object.fromEntries(
            Object.entries(parsed.inlineTextAlignOverrides).filter(
              ([k, v]) =>
                typeof k === "string" && (v === "left" || v === "center" || v === "right"),
            ),
          )
        : {},
    topbar: { ...DEFAULT_CUSTOMIZER_CONFIG.topbar, ...(parsed.topbar ?? {}) },
    navbar: { ...DEFAULT_CUSTOMIZER_CONFIG.navbar, ...(parsed.navbar ?? {}) },
    system: (() => {
      const mergedSystem = { ...DEFAULT_CUSTOMIZER_CONFIG.system, ...(parsed.system ?? {}) };
      if (/14\s*-?\s*day\s*free\s*trial/i.test(mergedSystem.popupTitleEn)) {
        mergedSystem.popupTitleEn = DEFAULT_CUSTOMIZER_CONFIG.system.popupTitleEn;
      }
      if (/تجربة\s*14\s*يوم/.test(mergedSystem.popupTitleAr)) {
        mergedSystem.popupTitleAr = DEFAULT_CUSTOMIZER_CONFIG.system.popupTitleAr;
      }
      if (/start\s*free\s*trial/i.test(mergedSystem.popupCtaEn)) {
        mergedSystem.popupCtaEn = DEFAULT_CUSTOMIZER_CONFIG.system.popupCtaEn;
      }
      if (/14\s*days?\s*free/i.test(mergedSystem.popupBodyEn)) {
        mergedSystem.popupBodyEn = DEFAULT_CUSTOMIZER_CONFIG.system.popupBodyEn;
      }
      if (/14\s*يوم/.test(mergedSystem.popupBodyAr)) {
        mergedSystem.popupBodyAr = DEFAULT_CUSTOMIZER_CONFIG.system.popupBodyAr;
      }
      return mergedSystem;
    })(),
    logo: {
      ...DEFAULT_CUSTOMIZER_CONFIG.logo,
      ...(parsed.logo ?? {}),
      customUrl:
        parsed.logo?.customUrl !== undefined
          ? parsed.logo.customUrl.includes("Gemini_Generated_Image_pzucbvpzucbvpzuc_838dabb9.jfif")
            ? OFFICIAL_LOGO_PATH
            : sanitizeMediaUrl(parsed.logo.customUrl)
          : DEFAULT_CUSTOMIZER_CONFIG.logo.customUrl,
    },
    homeBlocks: mergedBlocks,
    pricingVersion: PRICING_DATA_VERSION,
    pricingPlans:
      (parsed.pricingVersion ?? 0) >= PRICING_DATA_VERSION &&
      Array.isArray(parsed.pricingPlans) &&
      parsed.pricingPlans.length > 0
        ? parsed.pricingPlans
        : DEFAULT_PRICING_PLANS,
    pricingMatrix:
      (parsed.pricingVersion ?? 0) >= PRICING_DATA_VERSION &&
      Array.isArray(parsed.pricingMatrix) &&
      parsed.pricingMatrix.length > 0
        ? parsed.pricingMatrix
        : DEFAULT_PRICING_MATRIX,
    pricingStyle: {
      ...DEFAULT_PRICING_STYLE,
      ...((parsed.pricingVersion ?? 0) >= PRICING_DATA_VERSION && parsed.pricingStyle
        ? parsed.pricingStyle
        : {}),
    },
    customCategories: Array.isArray(parsed.customCategories)
      ? parsed.customCategories.map((c) => ({
          ...c,
          image: sanitizeMediaUrl(c.image),
        }))
      : [],
    customBlogPosts: Array.isArray(parsed.customBlogPosts)
      ? parsed.customBlogPosts.map((p) => ({
          ...p,
          image: sanitizeMediaUrl(p.image),
        }))
      : [],
    blogPosts:
      Array.isArray(parsed.blogPosts) && parsed.blogPosts.length > 0
        ? parsed.blogPosts.map((p) => ({
            ...p,
            image: sanitizeMediaUrl(p.image) || "/images/souq-ai-studio.webp",
          }))
        : cloneDefaultBlogPosts(),
    managedPages: (() => {
      const defaults = cloneManagedPages();
      if (!parsed.managedPages) return defaults;
      const legacyGenericHeroImages = new Set([
        "/images/souq-hero-flagship.webp",
        "/images/souq-ai-studio.webp",
        "/images/souq-gifts.webp",
      ]);
      for (const pageId of Object.keys(defaults) as ManagedPageId[]) {
        const stored = parsed.managedPages[pageId];
        if (stored) {
          const cleanedHero = sanitizeMediaUrl(stored.heroImage);
          const shouldUpgradeBanner =
            !cleanedHero ||
            legacyGenericHeroImages.has(cleanedHero) ||
            (pageId === "shippingTerms" && cleanedHero === "/images/souq-onboarding.webp");
          const isLegacySixStepInstallGuide =
            pageId === "installGuide" &&
            Array.isArray(stored.items) &&
            stored.items.length === 6 &&
            stored.items[0]?.id === "inst-1" &&
            stored.items[5]?.id === "inst-6";

          defaults[pageId] = isLegacySixStepInstallGuide
            ? {
                ...defaults[pageId],
                bgColor: stored.bgColor,
                textColor: stored.textColor,
                layout: stored.layout || defaults[pageId].layout,
              }
            : {
                ...defaults[pageId],
                ...stored,
                id: pageId,
                routeSlug: defaults[pageId].routeSlug,
                heroImage: shouldUpgradeBanner ? defaults[pageId].heroImage : cleanedHero,
                items: Array.isArray(stored.items) ? stored.items : defaults[pageId].items,
              };
        }
      }
      return defaults;
    })(),
    innerPages: (() => {
      const defaults = cloneInnerPages();
      if (!parsed.innerPages) return defaults;
      for (const pageId of Object.keys(defaults) as EditableInnerPageId[]) {
        const stored = parsed.innerPages[pageId];
        if (stored) {
          defaults[pageId] = {
            ...defaults[pageId],
            ...stored,
            id: pageId,
            routeSlug: defaults[pageId].routeSlug,
            heroImage: sanitizeMediaUrl(stored.heroImage) || defaults[pageId].heroImage,
            storyImage:
              stored.storyImage !== undefined
                ? sanitizeMediaUrl(stored.storyImage) || defaults[pageId].storyImage
                : defaults[pageId].storyImage,
          };
        }
      }
      return defaults;
    })(),
    themeCardOverrides:
      parsed.themeCardOverrides && typeof parsed.themeCardOverrides === "object"
        ? Object.fromEntries(
            Object.entries(parsed.themeCardOverrides).map(([k, v]) => [
              k,
              {
                ...v,
                image: v?.image !== undefined ? sanitizeMediaUrl(v.image) || undefined : undefined,
              },
            ]),
          )
        : {},
    installStepOverrides:
      parsed.installStepOverrides && typeof parsed.installStepOverrides === "object"
        ? { ...parsed.installStepOverrides }
        : {},
    contactConfig: {
      ...cloneContactConfig(),
      ...(parsed.contactConfig ?? {}),
      heroImage: (() => {
        const cleaned = parsed.contactConfig?.heroImage
          ? sanitizeMediaUrl(parsed.contactConfig.heroImage)
          : "";
        if (!cleaned || cleaned === "/images/souq-hero-flagship.webp") {
          return DEFAULT_CONTACT_CONFIG.heroImage;
        }
        return cleaned;
      })(),
    },
    sections: mergedSections,
  };
}

export function StoreCustomizerProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<StoreCustomizerConfig>(DEFAULT_CUSTOMIZER_CONFIG);
  const [hydrated, setHydrated] = useState(false);
  const [adminMode, setAdminModeState] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [customizerBtnVisible, setCustomizerBtnVisibleState] = useState(true);
  const [serverPersistStatus, setServerPersistStatus] = useState<ServerPersistStatus>("idle");
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [popupPreviewOpen, setPopupPreviewOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<CustomizerTab>("sections");
  const [selectedSection, setSelectedSection] = useState<SectionId>("hero");
  const [selectedInnerCardId, setSelectedInnerCardId] = useState<string | null>(null);
  const [selectedInnerElId, setSelectedInnerElId] = useState<string | null>(null);
  const [device, setDevice] = useState<PreviewDevice>("desktop");
  const [editOverlay, setEditOverlay] = useState(false);
  const [inlineEditEnabled, setInlineEditEnabled] = useState(true);
  const [copiedStyle, setCopiedStyle] = useState<CopiedSectionStyle | null>(null);
  const [supportChatOpen, setSupportChatOpen] = useState(false);
  const [supportChatTab, setSupportChatTab] = useState<"chat" | "inbox" | "faqs">("chat");
  const skipNextServerSaveRef = useRef(true);
  const serverSaveTimerRef = useRef<number | null>(null);
  const pendingConfigRef = useRef<StoreCustomizerConfig | null>(null);
  const migrateLocalToServerRef = useRef(false);
  const lastServerJsonRef = useRef("");
  const skipHistoryRef = useRef(true);
  const pastHistoryRef = useRef<HistoryEntry[]>([]);
  const futureHistoryRef = useRef<HistoryEntry[]>([]);
  const lastHistorySnapRef = useRef("");
  const pendingHistoryBaseRef = useRef<string | null>(null);
  const historyDebounceRef = useRef<number | null>(null);
  const historySeqRef = useRef(0);
  const [historyUi, setHistoryUi] = useState({
    past: 0,
    future: 0,
    labels: [] as string[],
  });

  const syncHistoryUi = useCallback(() => {
    setHistoryUi({
      past: pastHistoryRef.current.length,
      future: futureHistoryRef.current.length,
      labels: pastHistoryRef.current
        .map((e) => e.label)
        .slice(-14)
        .reverse(),
    });
  }, []);

  const flushPendingHistory = useCallback(() => {
    if (historyDebounceRef.current !== null) {
      window.clearTimeout(historyDebounceRef.current);
      historyDebounceRef.current = null;
    }
    const base = pendingHistoryBaseRef.current;
    pendingHistoryBaseRef.current = null;
    if (!base || base === lastHistorySnapRef.current) return;
    historySeqRef.current += 1;
    pastHistoryRef.current = [
      ...pastHistoryRef.current.slice(-(HISTORY_LIMIT - 1)),
      {
        id: historySeqRef.current,
        label: `Edit #${historySeqRef.current}`,
        at: Date.now(),
        snapshot: base,
      },
    ];
    futureHistoryRef.current = [];
    syncHistoryUi();
  }, [syncHistoryUi]);

  const openSupportChat = useCallback((tab: "chat" | "inbox" | "faqs" = "chat") => {
    setSupportChatTab(tab);
    setSupportChatOpen(true);
  }, []);

  const persistConfigToServer = useCallback(async (next: StoreCustomizerConfig): Promise<boolean> => {
    const payload = JSON.stringify(next);
    if (payload === lastServerJsonRef.current) {
      setServerPersistStatus("saved");
      return true;
    }
    pendingConfigRef.current = next;
    setServerPersistStatus("saving");
    try {
      const res = await fetch("/api/site-config", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        credentials: "include",
        body: JSON.stringify({ config: next }),
      });
      if (!res.ok) {
        setServerPersistStatus("error");
        return false;
      }
      lastServerJsonRef.current = payload;
      pendingConfigRef.current = null;
      setServerPersistStatus("saved");
      return true;
    } catch {
      setServerPersistStatus("error");
      return false;
    }
  }, []);

  const flushServerPersist = useCallback(async (): Promise<boolean> => {
    if (serverSaveTimerRef.current !== null) {
      window.clearTimeout(serverSaveTimerRef.current);
      serverSaveTimerRef.current = null;
    }
    if (!adminMode) return true;
    const next = pendingConfigRef.current ?? config;
    return persistConfigToServer(next);
  }, [adminMode, config, persistConfigToServer]);

  const notify = useCallback((message: string, type: ToastNotice["type"] = "success") => {
    const id = Date.now();
    setToast({ id, type, message });
    window.setTimeout(() => {
      setToast((curr) => (curr && curr.id === id ? null : curr));
    }, 3200);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const setAdminMode = useCallback((v: boolean) => {
    setAdminModeState(v);
    if (!v) {
      setDrawerOpen(false);
      setEditOverlay(false);
    }
  }, []);

  const setCustomizerBtnVisible = useCallback((v: boolean) => {
    setCustomizerBtnVisibleState(v);
    try {
      window.localStorage.setItem(ADMIN_STORAGE_KEY, v ? "1" : "0");
    } catch {
      // ignore
    }
  }, []);

  const logoutSuperAdmin = useCallback(async () => {
    try {
      await fetch("/api/admin-auth", {
        method: "DELETE",
        headers: { "X-Requested-With": "XMLHttpRequest" },
        credentials: "include",
      });
    } catch {
      // ignore
    }
    setAdminModeState(false);
    setAdminEmail(null);
    setDrawerOpen(false);
    setEditOverlay(false);
  }, []);

  useEffect(() => {
    let active = true;
    let hadLocalDraft = false;

    // Read local draft ONLY as offline fallback — never paint it before server
    // (prevents F5 flash of stale palette / hero / overlays)
    try {
      const savedBtnVis = window.localStorage.getItem(ADMIN_STORAGE_KEY);
      if (savedBtnVis === "0") {
        setCustomizerBtnVisibleState(false);
      }
      hadLocalDraft = Boolean(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      // ignore
    }

    const applyLocalFallback = () => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (!saved) return false;
        skipNextServerSaveRef.current = true;
        skipHistoryRef.current = true;
        setConfig(mergeStoredConfig(JSON.parse(saved)));
        return true;
      } catch {
        return false;
      }
    };

    // Server-first: authoritative live config wins on every refresh (cache-bust query)
    fetch(`/api/site-config?t=${Date.now()}`, {
      cache: "no-store",
      credentials: "same-origin",
      headers: { "Cache-Control": "no-cache", Pragma: "no-cache" },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { ok?: boolean; config?: unknown } | null) => {
        if (!active) return;
        if (data?.ok && data.config && typeof data.config === "object") {
          skipNextServerSaveRef.current = true;
          skipHistoryRef.current = true;
          const merged = mergeStoredConfig(data.config);
          lastServerJsonRef.current = JSON.stringify(merged);
          setConfig(merged);
          setServerPersistStatus("saved");
          try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
          } catch {
            // ignore quota
          }
        } else if (hadLocalDraft) {
          applyLocalFallback();
          migrateLocalToServerRef.current = true;
        }
        if (active) setHydrated(true);
      })
      .catch(() => {
        if (!active) return;
        applyLocalFallback();
        if (active) setHydrated(true);
      });

    // Strictly verify signed HttpOnly SuperAdmin session cookie — Customize button stays 100% hidden for normal visitors!
    fetch("/api/admin-auth", { credentials: "include", cache: "no-store" })
      .then((res) => (res.ok ? res.json() : { authenticated: false, email: null }))
      .then((data: { authenticated?: boolean; email?: string | null }) => {
        if (!active) return;
        const isAuthed = Boolean(data?.authenticated);
        setAdminModeState(isAuthed);
        setAdminEmail(isAuthed && data?.email ? data.email : null);
      })
      .catch(() => {
        if (!active) return;
        setAdminModeState(false);
        setAdminEmail(null);
      });

    return () => {
      active = false;
      if (serverSaveTimerRef.current !== null) {
        window.clearTimeout(serverSaveTimerRef.current);
        serverSaveTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!hydrated || !adminMode) return;
    if (!migrateLocalToServerRef.current) return;
    migrateLocalToServerRef.current = false;
    void persistConfigToServer(config);
  }, [hydrated, adminMode, config, persistConfigToServer]);

  // Elementor-style undo/redo history (debounced so color-drag counts as one step)
  useEffect(() => {
    if (!hydrated) return;
    const snap = JSON.stringify(config);
    if (skipHistoryRef.current) {
      skipHistoryRef.current = false;
      lastHistorySnapRef.current = snap;
      return;
    }
    if (snap === lastHistorySnapRef.current) return;

    if (historyDebounceRef.current === null) {
      pendingHistoryBaseRef.current = lastHistorySnapRef.current || snap;
    } else {
      window.clearTimeout(historyDebounceRef.current);
    }
    lastHistorySnapRef.current = snap;
    historyDebounceRef.current = window.setTimeout(() => {
      const base = pendingHistoryBaseRef.current;
      pendingHistoryBaseRef.current = null;
      historyDebounceRef.current = null;
      if (!base || base === lastHistorySnapRef.current) return;
      historySeqRef.current += 1;
      pastHistoryRef.current = [
        ...pastHistoryRef.current.slice(-(HISTORY_LIMIT - 1)),
        {
          id: historySeqRef.current,
          label: `Edit #${historySeqRef.current}`,
          at: Date.now(),
          snapshot: base,
        },
      ];
      futureHistoryRef.current = [];
      syncHistoryUi();
    }, 420);
  }, [config, hydrated, syncHistoryUi]);

  useEffect(() => {
    const theme = buildThemeFromPalette(config.palette, config.radiusStyle);
    const vars = themeToCssVars(theme);
    const root = document.documentElement;
    for (const [key, val] of Object.entries(vars)) {
      root.style.setProperty(key, val);
    }
    root.dataset.motionStyle = config.motionStyle;
    root.dataset.radiusStyle = config.radiusStyle;
    root.dataset.globalAlign = config.globalAlign;
    root.dataset.buttonShape = config.buttonShape;
    root.dataset.animations = config.animationsEnabled ? "on" : "off";
    root.dataset.heroTransparentNav =
      config.sections.hero?.layout === "layout2" ? "true" : "false";

    // Live Typography Scale (Desktop + Dedicated Mobile Scales)
    root.style.fontSize = `${Math.max(75, Math.min(135, config.fontScale))}%`;
    root.style.setProperty(
      "--souq-heading-scale",
      String(Math.max(60, Math.min(160, config.headingScale)) / 100),
    );
    root.style.setProperty(
      "--souq-hero-title-scale",
      String(Math.max(40, Math.min(160, config.heroTitleScale ?? 100)) / 100),
    );
    if (config.headingScale !== 100) {
      root.dataset.hasHeadingScale = "true";
    } else {
      delete root.dataset.hasHeadingScale;
    }

    const mobFont = Math.max(70, Math.min(135, config.mobileFontScale ?? 100));
    const mobHead = Math.max(55, Math.min(150, config.mobileHeadingScale ?? 100));
    const mobHero = Math.max(35, Math.min(150, config.mobileHeroTitleScale ?? 100));
    root.style.setProperty("--souq-mobile-font-scale", `${mobFont}%`);
    root.style.setProperty("--souq-mobile-heading-scale", String(mobHead / 100));
    root.style.setProperty("--souq-mobile-hero-title-scale", String(mobHero / 100));
    if (mobFont !== 100) root.dataset.hasMobileFontScale = "true";
    else delete root.dataset.hasMobileFontScale;
    if (mobHead !== 100) root.dataset.hasMobileHeadingScale = "true";
    else delete root.dataset.hasMobileHeadingScale;
    if (mobHero !== 100) root.dataset.hasMobileHeroTitleScale = "true";
    else delete root.dataset.hasMobileHeroTitleScale;

    // Live Custom Google Fonts (English & Arabic)
    const cleanFontEn = (config.fontFamilyEn || "").replace(/[^a-zA-Z0-9\s-]/g, "").trim();
    const cleanFontAr = (config.fontFamilyAr || "").replace(/[^a-zA-Z0-9\s-]/g, "").trim();
    const familiesToLoad: string[] = [];
    if (cleanFontEn) {
      familiesToLoad.push(
        `family=${encodeURIComponent(cleanFontEn)}:wght@400;500;600;700;800;900`,
      );
      const stackEn = `"${cleanFontEn}", system-ui, -apple-system, sans-serif`;
      root.style.setProperty("--font-body-en", stackEn);
      root.style.setProperty("--font-display-en", stackEn);
    } else {
      root.style.removeProperty("--font-body-en");
      root.style.removeProperty("--font-display-en");
    }
    if (cleanFontAr) {
      familiesToLoad.push(
        `family=${encodeURIComponent(cleanFontAr)}:wght@400;500;600;700;800;900`,
      );
      const stackAr = `"${cleanFontAr}", system-ui, -apple-system, sans-serif`;
      root.style.setProperty("--font-body-ar", stackAr);
      root.style.setProperty("--font-display-ar", stackAr);
    } else {
      root.style.removeProperty("--font-body-ar");
      root.style.removeProperty("--font-display-ar");
    }
    const existingLink = document.getElementById("souq-dynamic-gfonts") as HTMLLinkElement | null;
    if (familiesToLoad.length > 0) {
      const href = `https://fonts.googleapis.com/css2?${familiesToLoad.join("&")}&display=swap`;
      if (existingLink) {
        if (existingLink.href !== href) existingLink.href = href;
      } else {
        const link = document.createElement("link");
        link.id = "souq-dynamic-gfonts";
        link.rel = "stylesheet";
        link.href = href;
        document.head.appendChild(link);
      }
    } else if (existingLink) {
      existingLink.remove();
    }

    // Live Global Button & Hover Colors
    if (config.buttonBgColor) {
      root.dataset.hasCustomBtnBg = "true";
      root.style.setProperty("--souq-btn-bg", config.buttonBgColor);
    } else {
      delete root.dataset.hasCustomBtnBg;
      root.style.removeProperty("--souq-btn-bg");
    }
    if (config.buttonTextColor) {
      root.dataset.hasCustomBtnText = "true";
      root.style.setProperty("--souq-btn-text", config.buttonTextColor);
    } else {
      delete root.dataset.hasCustomBtnText;
      root.style.removeProperty("--souq-btn-text");
    }
    if (config.buttonHoverBgColor) {
      root.dataset.hasCustomBtnHover = "true";
      root.style.setProperty("--souq-btn-hover-bg", config.buttonHoverBgColor);
    } else {
      delete root.dataset.hasCustomBtnHover;
      root.style.removeProperty("--souq-btn-hover-bg");
    }

    // Live Image Dark Overlay (Scrim) controls — on/off, opacity, tint color
    root.dataset.imgOverlay = config.imageOverlayEnabled ? "on" : "off";
    root.style.setProperty(
      "--souq-img-overlay-opacity",
      String(Math.max(0, Math.min(1, config.imageOverlayOpacity / 100))),
    );
    root.style.setProperty(
      "--souq-img-overlay-color",
      config.imageOverlayColor || "#0B1F35",
    );

    // Live Shadow controls
    root.dataset.shadowEnabled = config.shadowEnabled ? "true" : "false";
    if (
      config.shadowEnabled &&
      (config.shadowColor.toLowerCase() !== "#0b1f35" || config.shadowStrength !== "medium")
    ) {
      root.dataset.hasCustomShadow = "true";
      root.style.setProperty(
        "--souq-card-shadow",
        buildShadowCss(config.shadowColor, config.shadowStrength),
      );
    } else {
      delete root.dataset.hasCustomShadow;
      root.style.removeProperty("--souq-card-shadow");
    }

    // Live Border Radius controls
    root.dataset.roundedEnabled = config.roundedEnabled ? "true" : "false";
    if (config.roundedEnabled) {
      const r = config.borderRadiusPx;
      root.style.setProperty("--radius-md", `${Math.max(4, Math.round(r * 0.55))}px`);
      root.style.setProperty("--radius-lg", `${Math.max(6, Math.round(r * 0.82))}px`);
      root.style.setProperty("--radius-xl", `${r}px`);
      if (r !== 24) {
        root.dataset.hasCustomRadius = "true";
      } else {
        delete root.dataset.hasCustomRadius;
      }
    } else {
      delete root.dataset.hasCustomRadius;
      root.style.setProperty("--radius-md", "0px");
      root.style.setProperty("--radius-lg", "0px");
      root.style.setProperty("--radius-xl", "0px");
    }

    // Live Global Page Background
    if (config.pageBgColor) {
      root.dataset.hasPageBgColor = "true";
      root.style.setProperty("--souq-page-bg", config.pageBgColor);
      document.body.style.background = config.pageBgColor;
    } else {
      delete root.dataset.hasPageBgColor;
      root.style.removeProperty("--souq-page-bg");
      document.body.style.background = "";
    }

    const safePageBgImage = sanitizeMediaUrl(config.pageBgImage);
    if (safePageBgImage) {
      root.dataset.hasPageBgImage = "true";
      root.style.setProperty("--souq-page-bg-image", `url("${safePageBgImage}")`);
      document.body.style.backgroundImage = `url("${safePageBgImage}")`;
      document.body.style.backgroundSize = config.pageBgSize;
      document.body.style.backgroundRepeat = config.pageBgRepeat;
      document.body.style.backgroundPosition = "center";
      document.body.style.backgroundAttachment = "fixed";
    } else {
      delete root.dataset.hasPageBgImage;
      root.style.removeProperty("--souq-page-bg-image");
      if (!config.pageBgColor) document.body.style.backgroundImage = "";
      document.body.style.backgroundSize = "";
      document.body.style.backgroundRepeat = "";
      document.body.style.backgroundPosition = "";
      document.body.style.backgroundAttachment = "";
    }

    if (hydrated) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
      } catch {
        // ignore quota errors
      }

      if (adminMode) {
        if (skipNextServerSaveRef.current) {
          skipNextServerSaveRef.current = false;
        } else {
          pendingConfigRef.current = config;
          if (serverSaveTimerRef.current !== null) {
            window.clearTimeout(serverSaveTimerRef.current);
          }
          serverSaveTimerRef.current = window.setTimeout(() => {
            void persistConfigToServer(config);
          }, 300);
        }
      }
    }
  }, [config, hydrated, adminMode, persistConfigToServer]);

  const openSectionEditor = useCallback((id: SectionId, scrollToSection = false) => {
    setSelectedSection(id);
    setActiveTab("sections");
    setDrawerOpen(true);
    if (scrollToSection && typeof document !== "undefined") {
      const el = document.querySelector(`[data-section-id="${id}"]`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  const selectInnerCard = useCallback((sectionId: SectionId, cardId: string) => {
    setSelectedSection(sectionId);
    setSelectedInnerCardId(cardId);
    setSelectedInnerElId("card");
    setActiveTab("sections");
    setDrawerOpen(true);
    setEditOverlay(true);
    if (typeof document !== "undefined") {
      const el = document.querySelector(
        `[data-section-id="${sectionId}"] [data-inner-card="${cardId}"]`,
      );
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  const selectInnerEl = useCallback((sectionId: SectionId, elId: string) => {
    setSelectedSection(sectionId);
    setSelectedInnerElId(elId);
    if (elId === "card" || elId.startsWith("card")) {
      // keep last card highlight; don't clear
    } else {
      setSelectedInnerCardId(null);
    }
    setActiveTab("sections");
    setDrawerOpen(true);
    setEditOverlay(true);
    if (typeof document !== "undefined") {
      const el = document.querySelector(
        `[data-section-id="${sectionId}"] [data-inner-el="${elId}"]`,
      );
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  const updateInnerElStyle = useCallback(
    (sectionId: SectionId, elId: string, partial: Partial<InnerElStyle>) => {
      setConfig((prev) => {
        const sec = prev.sections[sectionId];
        const prevMap = sec.innerStyles ?? {};
        const prevEl = normalizeInnerElStyle(prevMap[elId] ?? EMPTY_INNER_EL_STYLE);
        const nextEl = normalizeInnerElStyle({ ...prevEl, ...partial });
        return {
          ...prev,
          sections: {
            ...prev.sections,
            [sectionId]: {
              ...sec,
              innerStyles: { ...prevMap, [elId]: nextEl },
            },
          },
        };
      });
    },
    [],
  );

  const clearInnerElStyle = useCallback((sectionId: SectionId, elId: string) => {
    setConfig((prev) => {
      const sec = prev.sections[sectionId];
      const nextMap = { ...(sec.innerStyles ?? {}) };
      delete nextMap[elId];
      return {
        ...prev,
        sections: {
          ...prev.sections,
          [sectionId]: { ...sec, innerStyles: nextMap },
        },
      };
    });
  }, []);

  const copySectionStyle = useCallback((id: SectionId) => {
    setConfig((prev) => {
      const s = prev.sections[id];
      setCopiedStyle({
        bgColor: s.bgColor,
        bgImage: s.bgImage,
        bgImageSize: s.bgImageSize,
        bgImagePosition: s.bgImagePosition,
        bgImageRepeat: s.bgImageRepeat,
        align: s.align,
        spacing: s.spacing,
        textColor: s.textColor,
        accentColor: s.accentColor,
        cardBg: s.cardBg,
        cardText: s.cardText,
        iconColor: s.iconColor,
        buttonBg: s.buttonBg,
        buttonText: s.buttonText,
        shadowMode: s.shadowMode,
        shadowColor: s.shadowColor,
        roundedMode: s.roundedMode,
        borderRadiusPx: s.borderRadiusPx,
        overlayMode: s.overlayMode,
        overlayColor: s.overlayColor,
      });
      return prev;
    });
  }, []);

  const pasteSectionStyle = useCallback(
    (id: SectionId) => {
      if (!copiedStyle) return;
      setConfig((prev) => ({
        ...prev,
        sections: {
          ...prev.sections,
          [id]: { ...prev.sections[id], ...copiedStyle },
        },
      }));
    },
    [copiedStyle],
  );

  const moveSectionUp = useCallback((id: SectionId) => {
    if (id === "footer") return;
    setConfig((prev) => {
      const idx = prev.homeBlocks.findIndex((b) => b.sectionId === id);
      if (idx <= 0) return prev;
      const next = [...prev.homeBlocks];
      const [item] = next.splice(idx, 1);
      next.splice(idx - 1, 0, item);
      return { ...prev, homeBlocks: next };
    });
  }, []);

  const moveSectionDown = useCallback((id: SectionId) => {
    if (id === "footer") return;
    setConfig((prev) => {
      const idx = prev.homeBlocks.findIndex((b) => b.sectionId === id);
      if (idx === -1 || idx >= prev.homeBlocks.length - 1) return prev;
      const next = [...prev.homeBlocks];
      const [item] = next.splice(idx, 1);
      next.splice(idx + 1, 0, item);
      return { ...prev, homeBlocks: next };
    });
  }, []);

  const duplicateSectionBlock = useCallback((id: SectionId) => {
    if (id === "footer") return;
    setConfig((prev) => {
      const idx = prev.homeBlocks.findIndex((b) => b.sectionId === id);
      if (idx === -1) return prev;
      const next = [...prev.homeBlocks];
      next.splice(idx + 1, 0, {
        key: `blk-${id}-copy-${Date.now()}`,
        sectionId: id,
      });
      return { ...prev, homeBlocks: next };
    });
  }, []);

  const removeDuplicateBlock = useCallback((blockKey: string) => {
    setConfig((prev) => {
      const target = prev.homeBlocks.find((b) => b.key === blockKey);
      if (!target) return prev;
      const countOfType = prev.homeBlocks.filter((b) => b.sectionId === target.sectionId).length;
      if (countOfType <= 1) return prev;
      return {
        ...prev,
        homeBlocks: prev.homeBlocks.filter((b) => b.key !== blockKey),
      };
    });
  }, []);

  const updatePalette = useCallback((partial: Partial<FourColorPalette>) => {
    setConfig((prev) => ({
      ...prev,
      palette: { ...prev.palette, ...partial },
    }));
  }, []);

  const updatePageBg = useCallback(
    (partial: {
      pageBgColor?: string;
      pageBgImage?: string;
      pageBgSize?: BgImageSize;
      pageBgRepeat?: BgImageRepeat;
    }) => {
      const cleaned =
        partial.pageBgImage !== undefined
          ? { ...partial, pageBgImage: sanitizeMediaUrl(partial.pageBgImage) }
          : partial;
      setConfig((prev) => ({ ...prev, ...cleaned }));
    },
    [],
  );

  const updateGlobalStyle = useCallback(
    (partial: {
      globalAlign?: "start" | "center" | "end";
      fontScale?: number;
      headingScale?: number;
      heroTitleScale?: number;
      mobileFontScale?: number;
      mobileHeadingScale?: number;
      mobileHeroTitleScale?: number;
      fontFamilyEn?: string;
      fontFamilyAr?: string;
      buttonShape?: ButtonShape;
      buttonBgColor?: string;
      buttonTextColor?: string;
      buttonHoverBgColor?: string;
      animationsEnabled?: boolean;
      carouselAutoPlay?: boolean;
      carouselIntervalSec?: number;
      shadowEnabled?: boolean;
      shadowColor?: string;
      shadowStrength?: ShadowStrength;
      roundedEnabled?: boolean;
      borderRadiusPx?: number;
      imageOverlayEnabled?: boolean;
      imageOverlayOpacity?: number;
      imageOverlayColor?: string;
      heroVideoEnabled?: boolean;
      heroVideoUrl?: string;
      heroShowPrimaryBtn?: boolean;
      heroPrimaryBtnUrl?: string;
      heroShowSecondaryBtn?: boolean;
      heroSecondaryBtnUrl?: string;
      heroShapeStyle?: HeroShapeStyle;
    }) => {
      const cleaned =
        partial.heroVideoUrl !== undefined
          ? { ...partial, heroVideoUrl: sanitizeMediaUrl(partial.heroVideoUrl) }
          : partial;
      setConfig((prev) => ({ ...prev, ...cleaned }));
    },
    [],
  );

  const updateTopbar = useCallback((partial: Partial<TopbarConfig>) => {
    setConfig((prev) => ({ ...prev, topbar: { ...prev.topbar, ...partial } }));
  }, []);

  const updateNavbar = useCallback((partial: Partial<NavbarConfig>) => {
    setConfig((prev) => ({ ...prev, navbar: { ...prev.navbar, ...partial } }));
  }, []);

  const updateSystem = useCallback((partial: Partial<SystemConfig>) => {
    setConfig((prev) => ({ ...prev, system: { ...prev.system, ...partial } }));
  }, []);

  const applyPreset = useCallback((palette: FourColorPalette) => {
    setConfig((prev) => ({ ...prev, palette: { ...palette } }));
  }, []);

  const updateLogo = useCallback((partial: Partial<LogoConfig>) => {
    const cleaned =
      partial.customUrl !== undefined
        ? { ...partial, customUrl: sanitizeMediaUrl(partial.customUrl) }
        : partial;
    setConfig((prev) => ({
      ...prev,
      logo: { ...prev.logo, ...cleaned },
    }));
  }, []);

  const updateRadius = useCallback((radiusStyle: RadiusStyle) => {
    const px = radiusStyle === "sharp" ? 6 : radiusStyle === "soft" ? 34 : 24;
    setConfig((prev) => ({ ...prev, radiusStyle, borderRadiusPx: px, roundedEnabled: true }));
  }, []);

  const updateMotion = useCallback((motionStyle: MotionStyle) => {
    setConfig((prev) => ({ ...prev, motionStyle }));
  }, []);

  const updateSection = useCallback((id: SectionId, partial: Partial<SectionConfig>) => {
    const cleaned: Partial<SectionConfig> = { ...partial };
    if (cleaned.bgImage !== undefined) cleaned.bgImage = sanitizeMediaUrl(cleaned.bgImage);
    if (cleaned.mobileBgImage !== undefined)
      cleaned.mobileBgImage = sanitizeMediaUrl(cleaned.mobileBgImage);
    if (cleaned.image !== undefined) cleaned.image = sanitizeMediaUrl(cleaned.image);
    setConfig((prev) => ({
      ...prev,
      sections: {
        ...prev.sections,
        [id]: { ...prev.sections[id], ...cleaned },
      },
    }));
  }, []);

  const addSectionItem = useCallback((id: SectionId, item: Omit<CustomSectionItem, "id">) => {
    const newItem: CustomSectionItem = {
      ...item,
      image: item.image ? sanitizeMediaUrl(item.image) : undefined,
      id: `item_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    };
    setConfig((prev) => ({
      ...prev,
      sections: {
        ...prev.sections,
        [id]: {
          ...prev.sections[id],
          customItems: [...prev.sections[id].customItems, newItem],
        },
      },
    }));
  }, []);

  const removeSectionItem = useCallback((id: SectionId, itemId: string) => {
    setConfig((prev) => ({
      ...prev,
      sections: {
        ...prev.sections,
        [id]: {
          ...prev.sections[id],
          customItems: prev.sections[id].customItems.filter((it) => it.id !== itemId),
        },
      },
    }));
  }, []);

  const updatePricingPlan = useCallback(
    (planId: string, partial: Partial<EditablePricingPlan>) => {
      setConfig((prev) => ({
        ...prev,
        pricingPlans: prev.pricingPlans.map((p) =>
          p.id === planId ? { ...p, ...partial } : p,
        ),
      }));
    },
    [],
  );

  const addPricingPlan = useCallback((plan: Omit<EditablePricingPlan, "id">) => {
    const newId = `plan_${Date.now()}`;
    setConfig((prev) => ({
      ...prev,
      pricingVersion: PRICING_DATA_VERSION,
      pricingPlans: [...prev.pricingPlans, { ...plan, id: newId }],
      pricingMatrix: prev.pricingMatrix.map((cat) => ({
        ...cat,
        rows: cat.rows.map((row) => ({
          ...row,
          values: {
            ...row.values,
            [newId]: { ar: "متاح", en: "Available", status: "check" },
          },
        })),
      })),
    }));
  }, []);

  const removePricingPlan = useCallback((planId: string) => {
    setConfig((prev) => {
      if (prev.pricingPlans.length <= 1) return prev;
      return {
        ...prev,
        pricingVersion: PRICING_DATA_VERSION,
        pricingPlans: prev.pricingPlans.filter((p) => p.id !== planId),
        pricingMatrix: prev.pricingMatrix.map((cat) => ({
          ...cat,
          rows: cat.rows.map((row) => {
            const nextValues = { ...row.values };
            delete nextValues[planId];
            return { ...row, values: nextValues };
          }),
        })),
      };
    });
  }, []);

  const resetPricingPlans = useCallback(() => {
    setConfig((prev) => ({
      ...prev,
      pricingVersion: PRICING_DATA_VERSION,
      pricingPlans: DEFAULT_PRICING_PLANS,
      pricingMatrix: DEFAULT_PRICING_MATRIX,
      pricingStyle: DEFAULT_PRICING_STYLE,
    }));
  }, []);

  const updatePricingStyle = useCallback((partial: Partial<PricingStyleConfig>) => {
    setConfig((prev) => ({
      ...prev,
      pricingVersion: PRICING_DATA_VERSION,
      pricingStyle: { ...prev.pricingStyle, ...partial },
    }));
  }, []);

  const updatePricingCategory = useCallback(
    (catId: string, partial: Partial<Omit<PricingComparisonCategory, "id" | "rows">>) => {
      setConfig((prev) => ({
        ...prev,
        pricingVersion: PRICING_DATA_VERSION,
        pricingMatrix: prev.pricingMatrix.map((c) =>
          c.id === catId ? { ...c, ...partial } : c,
        ),
      }));
    },
    [],
  );

  const addPricingCategory = useCallback(
    (cat: { titleAr: string; titleEn: string; icon: PricingCategoryIcon }) => {
      const catId = `pcat_${Date.now()}`;
      setConfig((prev) => {
        const defaultValues: Record<string, PricingCellValue> = {};
        for (const p of prev.pricingPlans) {
          defaultValues[p.id] = { ar: "متاح", en: "Available", status: "check" };
        }
        return {
          ...prev,
          pricingVersion: PRICING_DATA_VERSION,
          pricingMatrix: [
            ...prev.pricingMatrix,
            {
              id: catId,
              titleAr: cat.titleAr.trim() || "مزايا إضافية",
              titleEn: cat.titleEn.trim() || "Additional Features",
              icon: cat.icon,
              rows: [
                {
                  id: `prow_${Date.now()}`,
                  labelAr: "ميزة جديدة",
                  labelEn: "New Feature",
                  values: defaultValues,
                },
              ],
            },
          ],
        };
      });
    },
    [],
  );

  const removePricingCategory = useCallback((catId: string) => {
    setConfig((prev) => ({
      ...prev,
      pricingVersion: PRICING_DATA_VERSION,
      pricingMatrix:
        prev.pricingMatrix.length > 1
          ? prev.pricingMatrix.filter((c) => c.id !== catId)
          : prev.pricingMatrix,
    }));
  }, []);

  const updatePricingRow = useCallback(
    (
      catId: string,
      rowId: string,
      partial: Partial<Omit<PricingComparisonRow, "id" | "values">>,
    ) => {
      setConfig((prev) => ({
        ...prev,
        pricingVersion: PRICING_DATA_VERSION,
        pricingMatrix: prev.pricingMatrix.map((c) =>
          c.id === catId
            ? {
                ...c,
                rows: c.rows.map((r) => (r.id === rowId ? { ...r, ...partial } : r)),
              }
            : c,
        ),
      }));
    },
    [],
  );

  const updatePricingCell = useCallback(
    (catId: string, rowId: string, planId: string, cellPatch: Partial<PricingCellValue>) => {
      setConfig((prev) => ({
        ...prev,
        pricingVersion: PRICING_DATA_VERSION,
        pricingMatrix: prev.pricingMatrix.map((c) =>
          c.id === catId
            ? {
                ...c,
                rows: c.rows.map((r) => {
                  if (r.id !== rowId) return r;
                  const existing = r.values[planId] ?? {
                    ar: "",
                    en: "",
                    status: "text" as PricingCellStatus,
                  };
                  return {
                    ...r,
                    values: {
                      ...r.values,
                      [planId]: { ...existing, ...cellPatch },
                    },
                  };
                }),
              }
            : c,
        ),
      }));
    },
    [],
  );

  const addPricingRow = useCallback(
    (
      catId: string,
      row: {
        labelAr: string;
        labelEn: string;
        values?: Record<string, PricingCellValue>;
      },
    ) => {
      const rowId = `prow_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
      setConfig((prev) => {
        const defaultValues: Record<string, PricingCellValue> = {};
        for (const p of prev.pricingPlans) {
          defaultValues[p.id] = row.values?.[p.id] ?? {
            ar: "متاح",
            en: "Available",
            status: "check",
          };
        }
        return {
          ...prev,
          pricingVersion: PRICING_DATA_VERSION,
          pricingMatrix: prev.pricingMatrix.map((c) =>
            c.id === catId
              ? {
                  ...c,
                  rows: [
                    ...c.rows,
                    {
                      id: rowId,
                      labelAr: row.labelAr.trim() || "ميزة جديدة",
                      labelEn: row.labelEn.trim() || "New Feature",
                      values: defaultValues,
                    },
                  ],
                }
              : c,
          ),
        };
      });
    },
    [],
  );

  const removePricingRow = useCallback((catId: string, rowId: string) => {
    setConfig((prev) => ({
      ...prev,
      pricingVersion: PRICING_DATA_VERSION,
      pricingMatrix: prev.pricingMatrix.map((c) =>
        c.id === catId
          ? { ...c, rows: c.rows.filter((r) => r.id !== rowId) }
          : c,
      ),
    }));
  }, []);

  const addCustomCategory = useCallback((cat: Omit<CustomCategoryTheme, "id">) => {
    setConfig((prev) => ({
      ...prev,
      customCategories: [...prev.customCategories, { ...cat, id: `cat_${Date.now()}` }],
    }));
  }, []);

  const removeCustomCategory = useCallback((catId: string) => {
    setConfig((prev) => ({
      ...prev,
      customCategories: prev.customCategories.filter((c) => c.id !== catId),
    }));
  }, []);

  const addCustomBlogPost = useCallback((post: Omit<CustomBlogPost, "id" | "slug">) => {
    const id = `post_${Date.now()}`;
    setConfig((prev) => ({
      ...prev,
      customBlogPosts: [{ ...post, id, slug: id }, ...prev.customBlogPosts],
    }));
  }, []);

  const removeCustomBlogPost = useCallback((postId: string) => {
    setConfig((prev) => ({
      ...prev,
      customBlogPosts: prev.customBlogPosts.filter((p) => p.id !== postId),
    }));
  }, []);

  const upsertBlogPost = useCallback((post: EditableBlogPost) => {
    const cleanImg = sanitizeMediaUrl(post.image) || "/images/souq-ai-studio.webp";
    const safeSlug =
      post.slug
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, "-")
        .replace(/(^-|-$)/g, "") || `post-${Date.now()}`;
    const normalized: EditableBlogPost = {
      ...post,
      id: post.id || `post_${Date.now()}`,
      slug: safeSlug,
      image: cleanImg,
    };
    setConfig((prev) => {
      const exists = prev.blogPosts.some((p) => p.id === normalized.id);
      return {
        ...prev,
        blogPosts: exists
          ? prev.blogPosts.map((p) => (p.id === normalized.id ? normalized : p))
          : [normalized, ...prev.blogPosts],
      };
    });
  }, []);

  const deleteBlogPost = useCallback((postId: string) => {
    setConfig((prev) => ({
      ...prev,
      blogPosts: prev.blogPosts.filter((p) => p.id !== postId),
    }));
  }, []);

  const resetBlogPosts = useCallback(() => {
    setConfig((prev) => ({
      ...prev,
      blogPosts: cloneDefaultBlogPosts(),
    }));
  }, []);

  const updateManagedPage = useCallback(
    (
      pageId: ManagedPageId,
      partial: Partial<Omit<ManagedPageConfig, "id" | "routeSlug">>,
    ) => {
      setConfig((prev) => {
        const cur = prev.managedPages[pageId] ?? DEFAULT_MANAGED_PAGES[pageId];
        const nextHeroImage =
          partial.heroImage !== undefined
            ? sanitizeMediaUrl(partial.heroImage)
            : cur.heroImage;
        return {
          ...prev,
          managedPages: {
            ...prev.managedPages,
            [pageId]: {
              ...cur,
              ...partial,
              heroImage: nextHeroImage,
            },
          },
        };
      });
    },
    [],
  );

  const addManagedPageItem = useCallback(
    (pageId: ManagedPageId, item: Omit<PageContentItem, "id">) => {
      const id = `${pageId}_item_${Date.now()}`;
      setConfig((prev) => {
        const cur = prev.managedPages[pageId] ?? DEFAULT_MANAGED_PAGES[pageId];
        return {
          ...prev,
          managedPages: {
            ...prev.managedPages,
            [pageId]: {
              ...cur,
              items: [...cur.items, { ...item, id }],
            },
          },
        };
      });
    },
    [],
  );

  const updateManagedPageItem = useCallback(
    (
      pageId: ManagedPageId,
      itemId: string,
      partial: Partial<Omit<PageContentItem, "id">>,
    ) => {
      setConfig((prev) => {
        const cur = prev.managedPages[pageId] ?? DEFAULT_MANAGED_PAGES[pageId];
        return {
          ...prev,
          managedPages: {
            ...prev.managedPages,
            [pageId]: {
              ...cur,
              items: cur.items.map((it) => (it.id === itemId ? { ...it, ...partial } : it)),
            },
          },
        };
      });
    },
    [],
  );

  const removeManagedPageItem = useCallback((pageId: ManagedPageId, itemId: string) => {
    setConfig((prev) => {
      const cur = prev.managedPages[pageId] ?? DEFAULT_MANAGED_PAGES[pageId];
      return {
        ...prev,
        managedPages: {
          ...prev.managedPages,
          [pageId]: {
            ...cur,
            items: cur.items.filter((it) => it.id !== itemId),
          },
        },
      };
    });
  }, []);

  const moveManagedPageItem = useCallback(
    (pageId: ManagedPageId, itemId: string, dir: "up" | "down") => {
      setConfig((prev) => {
        const cur = prev.managedPages[pageId] ?? DEFAULT_MANAGED_PAGES[pageId];
        const idx = cur.items.findIndex((it) => it.id === itemId);
        if (idx === -1) return prev;
        const target = dir === "up" ? idx - 1 : idx + 1;
        if (target < 0 || target >= cur.items.length) return prev;
        const next = [...cur.items];
        const [moved] = next.splice(idx, 1);
        next.splice(target, 0, moved);
        return {
          ...prev,
          managedPages: {
            ...prev.managedPages,
            [pageId]: { ...cur, items: next },
          },
        };
      });
    },
    [],
  );

  const resetManagedPage = useCallback((pageId: ManagedPageId) => {
    const defaults = cloneManagedPages();
    setConfig((prev) => ({
      ...prev,
      managedPages: {
        ...prev.managedPages,
        [pageId]: defaults[pageId],
      },
    }));
  }, []);

  const updateInnerPage = useCallback(
    (
      pageId: EditableInnerPageId,
      partial: Partial<Omit<InnerPageConfig, "id" | "routeSlug">>,
    ) => {
      setConfig((prev) => {
        const cur = prev.innerPages?.[pageId] ?? cloneInnerPages()[pageId];
        const nextHero =
          partial.heroImage !== undefined
            ? sanitizeMediaUrl(partial.heroImage) || cur.heroImage
            : cur.heroImage;
        const nextStory =
          partial.storyImage !== undefined
            ? sanitizeMediaUrl(partial.storyImage) || cur.storyImage
            : cur.storyImage;
        return {
          ...prev,
          innerPages: {
            ...prev.innerPages,
            [pageId]: {
              ...cur,
              ...partial,
              id: pageId,
              routeSlug: cur.routeSlug,
              heroImage: nextHero,
              storyImage: nextStory,
            },
          },
        };
      });
    },
    [],
  );

  const resetInnerPage = useCallback((pageId: EditableInnerPageId) => {
    const defaults = cloneInnerPages();
    setConfig((prev) => ({
      ...prev,
      innerPages: {
        ...prev.innerPages,
        [pageId]: defaults[pageId],
      },
    }));
  }, []);

  const updateThemeCardOverride = useCallback(
    (themeId: string, partial: Partial<EditableThemeCardOverride>) => {
      setConfig((prev) => {
        const cur = prev.themeCardOverrides?.[themeId] ?? {};
        return {
          ...prev,
          themeCardOverrides: {
            ...prev.themeCardOverrides,
            [themeId]: {
              ...cur,
              ...partial,
              image:
                partial.image !== undefined
                  ? sanitizeMediaUrl(partial.image) || cur.image
                  : cur.image,
            },
          },
        };
      });
    },
    [],
  );

  const resetThemeCardOverrides = useCallback(() => {
    setConfig((prev) => ({
      ...prev,
      themeCardOverrides: {},
    }));
  }, []);

  const updateInstallStepOverride = useCallback(
    (stepId: string, partial: Partial<InstallStepOverride>) => {
      setConfig((prev) => ({
        ...prev,
        installStepOverrides: {
          ...prev.installStepOverrides,
          [stepId]: {
            ...(prev.installStepOverrides?.[stepId] ?? {}),
            ...partial,
          },
        },
      }));
    },
    [],
  );

  const resetInstallStepOverrides = useCallback(() => {
    setConfig((prev) => ({
      ...prev,
      installStepOverrides: {},
    }));
  }, []);

  const updateContactConfig = useCallback((partial: Partial<ContactPageConfig>) => {
    setConfig((prev) => {
      const nextContact: ContactPageConfig = {
        ...prev.contactConfig,
        ...partial,
        heroImage:
          partial.heroImage !== undefined
            ? sanitizeMediaUrl(partial.heroImage) || DEFAULT_CONTACT_CONFIG.heroImage
            : prev.contactConfig.heroImage,
      };
      // Keep global system WhatsApp & Phone numbers synced automatically
      const nextSystem = {
        ...prev.system,
        whatsappNumber:
          partial.whatsappNumber !== undefined
            ? partial.whatsappNumber
            : prev.system.whatsappNumber,
        phoneNumber:
          partial.phoneNumber !== undefined ? partial.phoneNumber : prev.system.phoneNumber,
      };
      return {
        ...prev,
        contactConfig: nextContact,
        system: nextSystem,
      };
    });
  }, []);

  const resetContactConfig = useCallback(() => {
    setConfig((prev) => ({
      ...prev,
      contactConfig: cloneContactConfig(),
    }));
  }, []);

  const updateHeroSlideImage = useCallback(
    (sliderKey: keyof HeroSlidesConfig, index: number, url: string) => {
      const cleaned = url.trim() ? sanitizeMediaUrl(url) : "";
      setConfig((prev) => {
        const currentArr = [
          ...(prev.heroSlides?.[sliderKey] ?? DEFAULT_HERO_SLIDES[sliderKey]),
        ];
        if (index < 0 || index >= currentArr.length) return prev;
        currentArr[index] =
          cleaned || (sliderKey === "slider3" ? "" : DEFAULT_HERO_SLIDES[sliderKey][index] ?? "");
        return {
          ...prev,
          heroSlides: {
            ...(prev.heroSlides ?? DEFAULT_HERO_SLIDES),
            [sliderKey]: currentArr,
          },
        };
      });
    },
    [],
  );

  const updateHeroSlideMobileImage = useCallback(
    (sliderKey: keyof HeroSlidesConfig, index: number, url: string) => {
      const cleaned = url.trim() ? sanitizeMediaUrl(url) : "";
      setConfig((prev) => {
        const currentArr = [
          ...(prev.heroSlidesMobile?.[sliderKey] ?? DEFAULT_HERO_SLIDES_MOBILE[sliderKey]),
        ];
        if (index < 0 || index >= currentArr.length) return prev;
        currentArr[index] = cleaned;
        return {
          ...prev,
          heroSlidesMobile: {
            ...(prev.heroSlidesMobile ?? DEFAULT_HERO_SLIDES_MOBILE),
            [sliderKey]: currentArr,
          },
        };
      });
    },
    [],
  );

  const updateHeroSlideText = useCallback(
    (
      sliderKey: keyof HeroSlidesConfig,
      index: number,
      partial: Partial<HeroSlideTextOverride>,
    ) => {
      setConfig((prev) => {
        const currentArr = [
          ...(prev.heroSlideTexts?.[sliderKey] ?? DEFAULT_HERO_SLIDE_TEXTS[sliderKey]),
        ];
        if (index < 0 || index >= currentArr.length) return prev;
        currentArr[index] = {
          ...(currentArr[index] ?? {}),
          ...partial,
        };
        return {
          ...prev,
          heroSlideTexts: {
            ...(prev.heroSlideTexts ?? DEFAULT_HERO_SLIDE_TEXTS),
            [sliderKey]: currentArr,
          },
        };
      });
    },
    [],
  );

  const resetHeroSlides = useCallback(() => {
    setConfig((prev) => ({
      ...prev,
      heroSlides: {
        slider1: [...DEFAULT_HERO_SLIDES.slider1],
        slider2: [...DEFAULT_HERO_SLIDES.slider2],
        slider3: [...DEFAULT_HERO_SLIDES.slider3],
      },
      heroSlidesMobile: {
        slider1: ["", "", "", ""],
        slider2: ["", "", ""],
        slider3: ["", "", ""],
      },
      heroSlideTexts: {
        slider1: [{}, {}, {}, {}],
        slider2: [{}, {}, {}],
        slider3: [{}, {}, {}],
      },
    }));
  }, []);

  const updateSectionGalleryImage = useCallback(
    (id: SectionId, index: number, url: string) => {
      const cleaned = url.trim() ? sanitizeMediaUrl(url) : "";
      setConfig((prev) => {
        const curSec = prev.sections[id];
        const nextGallery = [...(curSec.galleryImages ?? [])];
        nextGallery[index] = cleaned;
        return {
          ...prev,
          sections: {
            ...prev.sections,
            [id]: {
              ...curSec,
              galleryImages: nextGallery,
            },
          },
        };
      });
    },
    [],
  );

  const setInlineTextOverride = useCallback((key: string, text: string) => {
    if (!key) return;
    setConfig((prev) => ({
      ...prev,
      inlineTextOverrides: {
        ...(prev.inlineTextOverrides ?? {}),
        [key]: text,
      },
    }));
  }, []);

  const removeInlineTextOverride = useCallback((key: string) => {
    setConfig((prev) => {
      const next = { ...(prev.inlineTextOverrides ?? {}) };
      delete next[key];
      return {
        ...prev,
        inlineTextOverrides: next,
      };
    });
  }, []);

  const setInlineFontSizeOverride = useCallback((key: string, sizePx: number) => {
    if (!key) return;
    const clamped = Math.max(10, Math.min(260, Math.round(sizePx)));
    setConfig((prev) => ({
      ...prev,
      inlineFontSizeOverrides: {
        ...(prev.inlineFontSizeOverrides ?? {}),
        [key]: clamped,
      },
    }));
  }, []);

  const removeInlineFontSizeOverride = useCallback((key: string) => {
    setConfig((prev) => {
      const next = { ...(prev.inlineFontSizeOverrides ?? {}) };
      delete next[key];
      return {
        ...prev,
        inlineFontSizeOverrides: next,
      };
    });
  }, []);

  const setInlineOffsetYOverride = useCallback((key: string, offsetPx: number) => {
    if (!key) return;
    const clamped = Math.max(-400, Math.min(400, Math.round(offsetPx)));
    setConfig((prev) => ({
      ...prev,
      inlineOffsetYOverrides: {
        ...(prev.inlineOffsetYOverrides ?? {}),
        [key]: clamped,
      },
    }));
  }, []);

  const removeInlineOffsetYOverride = useCallback((key: string) => {
    setConfig((prev) => {
      const next = { ...(prev.inlineOffsetYOverrides ?? {}) };
      delete next[key];
      return {
        ...prev,
        inlineOffsetYOverrides: next,
      };
    });
  }, []);

  const setInlineTextAlignOverride = useCallback(
    (key: string, align: "left" | "center" | "right") => {
      if (!key) return;
      setConfig((prev) => ({
        ...prev,
        inlineTextAlignOverrides: {
          ...(prev.inlineTextAlignOverrides ?? {}),
          [key]: align,
        },
      }));
    },
    [],
  );

  const removeInlineTextAlignOverride = useCallback((key: string) => {
    setConfig((prev) => {
      const next = { ...(prev.inlineTextAlignOverrides ?? {}) };
      delete next[key];
      return {
        ...prev,
        inlineTextAlignOverrides: next,
      };
    });
  }, []);

  const resetAllInlineTextOverrides = useCallback(() => {
    setConfig((prev) => ({
      ...prev,
      inlineTextOverrides: {},
      inlineFontSizeOverrides: {},
      inlineOffsetYOverrides: {},
      inlineTextAlignOverrides: {},
    }));
  }, []);

  const resetSection = useCallback((id: SectionId) => {
    setConfig((prev) => ({
      ...prev,
      sections: {
        ...prev.sections,
        [id]: { ...DEFAULT_CUSTOMIZER_CONFIG.sections[id] },
      },
    }));
  }, []);

  const clearSectionEditing = useCallback(
    (id: SectionId) => {
      resetSection(id);
      setSelectedInnerCardId(null);
      setSelectedInnerElId(null);
    },
    [resetSection],
  );

  const undo = useCallback(() => {
    flushPendingHistory();
    const entry = pastHistoryRef.current.pop();
    if (!entry) {
      syncHistoryUi();
      return;
    }
    const current = lastHistorySnapRef.current;
    futureHistoryRef.current = [
      ...futureHistoryRef.current,
      {
        id: entry.id,
        label: entry.label,
        at: Date.now(),
        snapshot: current,
      },
    ];
    skipHistoryRef.current = true;
    lastHistorySnapRef.current = entry.snapshot;
    setConfig(mergeStoredConfig(JSON.parse(entry.snapshot)));
    syncHistoryUi();
    notify("Undo", "info");
  }, [flushPendingHistory, notify, syncHistoryUi]);

  const redo = useCallback(() => {
    flushPendingHistory();
    const entry = futureHistoryRef.current.pop();
    if (!entry) {
      syncHistoryUi();
      return;
    }
    const current = lastHistorySnapRef.current;
    pastHistoryRef.current = [
      ...pastHistoryRef.current.slice(-(HISTORY_LIMIT - 1)),
      {
        id: entry.id,
        label: entry.label,
        at: Date.now(),
        snapshot: current,
      },
    ];
    skipHistoryRef.current = true;
    lastHistorySnapRef.current = entry.snapshot;
    setConfig(mergeStoredConfig(JSON.parse(entry.snapshot)));
    syncHistoryUi();
    notify("Redo", "info");
  }, [flushPendingHistory, notify, syncHistoryUi]);

  const jumpHistoryBack = useCallback(
    (steps: number) => {
      flushPendingHistory();
      const n = Math.max(1, Math.min(steps, pastHistoryRef.current.length));
      if (n < 1) return;
      let current = lastHistorySnapRef.current;
      let targetSnap = "";
      for (let i = 0; i < n; i += 1) {
        const entry = pastHistoryRef.current.pop();
        if (!entry) break;
        futureHistoryRef.current = [
          ...futureHistoryRef.current,
          {
            id: entry.id,
            label: entry.label,
            at: Date.now(),
            snapshot: current,
          },
        ];
        current = entry.snapshot;
        targetSnap = entry.snapshot;
      }
      if (!targetSnap) {
        syncHistoryUi();
        return;
      }
      skipHistoryRef.current = true;
      lastHistorySnapRef.current = targetSnap;
      setConfig(mergeStoredConfig(JSON.parse(targetSnap)));
      syncHistoryUi();
      notify(`Undo ×${n}`, "info");
    },
    [flushPendingHistory, notify, syncHistoryUi],
  );

  const clearHistory = useCallback(() => {
    flushPendingHistory();
    pastHistoryRef.current = [];
    futureHistoryRef.current = [];
    syncHistoryUi();
  }, [flushPendingHistory, syncHistoryUi]);

  useEffect(() => {
    if (!adminMode || !drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      const mod = e.ctrlKey || e.metaKey;
      if (!mod) return;
      const key = e.key.toLowerCase();
      if (key === "z" && !e.shiftKey) {
        e.preventDefault();
        undo();
      } else if (key === "y" || (key === "z" && e.shiftKey)) {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [adminMode, drawerOpen, undo, redo]);

  const resetAll = useCallback(() => {
    skipHistoryRef.current = true;
    pastHistoryRef.current = [];
    futureHistoryRef.current = [];
    syncHistoryUi();
    setConfig(DEFAULT_CUSTOMIZER_CONFIG);
    setDevice("desktop");
    lastServerJsonRef.current = "";
    pendingConfigRef.current = null;
    lastHistorySnapRef.current = JSON.stringify(DEFAULT_CUSTOMIZER_CONFIG);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    fetch("/api/site-config", {
      method: "DELETE",
      headers: { "X-Requested-With": "XMLHttpRequest" },
      credentials: "include",
    })
      .then((res) => {
        setServerPersistStatus(res.ok ? "saved" : "error");
      })
      .catch(() => {
        setServerPersistStatus("error");
      });
  }, [syncHistoryUi]);

  const importConfig = useCallback((raw: Partial<StoreCustomizerConfig>) => {
    skipHistoryRef.current = true;
    setConfig(mergeStoredConfig(raw));
  }, []);

  const value = useMemo<CustomizerContextValue>(
    () => ({
      config,
      adminMode,
      adminEmail,
      setAdminMode,
      customizerBtnVisible,
      setCustomizerBtnVisible,
      logoutSuperAdmin,
      serverPersistStatus,
      flushServerPersist,
      toast,
      notify,
      dismissToast,
      popupPreviewOpen,
      setPopupPreviewOpen,
      drawerOpen,
      setDrawerOpen,
      activeTab,
      setActiveTab,
      selectedSection,
      setSelectedSection,
      selectedInnerCardId,
      setSelectedInnerCardId,
      selectedInnerElId,
      setSelectedInnerElId,
      selectInnerCard,
      selectInnerEl,
      updateInnerElStyle,
      clearInnerElStyle,
      openSectionEditor,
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
      setInlineTextOverride,
      removeInlineTextOverride,
      setInlineFontSizeOverride,
      removeInlineFontSizeOverride,
      setInlineOffsetYOverride,
      removeInlineOffsetYOverride,
      setInlineTextAlignOverride,
      removeInlineTextAlignOverride,
      resetAllInlineTextOverrides,
      copiedStyle,
      copySectionStyle,
      pasteSectionStyle,
      moveSectionUp,
      moveSectionDown,
      duplicateSectionBlock,
      removeDuplicateBlock,
      updatePalette,
      updatePageBg,
      updateGlobalStyle,
      updateTopbar,
      updateNavbar,
      updateSystem,
      applyPreset,
      updateLogo,
      updateRadius,
      updateMotion,
      updateSection,
      addSectionItem,
      removeSectionItem,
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
      addCustomCategory,
      removeCustomCategory,
      addCustomBlogPost,
      removeCustomBlogPost,
      upsertBlogPost,
      deleteBlogPost,
      resetBlogPosts,
      updateManagedPage,
      addManagedPageItem,
      updateManagedPageItem,
      removeManagedPageItem,
      moveManagedPageItem,
      resetManagedPage,
      updateInnerPage,
      resetInnerPage,
      updateThemeCardOverride,
      resetThemeCardOverrides,
      updateInstallStepOverride,
      resetInstallStepOverrides,
      updateContactConfig,
      resetContactConfig,
      supportChatOpen,
      setSupportChatOpen,
      supportChatTab,
      setSupportChatTab,
      openSupportChat,
      resetSection,
      clearSectionEditing,
      resetAll,
      importConfig,
      canUndo: historyUi.past > 0,
      canRedo: historyUi.future > 0,
      historyPastCount: historyUi.past,
      historyFutureCount: historyUi.future,
      historyLabels: historyUi.labels,
      undo,
      redo,
      jumpHistoryBack,
      clearHistory,
    }),
    [
      config,
      adminMode,
      adminEmail,
      setAdminMode,
      customizerBtnVisible,
      setCustomizerBtnVisible,
      logoutSuperAdmin,
      serverPersistStatus,
      flushServerPersist,
      toast,
      notify,
      dismissToast,
      popupPreviewOpen,
      drawerOpen,
      activeTab,
      selectedSection,
      selectedInnerCardId,
      selectedInnerElId,
      selectInnerCard,
      selectInnerEl,
      updateInnerElStyle,
      clearInnerElStyle,
      openSectionEditor,
      device,
      editOverlay,
      inlineEditEnabled,
      updateHeroSlideImage,
      updateHeroSlideMobileImage,
      updateHeroSlideText,
      resetHeroSlides,
      updateSectionGalleryImage,
      setInlineTextOverride,
      removeInlineTextOverride,
      setInlineFontSizeOverride,
      removeInlineFontSizeOverride,
      setInlineOffsetYOverride,
      removeInlineOffsetYOverride,
      setInlineTextAlignOverride,
      removeInlineTextAlignOverride,
      resetAllInlineTextOverrides,
      copiedStyle,
      copySectionStyle,
      pasteSectionStyle,
      moveSectionUp,
      moveSectionDown,
      duplicateSectionBlock,
      removeDuplicateBlock,
      updatePalette,
      updatePageBg,
      updateGlobalStyle,
      updateTopbar,
      updateNavbar,
      updateSystem,
      applyPreset,
      updateLogo,
      updateRadius,
      updateMotion,
      updateSection,
      addSectionItem,
      removeSectionItem,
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
      addCustomCategory,
      removeCustomCategory,
      addCustomBlogPost,
      removeCustomBlogPost,
      upsertBlogPost,
      deleteBlogPost,
      resetBlogPosts,
      updateManagedPage,
      addManagedPageItem,
      updateManagedPageItem,
      removeManagedPageItem,
      moveManagedPageItem,
      resetManagedPage,
      updateInnerPage,
      resetInnerPage,
      updateThemeCardOverride,
      resetThemeCardOverrides,
      updateInstallStepOverride,
      resetInstallStepOverrides,
      updateContactConfig,
      resetContactConfig,
      supportChatOpen,
      supportChatTab,
      openSupportChat,
      resetSection,
      clearSectionEditing,
      resetAll,
      importConfig,
      historyUi,
      undo,
      redo,
      jumpHistoryBack,
      clearHistory,
    ],
  );

  return <CustomizerContext.Provider value={value}>{children}</CustomizerContext.Provider>;
}

export function useStoreCustomizer() {
  const ctx = useContext(CustomizerContext);
  if (!ctx) {
    throw new Error("useStoreCustomizer must be used inside StoreCustomizerProvider");
  }
  return ctx;
}

export function useSectionConfig(id: SectionId) {
  const ctx = useContext(CustomizerContext);
  if (!ctx) {
    return {
      section: DEFAULT_CUSTOMIZER_CONFIG.sections[id],
      openEditor: () => {},
      editOverlay: false,
      motionStyle: "smooth" as MotionStyle,
      adminMode: false,
    };
  }
  return {
    section: ctx.config.sections[id],
    openEditor: () => ctx.openSectionEditor(id),
    editOverlay: ctx.adminMode && (ctx.editOverlay || ctx.drawerOpen),
    motionStyle: ctx.config.motionStyle,
    adminMode: ctx.adminMode,
  };
}

export function SectionIconView({
  name,
  size = 15,
  className,
  style,
}: {
  name: IconKey;
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  switch (name) {
    case "rocket":
      return <Rocket size={size} className={className} style={style} />;
    case "store":
      return <Store size={size} className={className} style={style} />;
    case "layers":
      return <Layers size={size} className={className} style={style} />;
    case "cpu":
      return <Cpu size={size} className={className} style={style} />;
    case "shield":
      return <ShieldCheck size={size} className={className} style={style} />;
    case "zap":
      return <Zap size={size} className={className} style={style} />;
    case "crown":
      return <Crown size={size} className={className} style={style} />;
    case "palette":
      return <Palette size={size} className={className} style={style} />;
    case "bag":
      return <ShoppingBag size={size} className={className} style={style} />;
    case "trending":
      return <TrendingUp size={size} className={className} style={style} />;
    case "award":
      return <Award size={size} className={className} style={style} />;
    case "globe":
      return <Globe size={size} className={className} style={style} />;
    case "chat":
      return <MessageCircle size={size} className={className} style={style} />;
    case "gift":
      return <Gift size={size} className={className} style={style} />;
    case "dashboard":
      return <LayoutDashboard size={size} className={className} style={style} />;
    case "shirt":
      return <Shirt size={size} className={className} style={style} />;
    case "coffee":
      return <Coffee size={size} className={className} style={style} />;
    case "flower":
      return <Flower2 size={size} className={className} style={style} />;
    case "smartphone":
      return <Smartphone size={size} className={className} style={style} />;
    case "gem":
      return <Gem size={size} className={className} style={style} />;
    case "sofa":
      return <Sofa size={size} className={className} style={style} />;
    case "car":
      return <Car size={size} className={className} style={style} />;
    case "food":
      return <UtensilsCrossed size={size} className={className} style={style} />;
    case "sparkles":
    default:
      return <Sparkles size={size} className={className} style={style} />;
  }
}
