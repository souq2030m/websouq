import type { Locale } from "@/i18n/config";

export { clientBrands, partnerBrands, clientLogos, partnerLogos } from "@/lib/brandAssets";

/** Marketing copy mapped to real Store/Master dashboard surfaces — no fake modules. */
export type FeatureCard = {
  title: string;
  body: string;
  tag?: string;
};

export function getAdvancedFeatures(locale: Locale): FeatureCard[] {
  if (locale === "ar") {
    return [
      { title: "المنتجات والتصنيفات", body: "كتالوج، مكتبة الوسائط، التصنيفات، والعلامات التجارية من لوحة واحدة.", tag: "لوحة المتجر" },
      { title: "الطلبات والفواتير", body: "متابعة كل الطلبات، الفواتير والمستندات، وسير التنفيذ.", tag: "لوحة المتجر" },
      { title: "المدفوعات", body: "مدى، آبل باي، البطاقات، إس تي سي باي، الدفع عند الاستلام، تابي، وتمارا.", tag: "مدفوعات" },
      { title: "الشحن والمدن", body: "مناطق، شركات الشحن، التتبع، المرتجعات، وتكاملات سمسا وأرامكس والبريد.", tag: "شحن" },
      { title: "أدوات التسويق والعروض", body: "قسائم، سلات متروكة، عروض رمضان والعيد، الولاء، العمولة، وتحسين الظهور.", tag: "النمو" },
      { title: "واتساب والتواصل", body: "مركز الرسائل، القوالب، الحملات، وجهات الاتصال وطلبات واتساب.", tag: "التواصل" },
      { title: "التجارة الاجتماعية", body: "روابط منتجات قابلة للمشاركة وهوية ثابتة لكل متجر على إنستغرام وتيك توك وغيرها.", tag: "اجتماعي" },
      { title: "المظاهر والتخطيط", body: "ثيمات جاهزة، إعدادات الثيم، ومنشئ صفحات المتجر.", tag: "الهوية" },
      { title: "استوديو التصميم بالذكاء الاصطناعي", body: "صور وفيديو بالذكاء الاصطناعي لمحتوى المنتجات والحملات داخل اللوحة.", tag: "إبداع" },
      { title: "التحليلات", body: "التقارير الأساسية والتحليلات ضمن الأتمتة الذكية.", tag: "البيانات" },
      { title: "الماستر سوبر أدمن", body: "إدارة الحسابات، المتاجر، الباقات، الأمان، والإشعارات.", tag: "منصة سوق" },
    ];
  }

  return [
    { title: "Products & catalog", body: "Products, media library, categories, and brands from one Store Admin.", tag: "Store Admin" },
    { title: "Orders & invoices", body: "All orders, invoices & documents, and fulfillment workflow.", tag: "Store Admin" },
    { title: "Payments hub", body: "Mada, Apple Pay, cards, STC Pay, COD, Tabby, and Tamara.", tag: "Payments" },
    { title: "Shipping & cities", body: "Zones, couriers, tracking, returns — SMSA, Aramex, SPL integrations.", tag: "Shipping" },
    { title: "Marketing & offers", body: "Coupons, abandoned carts, Ramadan/Eid campaigns, loyalty, affiliate, and SEO.", tag: "Growth" },
    { title: "WhatsApp comms", body: "Message center, templates, campaigns, contacts, and WhatsApp ordering.", tag: "Comms" },
    { title: "Social commerce", body: "Shareable product links and branded storefront URLs for Instagram, TikTok, and more.", tag: "Social" },
    { title: "Themes & layout", body: "Installed themes, theme settings, and storefront page builder.", tag: "Brand" },
    { title: "AI Design Studio", body: "AI image and video tools for product and campaign media inside Store Admin.", tag: "Creative" },
    { title: "Analytics", body: "Basic reports and analytics under Smart Automation.", tag: "Data" },
    { title: "Master SuperAdmin", body: "Accounts, stores, plans, security, notifications, and platform settings.", tag: "Souq Platform" },
  ];
}

export function getStoreOwnerBenefits(locale: Locale): FeatureCard[] {
  if (locale === "ar") {
    return [
      { title: "لوحة معزولة لكل متجر", body: "مساحة عمل آمنة بمعرف متجر مستقل — بياناتك لا تختلط مع تاجر آخر." },
      { title: "بيع ثنائي اللغة", body: "واجهة متجر عربية أولاً أو إنجليزية كاملة دون خلط لغات في النظام." },
      { title: "مدفوعات محلية", body: "فعّل وسائل الدفع المحلية من مركز المدفوعات دون إعدادات مبعثرة." },
      { title: "شحن وتتبع", body: "مناطق الشحن، شركات النقل، والتتبع من نفس لوحة التاجر." },
      { title: "تسويق وأدوات نمو", body: "كوبونات، عروض، سلة متروكة، ولاء — كلها من أدوات التسويق." },
      { title: "ثيم وهوية بصرية", body: "مظهر احترافي عبر المظاهر واستوديو التصميم دون مطور خارجي." },
    ];
  }

  return [
    { title: "Isolated store workspace", body: "Secure tenant by store_id — your data never mixes with another merchant." },
    { title: "Bilingual selling", body: "Arabic-first or full English storefront with zero mixed system language." },
    { title: "Local payments hub", body: "Turn on payment methods from one Payments hub." },
    { title: "Shipping & tracking", body: "Zones, couriers, and tracking in the same merchant dashboard." },
    { title: "Marketing & growth", body: "Coupons, offers, abandoned carts, and loyalty from Marketing Tools." },
    { title: "Brand & themes", body: "Professional look via Themes & layout and Design Studio — no extra agency." },
  ];
}

export function getCustomerBenefits(locale: Locale): FeatureCard[] {
  if (locale === "ar") {
    return [
      { title: "تجربة شراء سلسة", body: "رئيسية، كتالوج، تفاصيل المنتج، سلة، وإتمام شراء مصمم لمتجرك." },
      { title: "دفع محلي مألوف", body: "مدى والبطاقات وطرق الدفع التي يتوقعها العميل." },
      { title: "تتبع الطلب", body: "صفحات تتبع وسياسات واضحة تزيد الثقة." },
      { title: "عروض وقسائم", body: "خصومات، كاش باك، وبرامج ولاء يفعّلها التاجر لك." },
      { title: "واتساب ودعم", body: "تواصل مباشر عبر قنوات التاجر عند تفعيل واتساب." },
      { title: "عربي أو إنجليزي", body: "واجهة المتجر تتبع لغة الزائر بشكل كامل." },
    ];
  }

  return [
    { title: "Smooth shop journey", body: "Home, catalog, product details, cart, and checkout built for your store." },
    { title: "Familiar local pay", body: "Mada, cards, and payment options shoppers expect." },
    { title: "Order tracking", body: "Track-order pages and clear policies that build trust." },
    { title: "Deals & coupons", body: "Discounts, cashback, and loyalty programs merchants run for you." },
    { title: "WhatsApp touchpoint", body: "Direct merchant communication when WhatsApp tools are enabled." },
    { title: "Arabic or English", body: "Storefront follows the visitor language end-to-end." },
  ];
}
