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
