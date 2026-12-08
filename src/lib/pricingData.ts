export type PricingPlanTone = "teal" | "blue" | "gold" | "navy";

export type PricingPlanIcon = "store" | "trending" | "crown" | "rocket" | "sparkles";

export type PricingCategoryIcon =
  | "store"
  | "cart"
  | "paintbrush"
  | "cpu"
  | "megaphone"
  | "barchart";

export type PricingCellStatus =
  | "check"
  | "dash"
  | "amber"
  | "text"
  | "highlight"
  | "book"
  | "headset";

export type PricingCellValue = {
  ar: string;
  en: string;
  status: PricingCellStatus;
};

export type PricingComparisonRow = {
  id: string;
  labelAr: string;
  labelEn: string;
  values: Record<string, PricingCellValue>;
};

export type PricingComparisonCategory = {
  id: string;
  titleAr: string;
  titleEn: string;
  icon: PricingCategoryIcon;
  rows: PricingComparisonRow[];
};

export type EditablePricingPlan = {
  id: string;
  nameAr: string;
  nameEn: string;
  descAr: string;
  descEn: string;
  monthly: number;
  featured: boolean;
  badgeAr?: string;
  badgeEn?: string;
  tone?: PricingPlanTone;
  icon?: PricingPlanIcon;
  featuresAr: string[];
  featuresEn: string[];
};

export type PricingStyleConfig = {
  headerBg: string;
  headerText: string;
  accentColor: string;
  priceBg: string;
  priceText: string;
  cellBg: string;
  cellAltBg: string;
  categoryBg: string;
  textColor: string;
  checkColor: string;
  buttonBg: string;
  buttonText: string;
  cardRadius: number;
};

export const DEFAULT_PRICING_STYLE: PricingStyleConfig = {
  headerBg: "#112E4D",
  headerText: "#FFFFFF",
  accentColor: "#C5A86E",
  priceBg: "#FFFFFF",
  priceText: "#0B1F35",
  cellBg: "#FFFFFF",
  cellAltBg: "#F8FAFC",
  categoryBg: "#F1F5F9",
  textColor: "#0B1F35",
  checkColor: "#15803D",
  buttonBg: "#112E4D",
  buttonText: "#FFFFFF",
  cardRadius: 18,
};

export const PRICING_STYLE_PRESETS: {
  id: string;
  nameAr: string;
  nameEn: string;
  style: PricingStyleConfig;
}[] = [
  {
    id: "souq-navy-gold",
    nameAr: "كحلي سوق بوينت وذهبي",
    nameEn: "Souq Navy & Gold",
    style: { ...DEFAULT_PRICING_STYLE },
  },
  {
    id: "obsidian-clean",
    nameAr: "أسود عصري فخم",
    nameEn: "Executive Dark",
    style: {
      ...DEFAULT_PRICING_STYLE,
      headerBg: "#0F172A",
      accentColor: "#D4AF37",
      buttonBg: "#0F172A",
    },
  },
  {
    id: "royal-ocean",
    nameAr: "أزرق ملكي موحّد",
    nameEn: "Unified Royal Blue",
    style: {
      ...DEFAULT_PRICING_STYLE,
      headerBg: "#155E95",
      accentColor: "#7CC8CE",
      categoryBg: "#EFF6FC",
      cellAltBg: "#F7FBFE",
      buttonBg: "#155E95",
    },
  },
  {
    id: "emerald-pro",
    nameAr: "أخضر زمردي موحّد",
    nameEn: "Unified Emerald",
    style: {
      ...DEFAULT_PRICING_STYLE,
      headerBg: "#0F6E6E",
      accentColor: "#DFB864",
      categoryBg: "#EEF8F8",
      cellAltBg: "#F6FBFB",
      buttonBg: "#0F6E6E",
    },
  },
  {
    id: "pure-white-minimal",
    nameAr: "أبيض نقي مع نص داكن",
    nameEn: "Pure White Minimal",
    style: {
      ...DEFAULT_PRICING_STYLE,
      headerBg: "#F8FAFC",
      headerText: "#0B1F35",
      accentColor: "#112E4D",
      priceBg: "#112E4D",
      priceText: "#FFFFFF",
      categoryBg: "#F1F5F9",
      cellBg: "#FFFFFF",
      cellAltBg: "#F8FAFC",
      buttonBg: "#112E4D",
      buttonText: "#FFFFFF",
    },
  },
];

