import type { IconKey } from "@/lib/storeCustomizer";

export type StoreCategoryTheme = {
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

export type BlogArticle = {
  id: string;
  slug: string;
  titleAr: string;
  titleEn: string;
  excerptAr: string;
  excerptEn: string;
  contentAr: string[];
  contentEn: string[];
  takeawaysAr: string[];
  takeawaysEn: string[];
  categoryAr: string;
  categoryEn: string;
  readTimeAr: string;
  readTimeEn: string;
  date: string;
  image: string;
};

/**
 * 18 Built-in Store Categories & Website Themes.
 * First 10 appear directly on the homepage; all 18+ appear on /[locale]/themes.
 */
export const STORE_CATEGORY_THEMES: StoreCategoryTheme[] = [
  {
    id: "fashion-abayas",
    nameAr: "الأزياء والعبايات",
    nameEn: "Fashion & Abayas",
    descAr: "واجهات أنيقة للملابس والعبايات مع عرض مقاسات ذكي وتصوير إبداعي.",
    descEn: "Editorial storefronts for couture, modest fashion, and lookbook collections.",
    templatesCount: 14,
    icon: "shirt",
    image: "/images/souq-hero-flagship.webp",
    tag: "luxury",
  },
  {
    id: "perfumes-oud",
    nameAr: "العطور والعود والبخور",
    nameEn: "Perfumes & Oud",
    descAr: "قوالب فاخرة تبرز تفاصيل العطور والعود مع تغليف هدايا مخصص.",
    descEn: "Luxury fragrance boutiques featuring scent notes, gift wrapping, and bundles.",
    templatesCount: 12,
    icon: "sparkles",
    image: "/images/souq-gifts.webp",
    tag: "luxury",
  },
  {
    id: "specialty-coffee",
    nameAr: "القهوة المختصة والمحامص",
    nameEn: "Specialty Coffee",
    descAr: "تصاميم دافئة للمحامص ومتاجر البن مع اشتراكات شهرية وأدوات التقطير.",
    descEn: "Warm roastery storefronts with grind selectors, subscriptions, and brewing gear.",
    templatesCount: 9,
    icon: "coffee",
    image: "/images/souq-coffee.webp",
    tag: "food",
  },
  {
    id: "gifts-flowers",
    nameAr: "الهدايا والورد والتغليف",
    nameEn: "Gifts & Florals",
    descAr: "متاجر هدايا سريعة مع اختيار بطاقة الإهداء وتوصيل في نفس اليوم.",
    descEn: "Express gifting storefronts with message cards, bouquets, and same-day delivery.",
    templatesCount: 11,
    icon: "gift",
    image: "/images/souq-gifts.webp",
    tag: "luxury",
  },
  {
    id: "electronics-tech",
    nameAr: "الإلكترونيات والأجهزة الذكية",
    nameEn: "Electronics & Tech",
    descAr: "عرض احترافي للمواصفات والمقارنات مع ربط تمارا وتابي للتقسيط.",
    descEn: "High-converting tech stores with spec comparison tables and BNPL checkout.",
    templatesCount: 15,
    icon: "smartphone",
    image: "/images/souq-ai-studio.webp",
    tag: "retail",
  },
  {
    id: "jewelry-watches",
    nameAr: "المجوهرات والساعات الفاخرة",
    nameEn: "Jewelry & Watches",
    descAr: "تصميم راقٍ يعرض بريق الذهب والألماس بدقة عالية وشهادات الأصالة.",
    descEn: "Minimalist luxury galleries engineered for fine gold, diamonds, and timepieces.",
    templatesCount: 10,
    icon: "gem",
    image: "/images/souq-hero-flagship.webp",
    tag: "luxury",
  },
  {
    id: "home-furniture",
    nameAr: "الأثاث والديكور المنزلي",
    nameEn: "Home & Furniture",
    descAr: "قوالب واسعة لعرض غرف المعيشة والديكور مع أبعاد دقيقة ومجموعات متكاملة.",
    descEn: "Spacious interior storefronts showcasing room bundles, dimensions, and fabrics.",
    templatesCount: 13,
    icon: "sofa",
    image: "/images/souq-onboarding.webp",
    tag: "retail",
  },
  {
    id: "auto-parts",
    nameAr: "السيارات وقطع الغيار",
    nameEn: "Automotive & Parts",
    descAr: "تصفية ذكية حسب الماركة والموديل والسنة لمتاجر الإكسسوارات والقطع.",
    descEn: "Structured catalogs with vehicle model filtering for accessories and auto parts.",
    templatesCount: 8,
    icon: "car",
    image: "/images/souq-auto.webp",
    tag: "retail",
  },
  {
    id: "restaurants-sweets",
    nameAr: "المطاعم والحلويات والمخابز",
    nameEn: "Restaurants & Sweets",
    descAr: "قوائم طعام وحلويات تفاعلية للطلب السريع والتوصيل أو الاستلام من الفرع.",
    descEn: "Appetizing visual menus for bakeries, artisan sweets, and direct pickup/delivery.",
    templatesCount: 12,
    icon: "food",
    image: "/images/souq-coffee.webp",
    tag: "food",
  },
  {
    id: "beauty-skincare",
    nameAr: "التجميل والعناية بالبشرة",
    nameEn: "Beauty & Skincare",
    descAr: "واجهات ناعمة لمنتجات العناية والمكياج مع روتين مقترح وتقييمات العملاء.",
    descEn: "Clean editorial layouts for cosmetics, serums, shade selectors, and skincare sets.",
    templatesCount: 11,
    icon: "flower",
    image: "/images/souq-onboarding.webp",
    tag: "luxury",
  },
  // Extra 8 categories featured on /[locale]/themes
  {
    id: "digital-products",
    nameAr: "المنتجات الرقمية والدورات",
    nameEn: "Digital Products & Courses",
    descAr: "تسليم فوري للملفات والبطاقات الرقمية والدورات التدريبية بعد الدفع مباشرة.",
    descEn: "Automated instant delivery for e-books, gift cards, licenses, and online courses.",
    templatesCount: 10,
    icon: "cpu",
    image: "/images/souq-ai-studio.webp",
    tag: "services",
  },
  {
    id: "sports-fitness",
    nameAr: "الرياضة واللياقة والمكملات",
    nameEn: "Sports & Fitness",
    descAr: "واجهات ديناميكية للمعدات الرياضية والمكملات الغذائية وباقات التدريب.",
    descEn: "High-energy storefronts for activewear, gym gear, and nutrition stacks.",
    templatesCount: 9,
    icon: "zap",
    image: "/images/souq-auto.webp",
    tag: "retail",
  },
  {
    id: "dates-honey",
    nameAr: "التمور والعسل والمنتجات الطبيعية",
    nameEn: "Dates, Honey & Organic",
    descAr: "تصاميم أصيلة تعكس التراث السعودي للمزارع ومنتجات العسل والتمور الفاخرة.",
    descEn: "Heritage-inspired storefronts for premium Saudi dates, raw honey, and organic packs.",
    templatesCount: 7,
    icon: "award",
    image: "/images/souq-coffee.webp",
    tag: "food",
  },
  {
    id: "kids-toys",
    nameAr: "مستلزمات الأطفال والألعاب",
    nameEn: "Kids & Baby Stores",
    descAr: "متاجر مبهجة ومنظمة لملابس الأطفال والألعاب التعليمية مع تصنيف حسب العمر.",
    descEn: "Playful, parent-friendly shops sorted by age group for toys and baby essentials.",
    templatesCount: 8,
    icon: "bag",
    image: "/images/souq-gifts.webp",
    tag: "retail",
  },
  {
    id: "services-booking",
    nameAr: "حجز الخدمات والاستشارات",
    nameEn: "Service Booking & Clinics",
    descAr: "مواقع احترافية لحجز المواعيد والعيادات والاستشارات مع دفع مسبق وتذكير واتساب.",
    descEn: "Appointment-ready websites for clinics, salons, and studios with online prepayment.",
    templatesCount: 11,
    icon: "globe",
    image: "/images/souq-onboarding.webp",
    tag: "services",
  },
  {
    id: "b2b-wholesale",
    nameAr: "متاجر الجملة والشركات B2B",
    nameEn: "B2B Wholesale Portals",
    descAr: "بوابات طلبات الجملة بأسعار متدرجة وفواتير ضريبية مخصصة للشركات والموردين.",
    descEn: "Tiered wholesale pricing, bulk order matrices, and instant VAT quotes for B2B.",
    templatesCount: 6,
    icon: "layers",
    image: "/images/souq-ai-studio.webp",
    tag: "services",
  },
  {
    id: "eyewear-optics",
    nameAr: "النظارات والبصريات",
    nameEn: "Eyewear & Optics",
    descAr: "عرض أنيق للنظارات الشمسية والطبية مع إدخال قياسات النظر بسهولة.",
    descEn: "Sleek optical storefronts with prescription input and frame style filters.",
    templatesCount: 7,
    icon: "palette",
    image: "/images/souq-hero-flagship.webp",
    tag: "luxury",
  },
  {
    id: "real-estate-agencies",
    nameAr: "مواقع الشركات والعقارات",
    nameEn: "Corporate & Real Estate",
    descAr: "مواقع تعريفية فاخرة للمطورين العقاريين والوكالات لعرض المشاريع وجذب العملاء.",
    descEn: "Executive corporate & property showcase sites built for leads and inquiries.",
    templatesCount: 9,
    icon: "store",
    image: "/images/souq-auto.webp",
    tag: "services",
  },
];

export const BUILTIN_BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "ai-storefront-design-ksa",
    slug: "ai-storefront-design-ksa",
    titleAr: "كيف تضاعف مبيعات متجرك بتصميم واجهة فاخرة والذكاء الاصطناعي في 2026",
    titleEn: "How Luxury Storefront UX & AI Photography Double Conversion in 2026",
    excerptAr:
      "دليل عملي لرفع معدل التحويل من الزيارة الأولى عبر تصوير المنتجات بالذكاء الاصطناعي وتجربة الدفع السريع في السوق السعودي.",
    excerptEn:
      "A practical playbook for raising first-visit conversions using AI product photography, visual hierarchy, and instant Saudi checkout.",
    categoryAr: "التصميم والنمو",
    categoryEn: "Design & Growth",
    readTimeAr: "4 دقائق قراءة",
    readTimeEn: "4 min read",
    date: "2026-05-12",
    image: "/images/souq-hero-flagship.webp",
    contentAr: [
      "في السوق السعودي التنافسي اليوم، يتخذ المتسوق قرار الثقة بمتجرك خلال أول 3 ثوانٍ من فتح الصفحة على الجوال. الواجهة المزدحمة أو الصور غير المتناسقة ترفع معدل الارتداد فوراً مهما كانت جودة المنتج.",
      "الاعتماد على هوية لونية متوازنة من 4 ألوان رئيسية مع مساحات بيضاء مريحة وصور منتجات عالية الدقة يمنح علامتك التجارية حضوراً يوازي كبرى العلامات العالمية. ومع استوديو سوق بوينت بالذكاء الاصطناعي، يمكنك تحويل صور الجوال البسيطة إلى صور إعلانية فاخرة خلال ثوانٍ.",
      "الأهم من الجمال البصري هو سرعة الوصول لزر الشراء: تفعيل Apple Pay ومدى وتمارا مباشرة من صفحة المنتج يختصر خطوات الدفع إلى نقرتين فقط، مما يرفع معدل إتمام الطلب بنسبة تتجاوز 40% مقارنة بنماذج الدفع التقليدية.",
    ],
    contentEn: [
      "In today's competitive Saudi e-commerce landscape, shoppers decide whether they trust your brand within the first three seconds on mobile. Cluttered cards, harsh borders, or inconsistent product imagery immediately cost you sales.",
      "Pairing a cohesive four-color brand palette with generous whitespace and editorial full-bleed visuals instantly elevates perceived product value. With Souq Point's AI Design Studio, merchants turn raw phone photos into studio-grade campaign assets in seconds.",
      "Pair visual craft with frictionless checkout: enabling Apple Pay, Mada, and Tamara directly on product pages cuts checkout down to two taps—consistently lifting completed order rates by over 40%.",
    ],
    takeawaysAr: [
      "وحّد ألوان متجرك بـ 4 ألوان متناسقة وتخلص من الإطارات المزدحمة.",
      "استخدم صوراً كاملة واضحة للمنتجات مع تأثيرات حركة سلسة عند التمرير.",
      "وفّر الدفع السريع بـ Apple Pay ومدى والتقسيط لتقليل السلات المتروكة.",
    ],
    takeawaysEn: [
      "Anchor your storefront around 4 cohesive brand colors with clean borderless elevation.",
      "Lead with full-bleed product photography and smooth hover/scroll interactions.",
      "Surface Apple Pay, Mada, and BNPL options right next to the primary Add to Cart CTA.",
    ],
  },
  {
    id: "zero-commission-saudi-payments",
    slug: "zero-commission-saudi-payments",
    titleAr: "دليل تفعيل مدى و Apple Pay وتمارا وتابي بدون عمولات خفية على المبيعات",
    titleEn: "Complete Guide to Mada, Apple Pay, Tamara & Tabby With 0% Platform Fees",
    excerptAr:
      "تعرّف على كيفية ربط بوابات الدفع السعودية وشركات الشحن في دقائق والاحتفاظ بـ 100% من أرباح متجرك.",
    excerptEn:
      "Learn how to activate local Saudi payment rails and courier integrations in minutes while keeping 100% of your store margin.",
    categoryAr: "المدفوعات والشحن",
    categoryEn: "Payments & Logistics",
    readTimeAr: "5 دقائق قراءة",
    readTimeEn: "5 min read",
    date: "2026-05-04",
    image: "/images/souq-ai-studio.webp",
    contentAr: [
      "أحد أكبر التحديات التي تواجه نمو المتاجر الإلكترونية هو اقتطاع نسب متكررة على كل عملية بيع. عندما ينمو متجرك وتصل مبيعاتك الشهرية لعشرات أو مئات الآلاف، تصبح العمولات عبئاً يلتهم ميزانية التسويق.",
      "في سوق بوينت، تعتمد الباقات على اشتراك شفاف و0% عمولة من المنصة على مبيعاتك. يمكنك ربط مدى و Apple Pay وفيزا وماستركارد و STC Pay بالإضافة إلى خيارات التقسيط عبر تمارا وتابي مباشرة من إعدادات المتجر.",
      "ولإكمال التجربة، يرتبط المتجر آلياً مع أرامكس وسمسا و DHL وريدبوكس لإصدار بوالص الشحن وتتبع الطلبات عبر رسائل واتساب التلقائية فور تأكيد الطلب.",
    ],
    contentEn: [
      "Hidden per-order platform commissions quietly erode merchant margins right when your marketing starts scaling. Keeping 100% of your revenue lets you reinvest directly into inventory and customer acquisition.",
      "Souq Point runs on transparent flat plans with 0% platform sales commission. Activate Mada, Apple Pay, Visa, Mastercard, STC Pay, plus Tamara and Tabby installment options directly inside your store setup.",
      "Pair payments with automated Aramex, SMSA, DHL, and RedBox shipping labels—plus instant WhatsApp tracking updates sent to customers the moment an order ships.",
    ],
    takeawaysAr: [
      "اختر منصة بعمولة 0% على المبيعات لحماية هامش ربحك مع التوسع.",
      "تفعيل التقسيط (تمارا وتابي) يرفع متوسط قيمة السلة بنسبة 28% إلى 45%.",
      "الأتمتة بين الدفع وإصدار بوليصة الشحن توفر ساعات عمل يومية للفريق.",
    ],
    takeawaysEn: [
      "Protect scaling margins by choosing a 0% sales-commission commerce platform.",
      "Offering Tamara & Tabby routinely boosts average order value by 28%–45%.",
      "Auto-generating shipping labels on checkout saves hours of manual dispatch work.",
    ],
  },
  {
    id: "whatsapp-cart-recovery-playbook",
    slug: "whatsapp-cart-recovery-playbook",
    titleAr: "استراتيجية استرجاع 35% من السلات المتروكة عبر رسائل واتساب الذكية",
    titleEn: "Recovering 35% of Abandoned Carts With Automated WhatsApp Flows",
    excerptAr:
      "كيف تصمم تسلسلاً ذكياً لرسائل واتساب يعيد المتسوق لإتمام طلبه بلطف وبدون إزعاج مع كوبون تحفيزي موقّت.",
    excerptEn:
      "How to craft a friendly, high-converting WhatsApp follow-up sequence with timed incentives that brings shoppers back.",
    categoryAr: "التسويق والمبيعات",
    categoryEn: "Marketing & CRM",
    readTimeAr: "3 دقائق قراءة",
    readTimeEn: "3 min read",
    date: "2026-04-26",
    image: "/images/souq-onboarding.webp",
    contentAr: [
      "معدل فتح رسائل البريد الإلكتروني لا يتجاوز 18% غالباً، بينما تتجاوز نسبة قراءة رسائل واتساب في الخليج 92% خلال أول 10 دقائق. هذا يجعل واتساب القناة الأقوى لاستعادة السلات المتروكة وبناء علاقة طويلة مع العميل.",
      "السر في نجاح الرسالة هو التوقيت والوضوح: أرسل تذكيراً لطيفاً بعد 30 دقيقة يتضمن رابطاً مباشراً يعيد العميل لنفس السلة دون إعادة تعبئة بياناته، ثم قدّم ميزة شحن مجاني أو خصم 10% بعد 12 ساعة.",
      "بفضل تقارير سوق بوينت، يمكنك قياس العائد الحقيقي لكل حملة واتساب ومعرفة المنتجات الأكثر استرجاعاً بضغطة زر.",
    ],
    contentEn: [
      "While promotional emails average under 18% open rates, WhatsApp messages across Saudi Arabia exceed 92% read rates within ten minutes—making it the highest-ROI channel for cart recovery.",
      "Timing and simplicity win: send a helpful reminder 30 minutes after abandonment with a one-tap deep link back to the pre-filled cart, followed by a limited free-shipping perk at 12 hours.",
      "With built-in attribution inside Souq Point, you can track exact recovered revenue per WhatsApp automation flow in real time.",
    ],
    takeawaysAr: [
      "أرسل التذكير الأول خلال 30 دقيقة برابط مباشر للسلة.",
      "اربط الرسالة الثانية بعرض شحن مجاني محدد بوقت لزيادة الاستجابة.",
      "استخدم قوالب عربية وإنجليزية مطابقة للغة تصفح العميل.",
    ],
    takeawaysEn: [
      "Trigger the first gentle WhatsApp reminder within 30 minutes with a direct cart link.",
      "Reserve discount or free-shipping incentives for the second touchpoint at 12 hours.",
      "Automatically match message language (Arabic or English) to the shopper's session.",
    ],
  },
  {
    id: "launch-multi-category-store-weekend",
    slug: "launch-multi-category-store-weekend",
    titleAr: "من فكرة إلى متجر متكامل في عطلة نهاية أسبوع: خطوات الإطلاق الاحترافي",
    titleEn: "From Idea to Live Flagship Store in One Weekend: The Launch Checklist",
    excerptAr:
      "خطة عملية من 5 خطوات لاختيار قالب القطاع المناسب، تخصيص الألوان واللوجو، وبدء استقبال الطلبات فوراً.",
    excerptEn:
      "A crisp 5-step launch blueprint: picking your industry theme, customizing brand colors & logo, and accepting orders live.",
    categoryAr: "ريادة الأعمال",
    categoryEn: "Merchant Launch",
    readTimeAr: "4 دقائق قراءة",
    readTimeEn: "4 min read",
    date: "2026-04-18",
    image: "/images/souq-coffee.webp",
    contentAr: [
      "لم يعد إطلاق متجر إلكتروني احترافي يتطلب شهوراً من البرمجة أو ميزانيات ضخمة. اختيار قالب مصمم خصيصاً لقطاعك — سواء أزياء، عطور، قهوة مختصة، إلكترونيات، أو خدمات — يختصر 80% من وقت التأسيس.",
      "ابدأ برفع شعارك وتخصيص لوحة الألوان والتدرجات وتخطيط كل قسم عبر أداة تخصيص المتجر الحية. جرّب العرض على الجوال والتابلت وسطح المكتب للتأكد من سلاسة التصفح قبل النشر.",
      "بعد إضافة أول 10 إلى 15 منتجاً رئيسياً وتفعيل الدفع والشحن، شارك رابط متجرك في حسابات سناب شات وتيك توك وإنستغرام وابدأ بتحليل أولى الطلبات.",
    ],
    contentEn: [
      "Launching a flagship online store no longer takes months of custom development. Starting with an industry-tailored theme—whether fashion, oud, specialty coffee, tech, or booking services—eliminates 80% of setup time.",
      "Upload your logo, tune your 4-color palette, gradients, shadows, and section layouts inside the Live Store Customizer, and preview desktop, tablet, and mobile layouts in one click.",
      "Add your flagship 10–15 hero products, switch on payments and shipping, connect your Snapchat/TikTok/Meta pixels, and launch your first campaign the very same weekend.",
    ],
    takeawaysAr: [
      "اختر قالباً جاهزاً يناسب قطاعك وخصّص أقسامه مباشرة بدون كود.",
      "اختبر شكل المتجر على الجوال والتابلت وسطح المكتب قبل الإطلاق.",
      "ابدأ بمنتجاتك الأعلى طلباً وفعّل بيكسل الإعلانات من اليوم الأول.",
    ],
    takeawaysEn: [
      "Start with a category-matched template and customize every section visually.",
      "Verify mobile, tablet, and desktop layouts before publishing your link.",
      "Launch with your top hero SKUs and tracking pixels enabled from day one.",
    ],
  },
];
