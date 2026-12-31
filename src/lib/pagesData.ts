import { BUILTIN_BLOG_ARTICLES } from "./catalogData";

export type ManagedPageId =
  | "paymentTerms"
  | "shippingTerms"
  | "privacyPolicy"
  | "returnRefund"
  | "faqPage"
  | "installGuide"
  | "blogPage";

export type PageLayoutVariant = "layout1" | "layout2" | "layout3";

export type PageContentItem = {
  id: string;
  tagAr: string;
  tagEn: string;
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
  highlightAr?: string;
  highlightEn?: string;
};

export type ManagedPageConfig = {
  id: ManagedPageId;
  routeSlug: string;
  layout: PageLayoutVariant;
  heroImage: string;
  eyebrowAr: string;
  eyebrowEn: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  updatedDate: string;
  ctaTitleAr: string;
  ctaTitleEn: string;
  ctaBodyAr: string;
  ctaBodyEn: string;
  bgColor?: string;
  textColor?: string;
  items: PageContentItem[];
};

export type EditableBlogPost = {
  id: string;
  slug: string;
  titleAr: string;
  titleEn: string;
  excerptAr: string;
  excerptEn: string;
  contentAr: string;
  contentEn: string;
  takeawaysAr: string[];
  takeawaysEn: string[];
  categoryAr: string;
  categoryEn: string;
  tagsAr: string[];
  tagsEn: string[];
  authorAr: string;
  authorEn: string;
  readTimeAr: string;
  readTimeEn: string;
  date: string;
  image: string;
  featured?: boolean;
};

export const MANAGED_PAGE_META: Array<{
  id: ManagedPageId;
  routeSlug: string;
  labelAr: string;
  labelEn: string;
  group: "legal" | "resources";
}> = [
  {
    id: "blogPage",
    routeSlug: "blog",
    labelAr: "المدونة والمقالات",
    labelEn: "Blog & Articles",
    group: "resources",
  },
  {
    id: "installGuide",
    routeSlug: "install-guide",
    labelAr: "دليل التثبيت والتشغيل",
    labelEn: "Install Guide",
    group: "resources",
  },
  {
    id: "faqPage",
    routeSlug: "faq",
    labelAr: "الأسئلة الشائعة",
    labelEn: "FAQ",
    group: "resources",
  },
  {
    id: "paymentTerms",
    routeSlug: "payment-terms",
    labelAr: "شروط وأحكام الدفع",
    labelEn: "Payment Terms",
    group: "legal",
  },
  {
    id: "shippingTerms",
    routeSlug: "shipping-terms",
    labelAr: "شروط وأحكام الشحن",
    labelEn: "Shipping Terms",
    group: "legal",
  },
  {
    id: "privacyPolicy",
    routeSlug: "privacy-policy",
    labelAr: "سياسة خصوصية العملاء",
    labelEn: "Customer Privacy Policy",
    group: "legal",
  },
  {
    id: "returnRefund",
    routeSlug: "return-refund-policy",
    labelAr: "سياسة الإرجاع واسترداد المدفوعات",
    labelEn: "Return & Refund Policy",
    group: "legal",
  },
];

export const DEFAULT_BLOG_POSTS: EditableBlogPost[] = [
  ...BUILTIN_BLOG_ARTICLES.map((a, idx) => ({
    id: a.id,
    slug: a.slug,
    titleAr: a.titleAr,
    titleEn: a.titleEn,
    excerptAr: a.excerptAr,
    excerptEn: a.excerptEn,
    contentAr: a.contentAr.join("\n\n"),
    contentEn: a.contentEn.join("\n\n"),
    takeawaysAr: a.takeawaysAr,
    takeawaysEn: a.takeawaysEn,
    categoryAr: a.categoryAr,
    categoryEn: a.categoryEn,
    tagsAr: [a.categoryAr, "التجارة الإلكترونية", "سوق بوينت"],
    tagsEn: [a.categoryEn, "Saudi Commerce", "Souq Point"],
    authorAr: "فريق تحرير سوق بوينت",
    authorEn: "Souq Point Editorial Team",
    readTimeAr: a.readTimeAr,
    readTimeEn: a.readTimeEn,
    date: a.date,
    image: a.image,
    featured: idx === 0,
  })),
  {
    id: "blog-saudi-payment-stack",
    slug: "saudi-payment-stack-mada-apple-pay-tamara",
    titleAr: "كيف ترفع معدل إتمام الطلب 42% عبر ربط مدى وأبل باي وتمارا؟",
    titleEn: "How Mada, Apple Pay & Tamara Lift Checkout Conversion by 42%",
    excerptAr:
      "دليل عملي لترتيب خيارات الدفع في صفحة إتمام الطلب وتقليل السلات المتروكة داخل السوق السعودي والخليجي.",
    excerptEn:
      "A practical guide to ordering checkout payment methods and recovering abandoned carts across Saudi and GCC storefronts.",
    contentAr:
      "يغادر أكثر من 58% من المتسوقين صفحة الدفع عند عدم توفر وسيلة الدفع المفضلة لديهم أو عند طول خطوات إدخال البيانات.\n\nعند تفعيل أبل باي ومدى في مقدمة خيارات الدفع بمتجرك على سوق بوينت، يكتمل الدفع خلال أقل من 12 ثانية عبر البصمة أو Face ID دون كتابة أرقام البطاقة.\n\nأما للطلبات التي تتجاوز 250 ريالاً، فإن عرض خيار التقسيط عبر تمارا وتابي بدون فوائد يرفع متوسط قيمة السلة بنسبة تتراوح بين 28% إلى 45%، مع استلام التاجر لقيمة الطلب كاملة فور الشحن.",
    contentEn:
      "Over 58% of online shoppers abandon checkout when their preferred local payment method is missing or form entry takes too many steps.\n\nPlacing Apple Pay and Mada at the top of your Souq Point checkout allows mobile shoppers to complete purchases in under 12 seconds using Face ID or Touch ID without typing card numbers.\n\nFor baskets above 250 SAR, displaying zero-interest installments with Tamara and Tabby lifts average order value by 28% to 45% while settling funds directly to the merchant.",
    takeawaysAr: [
      "ضع أبل باي ومدى كخيار الدفع الأول لعملاء الجوال.",
      "فعّل تمارا وتابي لزيادة متوسط قيمة السلة تلقائياً.",
      "احذف الحقول غير الضرورية من نموذج إتمام الطلب.",
    ],
    takeawaysEn: [
      "Place Apple Pay and Mada first for mobile shoppers.",
      "Enable Tamara and Tabby to increase average order value.",
      "Remove unnecessary fields from the checkout screen.",
    ],
    categoryAr: "المدفوعات والتحويل",
    categoryEn: "Payments & CRO",
    tagsAr: ["مدى", "أبل باي", "تمارا", "رفع التحويل"],
    tagsEn: ["Mada", "Apple Pay", "Tamara", "Conversion"],
    authorAr: "أحمد العتيبي",
    authorEn: "Ahmed Al-Otaibi",
    readTimeAr: "4 دقائق قراءة",
    readTimeEn: "4 min read",
    date: "2026-03-14",
    image: "/images/souq-hero-flagship.webp",
  },
  {
    id: "blog-shipping-automation-ksa",
    slug: "automated-shipping-aramex-smsa-ksa-guide",
    titleAr: "أتمتة بوالص الشحن مع أرامكس وسمسا وتقليل مرتجعات الدفع عند الاستلام",
    titleEn: "Automating Aramex & SMSA Waybills and Cutting COD Returns",
    excerptAr:
      "كيف تصدر بوليصة الشحن بضغطة زر وترسل رسالة تأكيد تلقائية عبر واتساب لتقليل الطلبات المرتجعة.",
    excerptEn:
      "Generate shipping labels in one click and trigger automated WhatsApp confirmation messages to lower failed deliveries.",
    contentAr:
      "إدخال عناوين العملاء يدوياً في بوابات شركات الشحن يستهلك ساعات يومياً ويزيد احتمالية أخطاء التوصيل.\n\nعبر الربط المباشر في لوحة تحكم سوق بوينت، يمكنك إصدار بوالص سمسا وأرامكس وسبل دفعة واحدة مع إرسال رابط التتبع الفوري للعميل عبر واتساب والرسائل النصية.\n\nكما يساعد تفعيل رسالة تأكيد الطلب قبل الشحن لطلبات الدفع عند الاستلام في خفض نسبة المرتجعات بنسبة تصل إلى 35% شهرياً.",
    contentEn:
      "Copying customer addresses manually into courier portals wastes hours every day and causes avoidable delivery failures.\n\nWith direct courier integration inside Souq Point, merchants issue SMSA, Aramex, and SPL waybills in bulk and send real-time tracking links automatically via WhatsApp and SMS.\n\nEnabling automated pre-dispatch confirmation for Cash on Delivery orders lowers return-to-origin rates by up to 35% each month.",
    takeawaysAr: [
      "أصدر بوالص الشحن مباشرة من لوحة الطلبات بضغطة واحدة.",
      "أرسل رابط التتبع عبر واتساب لتقليل استفسارات الدعم.",
      "استخدم تأكيد الطلب التلقائي لطلبات الدفع عند الاستلام.",
    ],
    takeawaysEn: [
      "Issue shipping waybills in one click from the orders panel.",
      "Send WhatsApp tracking links to reduce support tickets.",
      "Use automated confirmation for Cash on Delivery orders.",
    ],
    categoryAr: "الشحن واللوجستيات",
    categoryEn: "Shipping & Logistics",
    tagsAr: ["أرامكس", "سمسا", "بوالص الشحن", "واتساب"],
    tagsEn: ["Aramex", "SMSA", "Waybills", "WhatsApp"],
    authorAr: "سارة القحطاني",
    authorEn: "Sarah Al-Qahtani",
    readTimeAr: "5 دقائق قراءة",
    readTimeEn: "5 min read",
    date: "2026-02-26",
    image: "/images/souq-onboarding.webp",
  },
];