export const PRICING_DATA_VERSION = 3;

export const DEFAULT_PRICING_PLANS: EditablePricingPlan[] = [
  {
    id: "basic",
    nameAr: "أساسي",
    nameEn: "Basic",
    descAr: "للتجار الجدد والمتاجر الصغيرة",
    descEn: "For new merchants & small stores",
    monthly: 100,
    featured: false,
    tone: "teal",
    icon: "store",
    featuresAr: [
      "إنشاء المتجر وإعداداته بالكامل",
      "حتى 20 منتج · حتى 30 طلب شهرياً",
      "50 صورة بالذكاء الاصطناعي شهرياً",
      "20 رسالة واتساب تسويقية + 100 خدمية",
      "إعدادات SEO وصفحات المتجر والسياسات",
      "تقارير مبيعات أساسية وحساب موظف واحد",
      "مركز المساعدة والدعم التوجيهي",
    ],
    featuresEn: [
      "Full store creation & core configuration",
      "Up to 20 products · Up to 30 orders/month",
      "50 AI-generated images per month",
      "20 marketing + 100 service WhatsApp messages",
      "SEO settings, store pages & policies",
      "Basic sales reports & 1 staff account",
      "Help Center knowledge & onboarding support",
    ],
  },
  {
    id: "growth",
    nameAr: "النمو",
    nameEn: "Growth",
    descAr: "للمتاجر النامية",
    descEn: "For growing stores",
    monthly: 300,
    featured: false,
    tone: "blue",
    icon: "trending",
    featuresAr: [
      "حتى 500 منتج · حتى 500 طلب شهرياً",
      "حتى 3 مستودعات وإدارة مخزون متقدمة",
      "100 صورة بالذكاء الاصطناعي شهرياً + مستشار ذكي",
      "استوديو التصميم + قوالب متعددة متقدمة",
      "استعادة السلات المتروكة وتقييمات المنتجات",
      "60 رسالة واتساب تسويقية + 300 خدمية",
      "التسويق بالعمولة وجدولة حتى 20 منشور",
      "تقارير متقدمة + حتى 3 موظفين + دعم قياسي",
    ],
    featuresEn: [
      "Up to 500 products · Up to 500 orders/month",
      "Up to 3 warehouses & advanced inventory",
      "100 AI images/month + Smart Store Advisor",
      "AI Design Studio + multiple store themes",
      "Abandoned cart recovery & product reviews",
      "60 marketing + 300 service WhatsApp messages",
      "Affiliate marketing & up to 20 scheduled posts",
      "Advanced reports, up to 3 staff & standard support",
    ],
  },
  {
    id: "premium",
    nameAr: "مميز",
    nameEn: "Premium",
    descAr: "للمتاجر النشطة والمتقدمة",
    descEn: "For active & advanced stores",
    monthly: 600,
    featured: true,
    badgeAr: "الأكثر شمولاً",
    badgeEn: "Most Comprehensive",
    tone: "gold",
    icon: "crown",
    featuresAr: [
      "منتجات غير محدودة · طلبات شهرية غير محدودة",
      "حتى 10 مستودعات واستيراد وتصدير متقدم",
      "200 صورة بالذكاء الاصطناعي شهرياً + أولوية أعلى",
      "كل القوالب المتاحة + استوديو التصميم الكامل",
      "بيع إضافي ومتقاطع متقدم وتكاملات تتبع شاملة",
      "جدولة حتى 60 منشور تواصل + التسويق بالعمولة",
      "تقارير تفصيلية + حتى 10 موظفين بصلاحيات متقدمة",
      "دعم فني ذو أولوية عالية واستجابة فورية",
    ],
    featuresEn: [
      "Unlimited products · Unlimited monthly orders",
      "Up to 10 warehouses & advanced import/export",
      "200 AI images/month + higher AI priority",
      "All available themes + full AI Design Studio",
      "Advanced upselling, cross-selling & ad pixels",
      "Up to 60 scheduled social posts + affiliate system",
      "Detailed analytics, up to 10 staff & advanced roles",
      "Priority technical support & fast SLA",
    ],
  },
];