export const DEFAULT_MANAGED_PAGES: Record<ManagedPageId, ManagedPageConfig> = {
  blogPage: {
    id: "blogPage",
    routeSlug: "blog",
    layout: "layout1",
    heroImage: "/images/banners/banner-blog-editorial.webp",
    eyebrowAr: "مدونة سوق بوينت · Blogger Edition",
    eyebrowEn: "Souq Point Blog · Editorial Hub",
    titleAr: "المدونة وأدلة نمو المتاجر الإلكترونية",
    titleEn: "Commerce Insights, Guides & Merchant Stories",
    subtitleAr:
      "مقالات عملية، شروحات التسويق والمدفوعات والشحن، وأحدث استراتيجيات بناء المتاجر الإلكترونية بنمط تدوين منظم وسريع التصفح.",
    subtitleEn:
      "Actionable merchant playbooks, payment and logistics tutorials, and e-commerce growth stories organized with labels, archive, and instant search.",
    updatedDate: "2026-12-07",
    ctaTitleAr: "جاهز لتطبيق هذه الاستراتيجيات في متجرك؟",
    ctaTitleEn: "Ready to Apply These Playbooks to Your Store?",
    ctaBodyAr: "أطلق متجرك الإلكتروني الآن خلال دقائق بعمولة 0% على المبيعات وباقات تبدأ من 100 ريال شهرياً.",
    ctaBodyEn: "Launch your online store in minutes with 0% sales commission and plans starting from 100 SAR/month.",
    items: [],
  },

  paymentTerms: {
    id: "paymentTerms",
    routeSlug: "payment-terms",
    layout: "layout1",
    heroImage: "/images/banners/banner-payment-terms.webp",
    eyebrowAr: "السياسات المالية · سوق بوينت",
    eyebrowEn: "Financial Policies · Souq Point",
    titleAr: "شروط وأحكام الدفع والفوترة",
    titleEn: "Payment Terms & Conditions",
    subtitleAr:
      "إطار واضح وشفاف ينظّم طرق الدفع المعتمدة، تسوية المستحقات، الفواتير الضريبية، وحماية المعاملات المالية للمتاجر والعملاء.",
    subtitleEn:
      "A clear, transparent framework governing accepted payment methods, settlements, VAT invoicing, and transaction security for merchants and shoppers.",
    updatedDate: "2026-12-07",
    ctaTitleAr: "هل لديك استفسار حول الفوترة أو بوابات الدفع؟",
    ctaTitleEn: "Questions About Billing or Payment Gateways?",
    ctaBodyAr: "فريق الدعم المالي متواجد لمساعدتك في تفعيل مدى وأبل باي وتمارا وتابي لمتجرك.",
    ctaBodyEn: "Our billing specialists are ready to help activate Mada, Apple Pay, Tamara, and Tabby on your store.",
    items: [
      {
        id: "pay-1",
        tagAr: "وسائل الدفع",
        tagEn: "Payment Methods",
        titleAr: "وسائل الدفع الإلكتروني المعتمدة",
        titleEn: "Accepted Electronic Payment Methods",
        bodyAr:
          "تُقبل عمليات الدفع عبر بطاقات مدى، فيزا، ماستركارد، أبل باي (Apple Pay)، STC Pay، وخيارات الشراء الآن والدفع لاحقاً عبر تمارا وتابي، إضافةً إلى التحويل البنكي والدفع عند الاستلام وفق إعدادات كل متجر.",
        bodyEn:
          "Payments are accepted via Mada, Visa, Mastercard, Apple Pay, STC Pay, and Buy Now Pay Later providers Tamara and Tabby, in addition to Bank Transfer and Cash on Delivery where enabled by the store.",
        highlightAr: "عمولة منصة سوق بوينت على المبيعات: 0% بالكامل.",
        highlightEn: "Souq Point platform sales commission: 0% across all plans.",
      },
      {
        id: "pay-2",
        tagAr: "العملة والضريبة",
        tagEn: "Currency & VAT",
        titleAr: "عملة التسعير وضريبة القيمة المضافة",
        titleEn: "Pricing Currency & 15% VAT Compliance",
        bodyAr:
          "تُعرض كافة أسعار الاشتراكات والمنتجات بالريال السعودي (SAR) ما لم يُحدد خلاف ذلك. تخضع المعاملات داخل المملكة العربية السعودية لضريبة القيمة المضافة بنسبة 15% وتصدر فاتورة إلكترونية متوافقة مع متطلبات هيئة الزكاة والضريبة والجمارك (ZATCA).",
        bodyEn:
          "All subscription fees and store prices are displayed in Saudi Riyals (SAR) unless otherwise selected. Transactions within Saudi Arabia comply with 15% VAT regulations and issue ZATCA-compliant e-invoices.",
      },
      {
        id: "pay-3",
        tagAr: "الاشتراكات والتجديد",
        tagEn: "Subscriptions & Renewal",
        titleAr: "دورة الاشتراك والتجديد والترقية",
        titleEn: "Subscription Cycles, Renewal & Upgrades",
        bodyAr:
          "تبدأ باقات التجار (أساسي 100 ريال، النمو 300 ريال، مميز 600 ريال شهرياً) فور تفعيل الاشتراك. يمكن الترقية إلى باقة أعلى في أي وقت مع احتساب فرق المدة تلقائياً، كما يمكن إلغاء التجديد التلقائي قبل موعد الاستحقاق دون رسوم مخفية.",
        bodyEn:
          "Merchant plans (Basic 100 SAR, Growth 300 SAR, Premium 600 SAR/month) activate immediately upon confirmation. You may upgrade at any time with prorated billing or cancel auto-renewal prior to the next billing date with zero hidden fees.",
      },
      {
        id: "pay-4",
        tagAr: "التسوية والتحويل",
        tagEn: "Settlements",
        titleAr: "مواعيد تسوية المبالغ وتحويلها للتاجر",
        titleEn: "Merchant Payout & Settlement Schedule",
        bodyAr:
          "تتم تسوية متحصلات الدفع الإلكتروني وتحويلها مباشرة إلى الحساب البنكي المعتمد للتاجر وفق جدول مزود بوابة الدفع (عادةً خلال 1 إلى 3 أيام عمل لبطاقات مدى و3 إلى 5 أيام عمل للبطاقات الائتمانية).",
        bodyEn:
          "Electronic payment proceeds are settled directly to the merchant's verified bank account according to the gateway schedule (typically 1–3 business days for Mada and 3–5 business days for credit cards).",
      },
      {
        id: "pay-5",
        tagAr: "الأمان ومكافحة الاحتيال",
        tagEn: "Security & Fraud",
        titleAr: "التشفير وحماية عمليات الدفع",
        titleEn: "PCI-DSS Encryption & Fraud Prevention",
        bodyAr:
          "تُعالج جميع بيانات البطاقات البنكية عبر بوابات دفع مرخصة من البنك المركزي السعودي (SAMA) ومعتمدة وفق معيار PCI-DSS وبروتوكول التحقق الثنائي 3D Secure. لا تقوم المنصة بتخزين أرقام البطاقات أو رمز CVV على خوادمها نهائياً.",
        bodyEn:
          "All card details are processed exclusively through SAMA-licensed, PCI-DSS certified payment gateways protected by 3D Secure verification. Card numbers and CVV codes are never stored on platform servers.",
      },
      {
        id: "pay-6",
        tagAr: "العمليات المرفوضة",
        tagEn: "Failed & Disputed Payments",
        titleAr: "المدفوعات المعلقة أو المرفوضة والاعتراضات",
        titleEn: "Failed Transactions, Chargebacks & Disputes",
        bodyAr:
          "في حال خصم مبلغ دون تأكيد الطلب بسبب انقطاع الاتصال، يتم تحرير المبلغ المعلق تلقائياً من البنك المصدر خلال 3 إلى 10 أيام عمل. وفي حال وجود اعتراض بنكي (Chargeback)، يتم تزويد الجهة المصرفية بسجل الطلب وبوليصة التسليم خلال 48 ساعة.",
        bodyEn:
          "If a transaction fails after authorization due to network interruption, the issuing bank automatically releases the pending hold within 3–10 business days. Chargeback disputes are resolved by submitting order logs and signed delivery proofs within 48 hours.",
      },
    ],
  },

  shippingTerms: {
    id: "shippingTerms",
    routeSlug: "shipping-terms",
    layout: "layout1",
    heroImage: "/images/banners/banner-shipping-terms.webp",
    eyebrowAr: "الشحن والتوصيل · سوق بوينت",
    eyebrowEn: "Shipping & Delivery · Souq Point",
    titleAr: "شروط وأحكام الشحن والتوصيل",
    titleEn: "Shipping Terms & Conditions",
    subtitleAr:
      "تفاصيل تجهيز الطلبات، شركات الشحن المعتمدة، مدد التوصيل داخل المملكة والخليج، وسياسة تتبع الشحنات والطلبات المرتجعة.",
    subtitleEn:
      "Complete details on order handling times, partnered couriers, domestic Saudi and GCC transit times, shipment tracking, and delivery policies.",
    updatedDate: "2026-12-07",
    ctaTitleAr: "اربط متجرك بأفضل شركات الشحن في دقائق",
    ctaTitleEn: "Connect Top Saudi & GCC Couriers in Minutes",
    ctaBodyAr: "دعم مباشر لإصدار بوالص أرامكس وسمسا وسبل وDHL من لوحة واحدة.",
    ctaBodyEn: "Direct label generation for Aramex, SMSA, SPL, and DHL from one unified dashboard.",
    items: [
      {
        id: "ship-1",
        tagAr: "تجهيز الطلب",
        tagEn: "Order Processing",
        titleAr: "وقت التجهيز وتسليم الشحنة لشركة النقل",
        titleEn: "Order Processing & Carrier Handover",
        bodyAr:
          "يتم تجهيز وتغليف الطلبات المؤكدة خلال 24 ساعة عمل (من السبت إلى الخميس) باستثناء الإجازات الرسمية. الطلبات الواردة قبل الساعة 2:00 ظهراً بتوقيت الرياض تُسلم غالباً لشركة الشحن في نفس اليوم.",
        bodyEn:
          "Confirmed orders are picked, packed, and handed over within 24 business hours (Saturday to Thursday), excluding public holidays. Orders placed before 2:00 PM Riyadh time typically dispatch the same day.",
        highlightAr: "إشعار فوري للعميل عبر واتساب ورسائل SMS عند صدور بوليصة الشحن.",
        highlightEn: "Instant WhatsApp and SMS notifications sent the moment a waybill is issued.",
      },
      {
        id: "ship-2",
        tagAr: "شركات الشحن",
        tagEn: "Courier Partners",
        titleAr: "شركات الشحن والتوصيل المعتمدة",
        titleEn: "Approved Courier & Delivery Partners",
        bodyAr:
          "نوفر الربط المباشر مع كبرى شركات الشحن داخل المملكة ودول الخليج، وتشمل: أرامكس (Aramex)، سمسا إكسبرس (SMSA)، سبل البريد السعودي (SPL)، DHL للشحن الدولي، ومندوبي التوصيل السريع داخل المدن الرئيسية.",
        bodyEn:
          "Direct integration is available with leading carriers including Aramex, SMSA Express, Saudi Post (SPL), DHL Express for international parcels, and same-day urban delivery fleets in major cities.",
      },
      {
        id: "ship-3",
        tagAr: "مدد التوصيل",
        tagEn: "Delivery Timelines",
        titleAr: "المدة المتوقعة للتوصيل محلياً ودولياً",
        titleEn: "Estimated Domestic & International Transit Times",
        bodyAr:
          "داخل نفس المدينة (التوصيل السريع): خلال 4 إلى 24 ساعة. بين مدن المملكة العربية السعودية: من 2 إلى 4 أيام عمل. دول مجلس التعاون الخليجي: من 4 إلى 7 أيام عمل خاضعة لإجراءات التخليص الجمركي.",
        bodyEn:
          "Same-city express delivery: 4–24 hours. Domestic inter-city across Saudi Arabia: 2–4 business days. GCC countries: 4–7 business days depending on customs clearance.",
      },
      {
        id: "ship-4",
        tagAr: "الرسوم والشحن المجاني",
        tagEn: "Shipping Fees",
        titleAr: "تكلفة الشحن وعروض التوصيل المجاني",
        titleEn: "Shipping Rates & Free Delivery Thresholds",
        bodyAr:
          "تُحتسب تكلفة الشحن تلقائياً في صفحة السلة بناءً على المدينة والوزن الفعلي أو الحجمي للطلب. يمكن للتاجر تفعيل الشحن المجاني للطلبات التي تتجاوز قيمة محددة، وتُطبق رسوم إضافية واضحة لخدمة الدفع عند الاستلام إن وُجدت.",
        bodyEn:
          "Shipping fees calculate automatically at checkout based on destination city and parcel weight. Free shipping thresholds may apply automatically, and any Cash on Delivery fee is displayed transparently before confirmation.",
      },
      {
        id: "ship-5",
        tagAr: "التتبع والعنوان",
        tagEn: "Tracking & Address",
        titleAr: "دقة العنوان الوطني وتتبع الشحنة",
        titleEn: "National Address Accuracy & Live Tracking",
        bodyAr:
          "يتحمل العميل مسؤولية إدخال رقم الجوال الصحيح والعنوان الوطني بدقة لضمان التسليم دون تأخير. في حال تعذر الوصول للعميل بعد 3 محاولات توصيل وعادت الشحنة للمستودع، يتحمل العميل رسوم إعادة الشحن في حال رغبته بإعادة الإرسال.",
        bodyEn:
          "Customers are responsible for providing an accurate mobile number and National Address. If delivery fails after 3 courier attempts and the parcel returns to the warehouse, reshipping fees apply for a second dispatch.",
      },
      {
        id: "ship-6",
        tagAr: "الشحنات التالفة",
        tagEn: "Damaged Parcels",
        titleAr: "التعامل مع الشحنات التالفة أو الناقصة",
        titleEn: "Damaged or Missing Items in Transit",
        bodyAr:
          "إذا وصلت الشحنة بتلف واضح في التغليف أو نقص في المنتجات، يرجى تصوير الطرد وبوليصة الشحن والتواصل معنا خلال 48 ساعة من وقت الاستلام ليتم فتح مطالبة فورية وتعويض العميل أو إعادة إرسال المنتج دون أي تكلفة إضافية.",
        bodyEn:
          "If a shipment arrives visibly damaged or missing items, please photograph the packaging and waybill and notify support within 48 hours of receipt for immediate replacement or full compensation at zero extra cost.",
      },
    ],
  },

  privacyPolicy: {
    id: "privacyPolicy",
    routeSlug: "privacy-policy",
    layout: "layout1",
    heroImage: "/images/banners/banner-privacy-policy.webp",
    eyebrowAr: "حماية البيانات · متوافق مع PDPL",
    eyebrowEn: "Data Protection · PDPL Compliant",
    titleAr: "سياسة خصوصية العملاء وحماية البيانات",
    titleEn: "Customer Privacy Policy & Data Protection",
    subtitleAr:
      "نلتزم بحماية بيانات عملائنا الشخصية وفق نظام حماية البيانات الشخصية السعودي (PDPL) وأعلى معايير الأمان والشفافية.",
    subtitleEn:
      "We safeguard every customer's personal data in accordance with the Saudi Personal Data Protection Law (PDPL) and strict security practices.",
    updatedDate: "2026-12-07",
    ctaTitleAr: "هل ترغب بتعديل أو حذف بياناتك الشخصية؟",
    ctaTitleEn: "Need to Access, Update, or Delete Your Data?",
    ctaBodyAr: "يمكنك تقديم طلب خصوصية مباشر عبر فريق الدعم وسنستجيب خلال 5 أيام عمل.",
    ctaBodyEn: "Submit a privacy request directly to our support team and we will respond within 5 business days.",
    items: [
      {
        id: "priv-1",
        tagAr: "البيانات المجمّعة",
        tagEn: "Information Collected",
        titleAr: "ما البيانات التي نجمعها عند استخدامك للمتجر؟",
        titleEn: "What Personal Data We Collect",
        bodyAr:
          "نجمع فقط البيانات اللازمة لإتمام طلباتك وتقديم خدمة موثوقة: الاسم الكامل، رقم الجوال، البريد الإلكتروني، عنوان التوصيل والمدينة، سجل الطلبات، وتفضيلات اللغة. لا نجمع أي بيانات حساسة غير ضرورية.",
        bodyEn:
          "We collect only the information required to fulfill orders and provide support: full name, mobile number, email address, delivery address, order history, and language preference. We never collect unnecessary sensitive data.",
        highlightAr: "نلتزم بمبدأ تقليل البيانات وعدم بيعها لأي طرف ثالث مطلقاً.",
        highlightEn: "We follow strict data minimization and never sell customer data to third parties.",
      },
      {
        id: "priv-2",
        tagAr: "استخدام البيانات",
        tagEn: "Purpose of Use",
        titleAr: "كيف نستخدم بياناتك الشخصية؟",
        titleEn: "How We Use Your Personal Information",
        bodyAr:
          "تُستخدم بياناتك حصرياً لمعالجة الطلبات، إصدار الفواتير الضريبية، مشاركة عنوان التوصيل مع شركة الشحن المختارة، إرسال تحديثات حالة الطلب، وتحسين تجربة التسوق وتقديم الدعم الفني السريع.",
        bodyEn:
          "Your data is used strictly to process purchases, issue tax invoices, pass delivery addresses to your selected courier, send order status updates, and deliver responsive customer care.",
      },
      {
        id: "priv-3",
        tagAr: "أمان الدفع",
        tagEn: "Payment Security",
        titleAr: "حماية معلومات البطاقات والمدفوعات",
        titleEn: "Payment Card & Financial Data Isolation",
        bodyAr:
          "جميع عمليات الدفع مشفّرة بالكامل عبر بروتوكول TLS/SSL وتتم معالجتها داخل بوابات دفع مرخصة. نحتفظ فقط برمز مرجعي آمن (Token) لتأكيد العملية وإصدار المبالغ المستردة عند الحاجة، دون الوصول أبداً لرقم البطاقة الكامل.",
        bodyEn:
          "All checkout traffic is encrypted end-to-end via TLS/SSL and handled by licensed payment gateways. Only a secure transaction reference token is retained for receipts and refunds—full card numbers are never accessible.",
      },
      {
        id: "priv-4",
        tagAr: "ملفات الارتباط",
        tagEn: "Cookies",
        titleAr: "ملفات تعريف الارتباط (Cookies) والتفضيلات",
        titleEn: "Cookies & Session Preferences",
        bodyAr:
          "نستخدم ملفات تعريف الارتباط الأساسية لحفظ محتويات سلة التسوق، وتفضيل اللغة (عربي/إنجليزي)، وتأمين جلسة الدخول. يمكنك تعطيل ملفات الارتباط التسويقية في أي وقت من إعدادات المتصفح دون التأثير على تصفح المنتجات.",
        bodyEn:
          "Essential cookies preserve your shopping cart, language choice (Arabic/English), and secure session state. Optional analytics or marketing cookies can be disabled anytime in your browser settings.",
      },
      {
        id: "priv-5",
        tagAr: "حقوق العميل",
        tagEn: "Customer Rights",
        titleAr: "حقوقك في الوصول والتصحيح والحذف",
        titleEn: "Your Rights to Access, Correct & Delete Data",
        bodyAr:
          "يحق لكل عميل طلب نسخة من بياناته المسجلة، أو تصحيح أي معلومة غير دقيقة، أو طلب حذف حسابه وبياناته التسويقية نهائياً (مع استثناء السجلات المحاسبية والضريبية المطلوبة نظامياً لمدة الاحتفاظ النظامي).",
        bodyEn:
          "Every customer has the right to request a copy of stored personal data, correct inaccuracies, opt out of promotional messages, or request permanent account deletion (excluding tax invoices required by law).",
      },
      {
        id: "priv-6",
        tagAr: "مشاركة محدودة",
        tagEn: "Trusted Partners",
        titleAr: "مشاركة البيانات مع مزودي الشحن والدفع",
        titleEn: "Limited Sharing With Fulfilment & Payment Partners",
        bodyAr:
          "لا نشارك بياناتك إلا بالقدر الضروري لتنفيذ طلبك مع شركاء معتمدين (شركة الشحن لتوصيل الطلب، وبوابة الدفع لإتمام السداد، ومزود رسائل التتبع)، ويلتزم جميع الشركاء باتفاقيات سرية وحماية بيانات صارمة.",
        bodyEn:
          "We share only the minimum required fields with verified fulfillment partners (shipping courier for delivery, payment processor for authorization, and SMS/WhatsApp providers for order updates) under strict confidentiality agreements.",
      },
    ],
  },

  returnRefund: {
    id: "returnRefund",
    routeSlug: "return-refund-policy",
    layout: "layout1",
    heroImage: "/images/banners/banner-return-refund.webp",
    eyebrowAr: "ضمان التسوق · الإرجاع والاسترداد",
    eyebrowEn: "Buyer Protection · Returns & Refunds",
    titleAr: "سياسة إرجاع المنتجات واسترداد المدفوعات",
    titleEn: "Products Return & Payment Refund Policy",
    subtitleAr:
      "إجراءات ميسّرة وعادلة للإرجاع والاستبدال واسترداد المبالغ بما يتوافق مع نظام التجارة الإلكترونية السعودي وحماية المستهلك.",
    subtitleEn:
      "Clear, fair procedures for product returns, exchanges, and payment refunds aligned with Saudi E-Commerce Law and consumer rights.",
    updatedDate: "2026-12-07",
    ctaTitleAr: "هل ترغب بتقديم طلب إرجاع أو استبدال؟",
    ctaTitleEn: "Need to Submit a Return or Refund Request?",
    ctaBodyAr: "تواصل مع فريق خدمة العملاء برقم الطلب وسنتولى إصدار بوليصة الإرجاع فوراً.",
    ctaBodyEn: "Contact our customer care team with your order number and we will issue your return label promptly.",
    items: [
      {
        id: "ret-1",
        tagAr: "مدة الإرجاع",
        tagEn: "Return Window",
        titleAr: "مهلة الإرجاع والاستبدال (14 يوماً)",
        titleEn: "14-Day Return & Exchange Eligibility",
        bodyAr:
          "يحق للعميل طلب إرجاع أو استبدال المنتجات خلال 7 إلى 14 يوماً من تاريخ الاستلام الفعلي، بشرط أن يكون المنتج بحالته الأصلية غير مستخدم، مع كامل ملحقاته وعبوته الأصلية وفاتورة الشراء.",
        bodyEn:
          "Customers may request a return or exchange within 7 to 14 days from actual delivery date, provided the item is unused, in original condition with all accessories, intact packaging, and proof of purchase.",
        highlightAr: "إرجاع مجاني 100% في حال وجود عيب مصنعي أو خطأ في الطلب.",
        highlightEn: "100% free return shipping if the item is defective or incorrect.",
      },
      {
        id: "ret-2",
        tagAr: "الاستثناءات",
        tagEn: "Non-Returnable Items",
        titleAr: "المنتجات المستثناة من الإرجاع",
        titleEn: "Items Exempt From Return",
        bodyAr:
          "حفاظاً على السلامة والصحة العامة، لا يُقبل إرجاع المنتجات التالية إلا في حال وجود عيب مصنعي: المنتجات المصنوعة خصيصاً حسب طلب العميل، منتجات العناية الشخصية والعطور المفتوحة، المنتجات الغذائية سريعة التلف، والمنتجات الرقمية أو البطاقات المشحونة بعد تسليم الكود.",
        bodyEn:
          "For hygiene and safety reasons, custom-made products, opened cosmetics/fragrances, perishable food items, and redeemed digital codes cannot be returned unless damaged or defective on arrival.",
      },
      {
        id: "ret-3",
        tagAr: "خطوات الإرجاع",
        tagEn: "Return Steps",
        titleAr: "خطوات تقديم طلب الإرجاع والفحص",
        titleEn: "Step-by-Step Return & Quality Inspection",
        bodyAr:
          "1) تواصل مع الدعم برقم الطلب وسبب الإرجاع. 2) تصلك بوليصة إرجاع إلكترونية خلال 24 ساعة. 3) سلّم الشحنة لأقرب فرع لشركة الشحن. 4) فور وصول الشحنة للمستودع يتم فحصها خلال يومي عمل وتأكيد الموافقة على الاسترداد.",
        bodyEn:
          "1) Contact support with your order number and return reason. 2) Receive a digital return waybill within 24 hours. 3) Drop off the parcel at the carrier branch. 4) Once received at our warehouse, inspection completes within 2 business days.",
      },
      {
        id: "ret-4",
        tagAr: "استرداد المدفوعات",
        tagEn: "Refund Timelines",
        titleAr: "آلية ومدة استرداد المبالغ المالية",
        titleEn: "Payment Refund Methods & Timelines",
        bodyAr:
          "تُعاد المبالغ بنفس وسيلة الدفع الأصلية: بطاقات مدى وأبل باي خلال 3 إلى 7 أيام عمل بنكية؛ البطاقات الائتمانية (فيزا/ماستركارد) خلال 7 إلى 14 يوم عمل؛ طلبات تمارا وتابي يتم تحديث جدول الأقساط وإلغاء الدفعات تلقائياً؛ وطلبات الدفع عند الاستلام تُحوّل لحساب العميل البنكي (IBAN) خلال 3 أيام عمل.",
        bodyEn:
          "Refunds return to the original payment method: Mada & Apple Pay in 3–7 business days; Visa/Mastercard in 7–14 business days; Tamara/Tabby installments adjust automatically; Cash on Delivery refunds transfer to the customer's IBAN within 3 business days.",
      },
      {
        id: "ret-5",
        tagAr: "رسوم الشحن",
        tagEn: "Return Shipping Fees",
        titleAr: "تكاليف الشحن عند الإرجاع أو الإلغاء",
        titleEn: "Who Covers Return Shipping Costs?",
        bodyAr:
          "إذا كان سبب الإرجاع عيباً مصنعياً أو تلفاً أثناء الشحن أو منتجاً مختلفاً عما طُلب، يتحمل المتجر كامل تكاليف الشحن والإرجاع. أما في حال الإرجاع بناءً على رغبة العميل دون عيب، تُخصم تكلفة بوليصة الشحن والإرجاع فقط من المبلغ المسترد.",
        bodyEn:
          "If the return is due to a defect, transit damage, or wrong item sent, the store covers 100% of shipping costs. For change-of-mind returns, only the actual courier return fee is deducted from the refund.",
      },
      {
        id: "ret-6",
        tagAr: "إلغاء الطلب",
        tagEn: "Order Cancellation",
        titleAr: "إلغاء الطلب قبل الشحن",
        titleEn: "Cancelling an Order Before Dispatch",
        bodyAr:
          "يمكن للعميل إلغاء الطلب مجاناً بالكامل قبل تسليمه لشركة الشحن مع استرداد فوري لكامل المبلغ المدفوع. وبعد صدور البوليصة وشحن الطلب، تُعامل عملية الإلغاء وفق إجراءات الإرجاع المعتادة.",
        bodyEn:
          "Orders may be cancelled free of charge at any time prior to courier dispatch for a full refund. Once the parcel has shipped, standard return procedures apply.",
      },
    ],
  },

  faqPage: {
    id: "faqPage",
    routeSlug: "faq",
    layout: "layout1",
    heroImage: "/images/banners/banner-faq-help.webp",
    eyebrowAr: "مركز المساعدة · الأسئلة الشائعة",
    eyebrowEn: "Help Center · Frequently Asked Questions",
    titleAr: "كل ما تحتاج معرفته عن سوق بوينت",
    titleEn: "Frequently Asked Questions",
    subtitleAr:
      "إجابات واضحة ومباشرة حول إنشاء المتجر، الباقات والأسعار، بوابات الدفع، الشحن، التخصيص المرئي، وأدوات الذكاء الاصطناعي.",
    subtitleEn:
      "Direct answers covering store setup, subscription plans, payment gateways, courier automation, visual customization, and AI Studio.",
    updatedDate: "2026-12-07",
    ctaTitleAr: "لم تجد إجابة لسؤالك؟",
    ctaTitleEn: "Still Have a Question?",
    ctaBodyAr: "تحدث معنا مباشرة عبر واتساب أو صفحة التواصل وسيرد فريقنا خلال دقائق.",
    ctaBodyEn: "Message our team on WhatsApp or via the contact page for a fast personal reply.",
    items: [
      {
        id: "faq-1",
        tagAr: "البداية والتأسيس",
        tagEn: "Getting Started",
        titleAr: "كم يستغرق إنشاء وتشغيل متجري على سوق بوينت؟",
        titleEn: "How fast can I launch my online store on Souq Point?",
        bodyAr:
          "يمكنك إنشاء متجرك بالكامل خلال 5 دقائق فقط. اختر قطاع متجرك وثيمك المفضل، أضف شعارك وأول منتجاتك، واربط وسيلة الدفع ليكون متجرك جاهزاً لاستقبال الطلبات فوراً.",
        bodyEn:
          "You can launch a complete store in under 5 minutes. Choose your industry theme, upload your logo and initial products, connect payments, and start accepting orders immediately.",
      },
      {
        id: "faq-2",
        tagAr: "الباقات والأسعار",
        tagEn: "Plans & Pricing",
        titleAr: "ما الفرق بين باقات 100 و300 و600 ريال شهرياً؟",
        titleEn: "What is the difference between the 100, 300, and 600 SAR plans?",
        bodyAr:
          "باقة أساسي (100 ريال) مثالية للمتاجر الجديدة وتشمل 20 منتجاً و50 صورة AI شهرياً. باقة النمو (300 ريال) تشمل حتى 500 منتج و100 صورة AI و3 مستودعات وتقارير متقدمة. باقة مميز (600 ريال) تمنحك منتجات وطلبات غير محدودة و200 صورة AI شهرياً ودعماً بأولوية قصوى.",
        bodyEn:
          "Basic (100 SAR) fits new merchants with 20 products and 50 AI images/mo. Growth (300 SAR) scales to 500 products, 100 AI images/mo, 3 warehouses, and abandoned cart recovery. Premium (600 SAR) unlocks unlimited products & orders, 200 AI images/mo, and priority support.",
        highlightAr: "عمولة المبيعات 0% في جميع الباقات مع تفعيل فوري خلال دقائق.",
        highlightEn: "0% sales commission on every plan with instant activation in minutes.",
      },
      {
        id: "faq-3",
        tagAr: "المدفوعات",
        tagEn: "Payments",
        titleAr: "هل يدعم المتجر مدى وأبل باي وتمارا وتابي؟",
        titleEn: "Does Souq Point support Mada, Apple Pay, Tamara, and Tabby?",
        bodyAr:
          "نعم، جميع بوابات الدفع السعودية والخليجية مدمجة وجاهزة للتفعيل المباشر: مدى، أبل باي، فيزا، ماستركارد، STC Pay، تمارا، تابي، إضافة إلى التحويل البنكي والدفع عند الاستلام.",
        bodyEn:
          "Yes. All leading Saudi and GCC gateways are built-in: Mada, Apple Pay, Visa, Mastercard, STC Pay, Tamara, Tabby, Bank Transfer, and Cash on Delivery.",
      },
      {
        id: "faq-4",
        tagAr: "الشحن والطلبات",
        tagEn: "Shipping",
        titleAr: "كيف أربط شركات الشحن مثل أرامكس وسمسا؟",
        titleEn: "How do I connect shipping carriers like Aramex and SMSA?",
        bodyAr:
          "من لوحة تحكم متجرك قسم الشحن، فعّل شركة النقل التي تفضلها (أرامكس، سمسا، سبل، DHL) وأصدر بوالص الشحن تلقائياً بضغطة زر مع إرسال رابط التتبع للعميل عبر واتساب.",
        bodyEn:
          "Inside your dashboard Shipping settings, enable your preferred carrier (Aramex, SMSA, SPL, DHL) to print waybills in one click and automatically send WhatsApp tracking links.",
      },
      {
        id: "faq-5",
        tagAr: "التصميم والتخصيص",
        tagEn: "Design & Customization",
        titleAr: "هل أستطيع تعديل الألوان والخطوط والصفحات بدون برمجة؟",
        titleEn: "Can I customize colors, fonts, layouts, and pages without code?",
        bodyAr:
          "بكل تأكيد. يمنحك محرر التصميم المباشر تحكماً كاملاً في الألوان، الخلفيات، التدرجات، الشعار، تخطيط الأقسام، نصوص الصفحات، والمدونة مع معاينة فورية للجوال والتابلت وسطح المكتب.",
        bodyEn:
          "Absolutely. The live visual customizer gives you full control over colors, backgrounds, gradients, logo, section layouts, policy pages, and blog articles with instant mobile, tablet, and desktop preview.",
      },
      {
        id: "faq-6",
        tagAr: "الذكاء الاصطناعي",
        tagEn: "AI Studio",
        titleAr: "كيف تعمل ميزة صور الذكاء الاصطناعي (AI Studio)؟",
        titleEn: "How does the AI Product Photography Studio work?",
        bodyAr:
          "ارفع صورة منتجك العادية بالجوال ليقوم الاستوديو الذكي بتحويلها إلى صور احترافية عالية الدقة بإضاءة وخلفيات فاخرة جاهزة للنشر في المتجر وحملات التواصل الاجتماعي.",
        bodyEn:
          "Upload a regular smartphone photo of your product and AI Studio transforms it into studio-grade photography with curated backgrounds ready for your storefront and ad campaigns.",
      },
      {
        id: "faq-7",
        tagAr: "النطاق والهوية",
        tagEn: "Custom Domain",
        titleAr: "هل يمكنني ربط دومين خاص بمتجري (مثل mystore.sa)؟",
        titleEn: "Can I connect my own custom domain (like mystore.sa)?",
        bodyAr:
          "نعم، يمكنك ربط نطاقك الخاص (.com أو .sa أو .store) بسهولة مع شهادة أمان SSL مجانية وتجديد تلقائي لحماية متجرك وزوارك.",
        bodyEn:
          "Yes, connect any custom domain (.com, .sa, .store) in minutes with a free auto-renewing SSL certificate included.",
      },
      {
        id: "faq-8",
        tagAr: "اللغات والعملات",
        tagEn: "Bilingual & SEO",
        titleAr: "هل المتجر يدعم العربية والإنجليزية وتهيئة محركات البحث SEO؟",
        titleEn: "Does the storefront support Arabic RTL, English LTR, and SEO?",
        bodyAr:
          "نعم، المتجر ثنائي اللغة بالكامل (عربي RTL وإنجليزي LTR) مع روابط صديقة لمحركات البحث، سرعة تحميل فائقة، وإعدادات SEO متقدمة لظهور منتجاتك في نتائج بحث جوجل.",
        bodyEn:
          "Yes, every store is natively bilingual (Arabic RTL & English LTR) with clean URLs, ultra-fast performance, and built-in SEO settings to rank in Google Search.",
      },
    ],
  },

  installGuide: {
    id: "installGuide",
    routeSlug: "install-guide",
    layout: "layout1",
    heroImage: "/images/souq-onboarding.webp",
    eyebrowAr: "مدونة ودليل التثبيت · 13 خطوة واضحة",
    eyebrowEn: "Installation Walkthrough Blog · 13 Clear Steps",
    titleAr: "دليل تثبيت وتشغيل متجرك خطوة بخطوة (13 خطوة)",
    titleEn: "Complete 13-Step Store Installation Guide",
    subtitleAr:
      "دليل تحريري مفصّل بأسلوب المدونة يشرح بالترتيب كل خطوة لإنشاء متجرك على سوق بوينت من البريد الإلكتروني وتأكيد الرمز وحتى اختيار الباقة وطرق الدفع وإطلاق المتجر.",
    subtitleEn:
      "A clear, blog-style step-by-step walkthrough explaining every stage of setting up your Souq Point store — from email verification and Gulf country defaults to categories, plans, real payments, and launch.",
    updatedDate: "2026-12-08",
    ctaTitleAr: "هل لديك سؤال حول أي خطوة من خطوات التثبيت؟",
    ctaTitleEn: "Have a Question About Any Installation Step?",
    ctaBodyAr:
      "فريق سوق بوينت متواجد لمساعدتك عبر الدردشة الحية أو واتساب قبل وأثناء إعداد متجرك.",
    ctaBodyEn:
      "Our Saudi & GCC onboarding team is ready on Live Chat and WhatsApp to guide you through every step.",
    items: [
      {
        id: "inst-1",
        tagAr: "الخطوة 01 · البداية",
        tagEn: "Step 01 · Getting Started",
        titleAr: "أنشئ متجرك — ابدأ ببريدك الإلكتروني",
        titleEn: "Create your store — Start with your email",
        bodyAr:
          "أدخل بريدك الإلكتروني الرسمي ليكون اسم دخولك وتستقبل عليه رمز التحقق. يتم التحقق تلقائياً من صحة الصيغة، وعدم تكرار البريد، ومنع نطاقات البريد المؤقتة.",
        bodyEn:
          "Start with your official email address. It becomes your login and receives your one-time verification code, with automatic format, uniqueness, and disposable-domain checks.",
        highlightAr: "دليل جانبي: لماذا البريد أولاً؟ هو اسم دخولك وتصلك عليه رمز التحقق.",
        highlightEn: "Side guide: Why email first? It becomes your login and receives your one-time code.",
      },
      {
        id: "inst-2",
        tagAr: "الخطوة 02 · بيانات المالك",
        tagEn: "Step 02 · Owner Details",
        titleAr: "بياناتك — أخبرنا من يملك المتجر",
        titleEn: "Your details — Tell us who owns the store",
        bodyAr:
          "أدخل رقم الجوال بالصيغة الدولية (فريد)، اسم مالك المتجر، وكلمة مرور قوية لا تقل عن 8 أحرف مع زر إظهار/إخفاء كلمة المرور (بدون حقل رقم تسلسلي).",
        bodyEn:
          "Enter your unique international phone number, merchant owner name, and a strong 8+ character password with a show/hide eye button (no serial number field).",
        highlightAr: "دليل جانبي: حافظ على أمان بياناتك واستخدم كلمة مرور قوية من 8 أحرف فأكثر.",
        highlightEn: "Side guide: Keep these safe. Use a strong password: 8+ characters.",
      },
      {
        id: "inst-3",
        tagAr: "الخطوة 03 · التفعيل الحقيقي",
        tagEn: "Step 03 · Email OTP",
        titleAr: "فعّل بريدك — رمز تحقق حقيقي من 4 أرقام",
        titleEn: "Verify your email — Real 4-digit OTP code",
        bodyAr:
          "تصلك رسالة رسمية بهوية سوق بوينت تحمل رمزاً حقيقياً من 4 أرقام (صالح 10 دقائق وبحد أقصى 5 محاولات). أدخله في 4 خانات ذكية تدعم الانتقال التلقائي واللصق المباشر وإعادة الإرسال بعد مهلة انتظار.",
        bodyEn:
          "Enter the real 4-digit OTP sent in a branded Souq Point email (10-minute expiry, 5 attempts max). The 4 boxes support auto-focus, paste, and a resend cooldown.",
        highlightAr: "دليل جانبي: تفقد بريدك الوارد ومجلد الرسائل غير المرغوبة (Spam).",
        highlightEn: "Side guide: Check your inbox. The email carries Souq Point branding. Check spam too.",
      },
      {
        id: "inst-4",
        tagAr: "الخطوة 04 · الترحيب",
        tagEn: "Step 04 · Welcome",
        titleAr: "مرحباً بك في سوق بوينت — هيا نبدأ!",
        titleEn: "Welcome to Souq Point — Let's go!",
        bodyAr:
          "تظهر شاشة الترحيب لتأكيد جاهزية حسابك والانتقال مباشرة عبر زر «هيا نبدأ» إلى الأسئلة السريعة لتخصيص متجرك.",
        bodyEn:
          'Your account is ready! Tap "Let\'s go" on the celebration welcome screen to answer a few quick questions that tailor your storefront.',
        highlightAr: "دليل جانبي: أنت الآن داخل المنصة — بضعة أسئلة سريعة ستجهز متجرك.",
        highlightEn: "Side guide: You're in. A few quick questions will set up your store.",
      },
      {
        id: "inst-5",
        tagAr: "الخطوة 05 · الموقع (الخليج فقط)",
        tagEn: "Step 05 · Gulf Location",
        titleAr: "أين موقعك؟ — دول الخليج العربي فقط",
        titleEn: "Where are you located? — Gulf countries only",
        bodyAr:
          "اختر دولتك من دول الخليج الست فقط: السعودية، الإمارات، الكويت، قطر، البحرين، أو عُمان. يتم ضبط العملة والضريبة وشركات الشحن تلقائياً بناءً على الدولة.",
        bodyEn:
          "Single-select from the six Gulf countries only: Saudi Arabia, UAE, Kuwait, Qatar, Bahrain, or Oman. Currency, tax, and shipping defaults adapt automatically.",
        highlightAr: "دليل جانبي: الدولة تضبط العملة والضريبة وخيارات الشحن تلقائياً.",
        highlightEn: "Side guide: Country sets defaults. Currency, tax and shipping depend on it.",
      },
      {
        id: "inst-6",
        tagAr: "الخطوة 06 · الهوية القانونية",
        tagEn: "Step 06 · Legal Identity",
        titleAr: "الهوية القانونية — كيف تم تسجيل نشاطك؟",
        titleEn: "Legal identity — How is your business registered?",
        bodyAr:
          "اختر صفتك القانونية: فرد (Individual person)، شركة (Company)، أو أخرى (Other) لتهيئة مستندات توثيق بوابات الدفع المناسبة.",
        bodyEn:
          "Pick Individual person, Company, or Other to match the verification documents needed when activating payment gateways.",
        highlightAr: "دليل جانبي: اختر الأقرب لنشاطك لأن ذلك يحدد مستندات تفعيل الدفع.",
        highlightEn: "Side guide: Pick the closest. This affects payment onboarding documents.",
      },
      {
        id: "inst-7",
        tagAr: "الخطوة 07 · نوع المنتجات",
        tagEn: "Step 07 · Product Type",
        titleAr: "ماذا تخطط أن تبيع؟",
        titleEn: "What do you plan to sell?",
        bodyAr:
          "اختر نوعاً واحداً: منتجات مادية، دروب شيبينغ، منتجات رقمية، حجز خدمات، طباعة عند الطلب، أو لست متأكداً. المتاجر الرقمية وحجز الخدمات تتخطى إعداد الشحن تلقائياً.",
        bodyEn:
          "Choose Physical products, Dropshipping, Digital products, Services booking, Print on demand, or Not sure. Digital and booking stores automatically skip shipping setup.",
        highlightAr: "دليل جانبي: متاجر المنتجات الرقمية وحجز الخدمات تتجاوز إعداد الشحن.",
        highlightEn: "Side guide: Product type. Digital and booking stores skip shipping setup.",
      },
      {
        id: "inst-8",
        tagAr: "الخطوة 08 · الأقسام الرئيسية",
        tagEn: "Step 08 · Categories",
        titleAr: "اقتربنا: ماذا ستبيع؟ (18 قطاعاً)",
        titleEn: "Almost there: what will you sell? (18 Categories)",
        bodyAr:
          "اختر قسماً واحداً أو أكثر من 18 قسماً رئيسياً (الإلكترونيات، مستلزمات المنزل، الأزياء، المجوهرات، التجميل والعناية، الهدايا، المطاعم والمقاهي، العيادات الطبية وغيرها) مع علامة صح على كل قسم مختار.",
        bodyEn:
          "Multi-select at least 1 of 18 store categories (Electronics, Home Supplies, Fashion, Jewelry, Cosmetics & Care, Accessories & Gifts, Restaurants & Cafes, Medical Clinic, and more).",
        highlightAr: "دليل جانبي: اختر الأقسام الرئيسية أولاً لتظهر أقسامها الفرعية في الخطوة التالية.",
        highlightEn: "Side guide: Categories first. Next you'll pick sub-categories.",
      },
      {
        id: "inst-9",
        tagAr: "الخطوة 09 · الأقسام الفرعية",
        tagEn: "Step 09 · Sub-categories",
        titleAr: "الأقسام الفرعية (اختياري ومخصّص)",
        titleEn: "Sub-categories (Optional & Dynamic)",
        bodyAr:
          "تظهر فقط الأقسام الفرعية التابعة للأقسام المختارة في الخطوة 8، مرتّبة تحت اسم كل قسم لتشكيل قوائم وفلاتر متجرك بدقة.",
        bodyEn:
          "Shows only the sub-categories belonging to the categories chosen in Step 8, grouped neatly under each category to shape your store layout and filters.",
        highlightAr: "دليل جانبي: كن دقيقاً — الأقسام الفرعية تشكل تصميم وفلاتر متجرك.",
        highlightEn: "Side guide: Be specific. They shape your store layout and filters.",
      },
      {
        id: "inst-10",
        tagAr: "الخطوة 10 · التجهيز الفعلي",
        tagEn: "Step 10 · Store Provisioning",
        titleAr: "جارٍ تثبيت متجرك (~10 ثوانٍ)",
        titleEn: "Installing your store (~10 seconds)",
        bodyAr:
          "يعرض النظام شريط تقدم وعدّاد 10 ثوانٍ يعكس عملية التجهيز الحقيقية: إنشاء المتجر المعزول، نسخ الثيم الافتراضي الخاص بك، وضبط الإعدادات حتى رسالة «تم! متجرك جاهز.»",
        bodyEn:
          'Tracks the real ~10-second provisioning job — creating your isolated store, copying your dedicated default theme instance, and seeding settings until "Done. Your store is ready."',
        highlightAr: "دليل جانبي: لحظات فقط — تستغرق عملية التجهيز حوالي 10 ثوانٍ.",
        highlightEn: "Side guide: Sit tight. This takes about 10 seconds.",
      },
      {
        id: "inst-11",
        tagAr: "الخطوة 11 · قائمة الأسعار",
        tagEn: "Step 11 · Price List",
        titleAr: "اختيار الباقة وسداد الاشتراك الحقيقي",
        titleEn: "Choose Your Plan & Complete Real Payment",
        bodyAr:
          "قارن بين الباقات الثلاث: أساسي (100 ريال/شهر)، النمو (300 ريال/شهر)، ومميز (600 ريال/شهر — الأكثر شمولاً)، ثم أتمم السداد الحقيقي عبر التحويل البنكي مع رفع إثبات الدفع (JPG/PNG/PDF حتى 5MB) أو بوابة الدفع المعتمدة.",
        bodyEn:
          "Compare Basic (100 SAR/mo), Growth (300 SAR/mo), and Premium (600 SAR/mo — Most comprehensive), then submit real bank transfer proof (JPG/PNG/PDF up to 5 MB) or pay via a verified gateway.",
        highlightAr: "دليل جانبي: اختر الباقة المناسبة لمرحلتك ويمكنك الترقية لاحقاً في أي وقت.",
        highlightEn: "Side guide: Choose your plan and upgrade whenever you grow.",
      },
      {
        id: "inst-12",
        tagAr: "الخطوة 12 · طرق دفع العملاء",
        tagEn: "Step 12 · Customer Payments",
        titleAr: "طرق الدفع لعملاء متجرك",
        titleEn: "Customer payment options",
        bodyAr:
          "اختر طريقة واحدة على الأقل لكيفية دفع المتسوقين داخل متجرك: بطاقات، الدفع عند الاستلام، تحويل بنكي، أو محفظة إلكترونية (منفصلة عن اشتراك التاجر).",
        bodyEn:
          "Multi-select at least 1 way for your shoppers to pay: Cards, Cash on delivery, Bank transfer, or Wallet (separate from your merchant subscription).",
        highlightAr: "دليل جانبي: استقبل مدفوعاتك بسهولة وأضف المزيد لاحقاً من الإعدادات.",
        highlightEn: "Side guide: Get paid. Add more methods later in Settings.",
      },
      {
        id: "inst-13",
        tagAr: "الخطوة 13 · كل شيء جاهز",
        tagEn: "Step 13 · All Set",
        titleAr: "مبروك! متجرك جاهز — أضف أول منتج",
        titleEn: "Congratulations! All set — Add your first product",
        bodyAr:
          "يعرض لك النظام الخط الزمني لمتابعة حالة متجرك (تم التسجيل ← تفعيل البريد ← اختيار الباقة ← إرسال الدفع ← قيد المراجعة ← تم الاعتماد ← المتجر جاهز) مع رابط مباشر للوحة التحكم.",
        bodyEn:
          "View your live merchant tracking timeline from registration to approval and store launch, plus a direct link to open Settings and publish your first product.",
        highlightAr: "دليل جانبي: افتح الإعدادات، تأكد من توثيق البريد، ثم أضف منتجاتك.",
        highlightEn: "Side guide: Next step. Open Settings, confirm email verification, then add products.",
      },
    ],
  },
};

export function cloneManagedPages(): Record<ManagedPageId, ManagedPageConfig> {
  return JSON.parse(JSON.stringify(DEFAULT_MANAGED_PAGES)) as Record<
    ManagedPageId,
    ManagedPageConfig
  >;
}

export function cloneDefaultBlogPosts(): EditableBlogPost[] {
  return JSON.parse(JSON.stringify(DEFAULT_BLOG_POSTS)) as EditableBlogPost[];
}

export type ContactPageConfig = {
  layout: PageLayoutVariant;
  heroImage: string;
  bgColor?: string;
  textColor?: string;
  eyebrowAr: string;
  eyebrowEn: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  // WhatsApp channel
  whatsappEnabled: boolean;
  whatsappNumber: string;
  whatsappLabelAr: string;
  whatsappLabelEn: string;
  whatsappDescAr: string;
  whatsappDescEn: string;
  whatsappPrefillAr: string;
  whatsappPrefillEn: string;
  // Phone Call channel
  phoneEnabled: boolean;
  phoneNumber: string;
  phoneLabelAr: string;
  phoneLabelEn: string;
  phoneDescAr: string;
  phoneDescEn: string;
  // Email channel
  emailEnabled: boolean;
  emailAddress: string;
  emailLabelAr: string;
  emailLabelEn: string;
  emailDescAr: string;
  emailDescEn: string;
  // Office / Hours / SLA
  officeLabelAr: string;
  officeLabelEn: string;
  officeAddressAr: string;
  officeAddressEn: string;
  hoursAr: string;
  hoursEn: string;
  responseSlaAr: string;
  responseSlaEn: string;
  // Live AI + SuperAdmin Chat settings
  chatEnabled: boolean;
  chatBotNameAr: string;
  chatBotNameEn: string;
  chatWelcomeAr: string;
  chatWelcomeEn: string;
  superAdminEscalationHintAr: string;
  superAdminEscalationHintEn: string;
};