function cell(ar: string, en: string, status: PricingCellStatus): PricingCellValue {
  return { ar, en, status };
}

export const DEFAULT_PRICING_MATRIX: PricingComparisonCategory[] = [
  {
    id: "cat-store-catalog",
    titleAr: "إعداد المتجر والكتالوج",
    titleEn: "Store Setup & Catalog",
    icon: "store",
    rows: [
      {
        id: "store-setup",
        labelAr: "إنشاء المتجر وإعداداته",
        labelEn: "Store creation & setup",
        values: {
          basic: cell("متاح", "Available", "check"),
          growth: cell("متاح", "Available", "check"),
          premium: cell("متاح", "Available", "check"),
        },
      },
      {
        id: "products-categories",
        labelAr: "إدارة المنتجات والتصنيفات",
        labelEn: "Products & categories management",
        values: {
          basic: cell("أساسية", "Basic", "check"),
          growth: cell("متقدمة", "Advanced", "check"),
          premium: cell("متقدمة", "Advanced", "check"),
        },
      },
      {
        id: "products-limit",
        labelAr: "عدد المنتجات",
        labelEn: "Number of products",
        values: {
          basic: cell("حتى 20", "Up to 20", "text"),
          growth: cell("حتى 500", "Up to 500", "text"),
          premium: cell("غير محدود", "Unlimited", "highlight"),
        },
      },
      {
        id: "product-options",
        labelAr: "خيارات المنتجات",
        labelEn: "Product options & variants",
        values: {
          basic: cell("أساسية", "Basic", "check"),
          growth: cell("متقدمة", "Advanced", "check"),
          premium: cell("متقدمة", "Advanced", "check"),
        },
      },
      {
        id: "warehouses",
        labelAr: "المستودعات",
        labelEn: "Warehouses",
        values: {
          basic: cell("مستودع واحد", "1 warehouse", "text"),
          growth: cell("حتى 3", "Up to 3", "text"),
          premium: cell("حتى 10", "Up to 10", "text"),
        },
      },
      {
        id: "inventory",
        labelAr: "إدارة المخزون",
        labelEn: "Inventory management",
        values: {
          basic: cell("أساسية", "Basic", "check"),
          growth: cell("متقدمة", "Advanced", "check"),
          premium: cell("متقدمة", "Advanced", "check"),
        },
      },
      {
        id: "import-export",
        labelAr: "استيراد وتصدير المنتجات",
        labelEn: "Import & export products",
        values: {
          basic: cell("غير متاح", "Not available", "dash"),
          growth: cell("محدود", "Limited", "amber"),
          premium: cell("متقدم", "Advanced", "check"),
        },
      },
    ],
  },
  {
    id: "cat-orders-customers",
    titleAr: "الطلبات والعملاء",
    titleEn: "Orders & Customers",
    icon: "cart",
    rows: [
      {
        id: "orders-mgmt",
        labelAr: "إدارة الطلبات",
        labelEn: "Orders management",
        values: {
          basic: cell("أساسية", "Basic", "check"),
          growth: cell("متقدمة", "Advanced", "check"),
          premium: cell("متقدمة", "Advanced", "check"),
        },
      },
      {
        id: "monthly-orders",
        labelAr: "عدد الطلبات شهرياً",
        labelEn: "Monthly orders limit",
        values: {
          basic: cell("حتى 30", "Up to 30", "text"),
          growth: cell("حتى 500", "Up to 500", "text"),
          premium: cell("غير محدود", "Unlimited", "highlight"),
        },
      },
      {
        id: "customers-mgmt",
        labelAr: "إدارة العملاء",
        labelEn: "Customers management",
        values: {
          basic: cell("أساسية", "Basic", "check"),
          growth: cell("متقدمة", "Advanced", "check"),
          premium: cell("متقدمة", "Advanced", "check"),
        },
      },
      {
        id: "coupons-discounts",
        labelAr: "الكوبونات والخصومات",
        labelEn: "Coupons & discounts",
        values: {
          basic: cell("محدودة", "Limited", "amber"),
          growth: cell("متاحة", "Available", "check"),
          premium: cell("متقدمة", "Advanced", "check"),
        },
      },
      {
        id: "abandoned-carts",
        labelAr: "استعادة السلات المتروكة",
        labelEn: "Abandoned cart recovery",
        values: {
          basic: cell("غير متاحة", "Not available", "dash"),
          growth: cell("متاحة", "Available", "check"),
          premium: cell("متاحة", "Available", "check"),
        },
      },
      {
        id: "product-reviews",
        labelAr: "تقييمات المنتجات",
        labelEn: "Product reviews",
        values: {
          basic: cell("غير متاحة", "Not available", "dash"),
          growth: cell("متاحة", "Available", "check"),
          premium: cell("متاحة", "Available", "check"),
        },
      },
      {
        id: "upsell-crosssell",
        labelAr: "البيع الإضافي والمتقاطع",
        labelEn: "Upselling & cross-selling",
        values: {
          basic: cell("غير متاح", "Not available", "dash"),
          growth: cell("أساسي", "Basic", "check"),
          premium: cell("متقدم", "Advanced", "check"),
        },
      },
    ],
  },
  {
    id: "cat-design-seo",
    titleAr: "تصميم المتجر وتحسين الظهور",
    titleEn: "Store Design & SEO",
    icon: "paintbrush",
    rows: [
      {
        id: "design-studio",
        labelAr: "استوديو التصميم",
        labelEn: "Design Studio",
        values: {
          basic: cell("غير متاحة", "Not available", "dash"),
          growth: cell("متاحة", "Available", "check"),
          premium: cell("متاحة", "Available", "check"),
        },
      },
      {
        id: "store-themes",
        labelAr: "قوالب المتجر",
        labelEn: "Store themes",
        values: {
          basic: cell("القوالب المتاحة", "Standard themes", "text"),
          growth: cell("قوالب متعددة", "Multiple themes", "text"),
          premium: cell("كل القوالب المتاحة", "All available themes", "highlight"),
        },
      },
      {
        id: "store-pages",
        labelAr: "صفحات المتجر والسياسات",
        labelEn: "Store pages & policies",
        values: {
          basic: cell("متاحة", "Available", "check"),
          growth: cell("متاحة", "Available", "check"),
          premium: cell("متاحة", "Available", "check"),
        },
      },
      {
        id: "seo-settings",
        labelAr: "إعدادات SEO",
        labelEn: "SEO settings",
        values: {
          basic: cell("متقدمة", "Advanced", "check"),
          growth: cell("متقدمة", "Advanced", "check"),
          premium: cell("متقدمة", "Advanced", "check"),
        },
      },
    ],
  },
  {
    id: "cat-ai-tools",
    titleAr: "أدوات الذكاء الاصطناعي",
    titleEn: "AI Tools",
    icon: "cpu",
    rows: [
      {
        id: "ai-images",
        labelAr: "صور AI شهرياً",
        labelEn: "AI images / month",
        values: {
          basic: cell("50 صورة شهرياً", "50 images / month", "check"),
          growth: cell("100 صورة شهرياً", "100 images / month", "check"),
          premium: cell("200 صورة شهرياً", "200 images / month", "check"),
        },
      },
      {
        id: "smart-advisor",
        labelAr: "مستشار المتجر الذكي",
        labelEn: "Smart Store Advisor",
        values: {
          basic: cell("غير متاحة", "Not available", "dash"),
          growth: cell("متاحة", "Available", "check"),
          premium: cell("متاحة", "Available", "check"),
        },
      },
      {
        id: "ai-assistant",
        labelAr: "مساعد الذكاء الاصطناعي",
        labelEn: "AI Assistant",
        values: {
          basic: cell("محدود", "Limited", "amber"),
          growth: cell("أوسع", "Expanded", "amber"),
          premium: cell("أوسع وأولوية أعلى", "Expanded & top priority", "amber"),
        },
      },
      {
        id: "ai-credits",
        labelAr: "رصيد الذكاء الاصطناعي",
        labelEn: "AI monthly credits",
        values: {
          basic: cell("1 ريال شهرياً", "1 SAR / month", "text"),
          growth: cell("3 ريال شهرياً", "3 SAR / month", "text"),
          premium: cell("8 ريال شهرياً", "8 SAR / month", "text"),
        },
      },
    ],
  },
  {
    id: "cat-marketing",
    titleAr: "التسويق والرسائل",
    titleEn: "Marketing & Messaging",
    icon: "megaphone",
    rows: [
      {
        id: "social-scheduling",
        labelAr: "جدولة منشورات التواصل",
        labelEn: "Social post scheduling",
        values: {
          basic: cell("غير متاحة", "Not available", "dash"),
          growth: cell("حتى 20", "Up to 20", "text"),
          premium: cell("حتى 60", "Up to 60", "text"),
        },
      },
      {
        id: "whatsapp-messages",
        labelAr: "رسائل واتساب",
        labelEn: "WhatsApp messages",
        values: {
          basic: cell("20 تسويقية + 100 خدمية", "20 marketing + 100 service", "text"),
          growth: cell("60 تسويقية + 300 خدمية", "60 marketing + 300 service", "text"),
          premium: cell("20 تسويقية + 100 خدمية", "20 marketing + 100 service", "text"),
        },
      },
      {
        id: "affiliate-marketing",
        labelAr: "التسويق بالعمولة",
        labelEn: "Affiliate marketing",
        values: {
          basic: cell("غير متاح", "Not available", "dash"),
          growth: cell("متاح", "Available", "check"),
          premium: cell("متاح", "Available", "check"),
        },
      },
      {
        id: "tracking-integrations",
        labelAr: "تكاملات التسويق والتتبع",
        labelEn: "Marketing & tracking pixels",
        values: {
          basic: cell("غير متاحة", "Not available", "dash"),
          growth: cell("أساسية", "Basic", "check"),
          premium: cell("متقدمة", "Advanced", "check"),
        },
      },
    ],
  },
  {
    id: "cat-reports-support",
    titleAr: "التقارير والفريق والدعم",
    titleEn: "Reports, Team & Support",
    icon: "barchart",
    rows: [
      {
        id: "sales-reports",
        labelAr: "تقارير المبيعات والأداء",
        labelEn: "Sales & performance reports",
        values: {
          basic: cell("أساسية", "Basic", "check"),
          growth: cell("متقدمة", "Advanced", "check"),
          premium: cell("تفصيلية", "Detailed", "check"),
        },
      },
      {
        id: "staff-accounts",
        labelAr: "حسابات الموظفين",
        labelEn: "Staff accounts",
        values: {
          basic: cell("حساب واحد", "1 account", "text"),
          growth: cell("حتى 3", "Up to 3", "text"),
          premium: cell("حتى 10", "Up to 10", "text"),
        },
      },
      {
        id: "staff-permissions",
        labelAr: "صلاحيات الموظفين",
        labelEn: "Staff permissions",
        values: {
          basic: cell("أساسية", "Basic", "check"),
          growth: cell("متعددة", "Multi-role", "check"),
          premium: cell("متقدمة", "Advanced", "check"),
        },
      },
      {
        id: "tech-support",
        labelAr: "الدعم الفني",
        labelEn: "Technical support",
        values: {
          basic: cell("مركز المساعدة", "Help Center", "book"),
          growth: cell("دعم قياسي", "Standard support", "headset"),
          premium: cell("دعم ذو أولوية", "Priority support", "headset"),
        },
      },
    ],
  },
];