export const DEFAULT_CONTACT_CONFIG: ContactPageConfig = {
  layout: "layout1",
  heroImage: "/images/souq-onboarding.webp",
  eyebrowAr: "التواصل والدعم المباشر · سوق بوينت",
  eyebrowEn: "Direct Support & Contact · Souq Point",
  titleAr: "تواصل معنا عبر واتساب، الاتصال، البريد أو الدردشة الحية",
  titleEn: "Connect via WhatsApp, Phone Call, Email & Live Support Chat",
  subtitleAr:
    "فريق سوق بوينت معك خطوة بخطوة لإطلاق متجرك وتفعيل الدفع والشحن. تواصل عبر قناتك المفضلة أو ابدأ محادثة ذكية فورية مع إمكانية التصعيد المباشر للإدارة العليا برقم تذكرة فوري.",
  subtitleEn:
    "Our Saudi & GCC commerce team is here to launch your store, payments, and shipping. Reach us on your preferred channel or start an AI chat with instant SuperAdmin token escalation.",
  whatsappEnabled: true,
  whatsappNumber: "+966500000000",
  whatsappLabelAr: "محادثة واتساب الفورية",
  whatsappLabelEn: "Instant WhatsApp Desk",
  whatsappDescAr: "رد مباشر وسريع عبر واتساب الأعمال للاستشارات وطلبات التفعيل.",
  whatsappDescEn: "Fast direct replies on WhatsApp Business for store setup and merchant inquiries.",
  whatsappPrefillAr: "مرحباً فريق سوق بوينت، أرغب بالاستفسار عن إنشاء متجر إلكتروني.",
  whatsappPrefillEn: "Hello Souq Point team, I would like to inquire about launching my store.",
  phoneEnabled: true,
  phoneNumber: "+966500000000",
  phoneLabelAr: "الاتصال الهاتفي المباشر",
  phoneLabelEn: "Direct Phone Call",
  phoneDescAr: "تحدث مباشرة مع مستشار إطلاق المتاجر خلال ساعات العمل الرسمية.",
  phoneDescEn: "Speak directly with a store launch advisor during official business hours.",
  emailEnabled: true,
  emailAddress: "support@souqpoint.sa",
  emailLabelAr: "البريد الإلكتروني للدعم",
  emailLabelEn: "Official Support Email",
  emailDescAr: "للطلبات الرسمية، الفوترة، والشراكات مع رد مضمون وموثّق.",
  emailDescEn: "For formal requests, billing, and partnerships with tracked responses.",
  officeLabelAr: "المقر الرئيسي وساعات العمل",
  officeLabelEn: "Headquarters & Working Hours",
  officeAddressAr: "الرياض، طريق الملك فهد — المملكة العربية السعودية",
  officeAddressEn: "Riyadh, King Fahd Road — Kingdom of Saudi Arabia",
  hoursAr: "السبت – الخميس · 9:00 صباحاً – 9:00 مساءً (توقيت الرياض)",
  hoursEn: "Sat – Thu · 9:00 AM – 9:00 PM (Riyadh Time)",
  responseSlaAr: "متوسط سرعة الرد: أقل من 10 دقائق",
  responseSlaEn: "Average response time: under 10 minutes",
  chatEnabled: true,
  chatBotNameAr: "مساعد سوق بوينت الذكي",
  chatBotNameEn: "Souq Point AI Concierge",
  chatWelcomeAr:
    "أهلاً بك في الدعم المباشر لسوق بوينت! اسألني عن الباقات (100 / 300 / 600 ريال)، الدفع، الشحن، أو اختر سؤالاً جاهزاً — وإذا احتجت الإدارة العليا (SuperAdmin) سأولّد لك رقم تذكرة (Token) وأوصلك مباشرة.",
  chatWelcomeEn:
    "Welcome to Souq Point Live Support! Ask about plans (100 / 300 / 600 SAR), payments, shipping, or tap a quick FAQ — and if you need SuperAdmin help, I will generate a live Support Token and connect you immediately.",
  superAdminEscalationHintAr:
    "لم تجد حلاً فورياً مع المساعد الذكي؟ اضغط للتواصل المباشر مع SuperAdmin وتوليد رقم تذكرة (Token) فوري.",
  superAdminEscalationHintEn:
    "Need direct human assistance? Escalate to SuperAdmin now to generate a live Support Token.",
};

export function cloneContactConfig(): ContactPageConfig {
  return { ...DEFAULT_CONTACT_CONFIG };
}

export type EditableInnerPageId = "about" | "services" | "pricing" | "projects" | "themes";

export type AboutPillarItem = {
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
};

export type ServiceCardItem = {
  id: string;
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
};

export type InnerPageConfig = {
  id: EditableInnerPageId;
  routeSlug: string;
  eyebrowAr: string;
  eyebrowEn: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  heroImage: string;
  bgColor: string;
  textColor: string;
  // About-page editable content
  storyImage?: string;
  missionTitleAr?: string;
  missionTitleEn?: string;
  missionBodyAr?: string;
  missionBodyEn?: string;
  valuesTitleAr?: string;
  valuesTitleEn?: string;
  valuesAr?: string[];
  valuesEn?: string[];
  modelTitleAr?: string;
  modelTitleEn?: string;
  pillars?: AboutPillarItem[];
  // Services-page editable cards
  serviceCards?: ServiceCardItem[];
};

export type EditableThemeCardOverride = {
  nameAr?: string;
  nameEn?: string;
  descAr?: string;
  descEn?: string;
  templatesCount?: number;
  image?: string;
};

export type InstallStepOverride = {
  titleAr?: string;
  titleEn?: string;
  subAr?: string;
  subEn?: string;
  summaryAr?: string;
  summaryEn?: string;
  sideGuideTitleAr?: string;
  sideGuideTitleEn?: string;
  sideGuideTextAr?: string;
  sideGuideTextEn?: string;
};

export const INNER_PAGE_META: Array<{
  id: EditableInnerPageId;
  routeSlug: string;
  labelAr: string;
  labelEn: string;
}> = [
  { id: "about", routeSlug: "about", labelAr: "من نحن", labelEn: "About Us" },
  { id: "services", routeSlug: "services", labelAr: "الخدمات والمميزات", labelEn: "Services & Features" },
  { id: "pricing", routeSlug: "pricing", labelAr: "الأسعار والباقات", labelEn: "Pricing & Plans" },
  { id: "themes", routeSlug: "themes", labelAr: "ثيمات المتاجر", labelEn: "Store Themes" },
  { id: "projects", routeSlug: "projects", labelAr: "معرض المشاريع", labelEn: "Projects Showcase" },
];

export const DEFAULT_INNER_PAGES: Record<EditableInnerPageId, InnerPageConfig> = {
  about: {
    id: "about",
    routeSlug: "about",
    eyebrowAr: "سوق بوينت",
    eyebrowEn: "Souq Point",
    titleAr: "عن سوق بوينت",
    titleEn: "About Souq Point",
    subtitleAr: "منصة تجارة إلكترونية متعددة المتاجر مصممة للسوق السعودي والخليجي",
    subtitleEn: "Multi-store e-commerce built for Saudi Arabia & the Gulf",
    heroImage: "/images/souq-hero-flagship.webp",
    bgColor: "#FFFFFF",
    textColor: "#0B1F35",
    storyImage: "/images/souq-hero-flagship.webp",
    missionTitleAr: "رسالتنا",
    missionTitleEn: "Our mission",
    missionBodyAr:
      "تمكين التجار والشركات في المملكة والخليج من إطلاق متاجر إلكترونية سريعة ومستقلة بتجربة عربية احترافية وأدوات ذكية لإدارة المبيعات والنمو.",
    missionBodyEn:
      "Empowering merchants and brands across Saudi Arabia and the GCC to launch fast, independent storefronts with polished Arabic & English experiences and smart growth tools.",
    valuesTitleAr: "قيمنا الأساسية",
    valuesTitleEn: "Our core values",
    valuesAr: [
      "واجهة عربية أولاً باتجاه RTL متقن وتجربة إنجليزية كاملة.",
      "بنية معزولة لكل متجر مع نسخة ثيم مستقلة وأمان عالٍ.",
      "تسعير شفاف بالريال السعودي بدون عمولات خفية على المبيعات.",
      "دعم فني مباشر وتحديثات مستمرة متوافقة مع السوق السعودي.",
    ],
    valuesEn: [
      "Arabic-first RTL polish paired with complete English parity.",
      "Strict per-store multi-tenant isolation and independent theme instances.",
      "Transparent SAR pricing with zero hidden sales commissions.",
      "Dedicated merchant support built for Saudi & GCC regulations.",
    ],
    modelTitleAr: "منظومة سوق بوينت ثلاثية المستويات",
    modelTitleEn: "The three-layer Souq Point platform",
    pillars: [
      {
        titleAr: "الإدارة العامة (Master Admin)",
        titleEn: "Master Admin Control",
        bodyAr: "إدارة الباقات، اعتماد الاشتراكات، التصنيفات، الثيمات الافتراضية، ومتابعة المتاجر.",
        bodyEn: "Manage packages, payment approvals, categories, themes, and live merchant status.",
      },
      {
        titleAr: "لوحة تحكم التاجر",
        titleEn: "Merchant Dashboard",
        bodyAr: "إدارة المنتجات، الطلبات، المخزون، استوديو التصميم، والتقارير من مكان واحد.",
        bodyEn: "Control products, orders, inventory, design studio, and analytics in one dashboard.",
      },
      {
        titleAr: "واجهة المتجر للعملاء",
        titleEn: "Customer Storefront",
        bodyAr: "تجربة تسوق فائقة السرعة متوافقة مع الجوال وبوابات الدفع والشحن المحلية.",
        bodyEn: "Fast mobile-first shopping storefront integrated with local payments and couriers.",
      },
    ],
  },
  services: {
    id: "services",
    routeSlug: "services",
    eyebrowAr: "سوق بوينت",
    eyebrowEn: "Souq Point",
    titleAr: "خدمات ومميزات سوق بوينت",
    titleEn: "Souq Point Features & Services",
    subtitleAr: "كل ما يحتاجه متجرك من التصميم والدفع والشحن والذكاء الاصطناعي في منصة واحدة",
    subtitleEn: "Everything your store needs across design, payments, shipping, and AI in one platform",
    heroImage: "/images/souq-ai-studio.webp",
    bgColor: "#FFFFFF",
    textColor: "#0B1F35",
    serviceCards: [
      {
        id: "srv-1",
        titleAr: "لوحة تحكم متكاملة وسريعة",
        titleEn: "Unified Merchant Dashboard",
        bodyAr: "إدارة المنتجات والطلبات والمخزون والتقارير بواجهة عربية وإنجليزية سلسة.",
        bodyEn: "Manage products, orders, inventory, and live reports from one bilingual workspace.",
      },
      {
        id: "srv-2",
        titleAr: "إدارة المنتجات والكتالوج",
        titleEn: "Catalog & Product Options",
        bodyAr: "خيارات متعددة للألوان والمقاسات والملفات الرقمية مع فلاتر ذكية للعملاء.",
        bodyEn: "Flexible variants, digital goods, stock alerts, and structured storefront filters.",
      },
      {
        id: "srv-3",
        titleAr: "استوديو تصميم وثيمات مرنة",
        titleEn: "Design Studio & Store Themes",
        bodyAr: "خصّص الألوان والخطوط والبانرات مباشرة دون كتابة أي كود مع نسخة ثيم مستقلة.",
        bodyEn: "Customize colors, fonts, banners, and layouts visually with your own isolated theme.",
      },
      {
        id: "srv-4",
        titleAr: "بوابات الدفع السعودية والخليجية",
        titleEn: "Saudi & GCC Payment Gateways",
        bodyAr: "دعم مدى، أبل باي، فيزا، ماستركارد، تمارا، تابي، والتحويل البنكي والدفع عند الاستلام.",
        bodyEn: "Accept Mada, Apple Pay, Visa, Mastercard, Tamara, Tabby, bank transfer, and COD.",
      },
      {
        id: "srv-5",
        titleAr: "ربط شركات الشحن والتوصيل",
        titleEn: "Automated Courier & Shipping",
        bodyAr: "إصدار البوليصات وتتبع الشحنات تلقائياً مع أرامكس وسمسا وDHL وشركات التوصيل السريع.",
        bodyEn: "Generate waybills and track shipments automatically with Aramex, SMSA, DHL, and local couriers.",
      },
      {
        id: "srv-6",
        titleAr: "أدوات التسويق ورسائل واتساب",
        titleEn: "Marketing & WhatsApp Automation",
        bodyAr: "استرداد السلات المتروكة، الكوبونات، التسويق بالعمولة، ورسائل واتساب الخدمية والتسويقية.",
        bodyEn: "Recover abandoned carts, launch coupons, run affiliates, and automate WhatsApp notifications.",
      },
      {
        id: "srv-7",
        titleAr: "أمان وعزل كامل للمتاجر",
        titleEn: "Enterprise Multi-Tenant Security",
        bodyAr: "تشفير SSL، حماية ضد البوتات، وفصل كامل لبيانات وملفات كل متجر على حدة.",
        bodyEn: "SSL encryption, anti-bot protection, and strict per-store data and media isolation.",
      },
      {
        id: "srv-8",
        titleAr: "إشعارات لحظية ودعم مباشر",
        titleEn: "Real-Time Alerts & Support",
        bodyAr: "تنبيهات فورية للطلبات والمدفوعات بالبريد ولوحة التحكم مع دعم فني مخصص.",
        bodyEn: "Instant order and payment alerts across dashboard and email backed by dedicated support.",
      },
    ],
  },
  pricing: {
    id: "pricing",
    routeSlug: "pricing",
    eyebrowAr: "سوق بوينت",
    eyebrowEn: "Souq Point",
    titleAr: "باقات وأسعار سوق بوينت",
    titleEn: "Souq Point Pricing & Plans",
    subtitleAr: "اختر الباقة المناسبة لحجم متجرك بالريال السعودي مع مرونة الترقية في أي وقت",
    subtitleEn: "Choose the SAR plan that fits your store stage and upgrade anytime as you grow",
    heroImage: "/images/souq-parallax-growth.webp",
    bgColor: "#FFFFFF",
    textColor: "#0B1F35",
  },
  projects: {
    id: "projects",
    routeSlug: "projects",
    eyebrowAr: "سوق بوينت",
    eyebrowEn: "Souq Point",
    titleAr: "نماذج المتاجر والمشاريع",
    titleEn: "Storefront Showcase & Projects",
    subtitleAr: "استعرض تصاميم متاجر حقيقية مصممة لقطاعات الأزياء والعطور والإلكترونيات والمقاهي",
    subtitleEn: "Explore real storefront layouts crafted for fashion, perfumes, electronics, and cafes",
    heroImage: "/images/souq-parallax-scale.webp",
    bgColor: "#FFFFFF",
    textColor: "#0B1F35",
  },
  themes: {
    id: "themes",
    routeSlug: "themes",
    eyebrowAr: "مكتبة قطاعات وثيمات سوق بوينت",
    eyebrowEn: "Souq Point Theme Library",
    titleAr: "مكتبة ثيمات وقطاعات المتاجر الجاهزة",
    titleEn: "Ready-Made Storefront Themes & Sectors",
    subtitleAr: "استعرض 16+ قطاعاً تجارياً مع ثيمات عربية وإنجليزية جاهزة للتخصيص الفوري بضغطة زر",
    subtitleEn: "Explore 16+ commerce sectors with bilingual Arabic & English themes ready to customize live",
    heroImage: "/images/souq-parallax-aistudio.webp",
    bgColor: "#F4F8FA",
    textColor: "#0B1F35",
  },
};

export function cloneInnerPages(): Record<EditableInnerPageId, InnerPageConfig> {
  return {
    about: {
      ...DEFAULT_INNER_PAGES.about,
      valuesAr: [...(DEFAULT_INNER_PAGES.about.valuesAr ?? [])],
      valuesEn: [...(DEFAULT_INNER_PAGES.about.valuesEn ?? [])],
      pillars: (DEFAULT_INNER_PAGES.about.pillars ?? []).map((p) => ({ ...p })),
    },
    services: {
      ...DEFAULT_INNER_PAGES.services,
      serviceCards: (DEFAULT_INNER_PAGES.services.serviceCards ?? []).map((c) => ({ ...c })),
    },
    pricing: { ...DEFAULT_INNER_PAGES.pricing },
    projects: { ...DEFAULT_INNER_PAGES.projects },
    themes: { ...DEFAULT_INNER_PAGES.themes },
  };
}


