export type GuideStepIconKey =
  | "mail"
  | "user"
  | "checkSquare"
  | "party"
  | "globe"
  | "building"
  | "rocket"
  | "shoppingCart"
  | "layers"
  | "loader"
  | "creditCard"
  | "wallet"
  | "award";

export type InstallGuideStepDetail = {
  number: string;
  id: string;
  icon: GuideStepIconKey;
  phaseAr: string;
  phaseEn: string;
  titleAr: string;
  titleEn: string;
  subAr: string;
  subEn: string;
  summaryAr: string;
  summaryEn: string;
  bulletsAr: string[];
  bulletsEn: string[];
  validationAr?: string;
  validationEn?: string;
  sideGuideTitleAr: string;
  sideGuideTitleEn: string;
  sideGuideTextAr: string;
  sideGuideTextEn: string;
  /** Optional structured list of selectable choices explained in this step */
  options?: Array<{ ar: string; en: string }>;
};

export const INSTALL_GUIDE_STEPS: InstallGuideStepDetail[] = [
  {
    number: "01",
    id: "step-1-create-store",
    icon: "mail",
    phaseAr: "الخطوة 01 · البداية",
    phaseEn: "Step 01 · Getting Started",
    titleAr: "أنشئ متجرك",
    titleEn: "Create your store",
    subAr: "ابدأ ببريدك الإلكتروني.",
    subEn: "Start with your email.",
    summaryAr:
      "أول خطوة لإطلاق متجرك على سوق بوينت هي إدخال بريدك الإلكتروني الرسمي. يتحقق النظام تلقائياً من صحة صيغة البريد، وتفرّده (غير مسجل مسبقاً)، وأنه ليس من نطاقات البريد المؤقتة أو الوهمية لضمان أمان حساب التاجر.",
    summaryEn:
      "The first step to launching on Souq Point is entering your official email address. The platform checks for valid format, uniqueness (no duplicate accounts), and blocks disposable email domains to keep merchant accounts trusted.",
    bulletsAr: [
      "الحقل المطلوب: البريد الإلكتروني الرسمي للتاجر.",
      "التحقق الفوري: صيغة صحيحة + بريد غير مكرر + منع النطاقات المؤقتة.",
      "حماية ضد البوتات (Turnstile / reCAPTCHA + حدود معدل الطلبات).",
    ],
    bulletsEn: [
      "Required field: Your primary merchant email address.",
      "Automatic checks: Valid format, unique account, and disposable-domain blocklist.",
      "Protected against bots with Turnstile / reCAPTCHA and IP rate limiting.",
    ],
    validationAr: "رسالة التحقق عند الخطأ: «أدخل بريداً صحيحاً.»",
    validationEn: 'Validation message: "Enter a valid email."',
    sideGuideTitleAr: "لماذا البريد أولاً؟",
    sideGuideTitleEn: "Why email first?",
    sideGuideTextAr: "هو اسم دخولك وتصلك عليه رمز التحقق وإشعارات الطلبات وتفعيل المتجر.",
    sideGuideTextEn: "It becomes your login and receives your one-time verification code.",
  },
  {
    number: "02",
    id: "step-2-your-details",
    icon: "user",
    phaseAr: "الخطوة 02 · بيانات المالك",
    phaseEn: "Step 02 · Owner Details",
    titleAr: "بياناتك",
    titleEn: "Your details",
    subAr: "أخبرنا من يملك المتجر.",
    subEn: "Tell us who owns the store.",
    summaryAr:
      "في هذه المرحلة تُدخل بيانات مالك المتجر الأساسية فقط دون أي تعقيد أو حقول غير ضرورية (لا يوجد حقل رقم تسلسلي). تُحفظ كلمة المرور بتشفير قوي لحماية لوحة التحكم.",
    summaryEn:
      "Enter the core details of the store owner cleanly with zero unnecessary fields (no serial number field). Your password is securely hashed on the server to protect your dashboard.",
    bulletsAr: [
      "رقم الجوال بالصيغة الدولية (فريد لكل تاجر).",
      "اسم مالك المتجر الكامل.",
      "كلمة مرور قوية (8 أحرف على الأقل) مع زر إظهار/إخفاء (أيقونة العين).",
    ],
    bulletsEn: [
      "Unique phone number in international format.",
      "Merchant owner full name.",
      "Strong password (minimum 8 characters, securely hashed) with a show/hide eye toggle.",
    ],
    validationAr: "رسالة التحقق: «أكمل الجوال والاسم وكلمة مرور من 8 أحرف.»",
    validationEn: 'Validation message: "Fill phone, owner name and an 8+ character password."',
    sideGuideTitleAr: "حافظ على أمان بياناتك",
    sideGuideTitleEn: "Keep these safe",
    sideGuideTextAr: "استخدم كلمة مرور قوية لا تقل عن 8 أحرف تجمع بين الحروف والأرقام.",
    sideGuideTextEn: "Use a strong password: 8+ characters for secure store access.",
  },
  {
    number: "03",
    id: "step-3-verify-email",
    icon: "checkSquare",
    phaseAr: "الخطوة 03 · التفعيل الحقيقي",
    phaseEn: "Step 03 · Real Email OTP",
    titleAr: "فعّل بريدك",
    titleEn: "Verify your email",
    subAr: "أرسلنا رمز تحقق مكوّن من 4 أرقام.",
    subEn: "We sent a 4-digit code.",
    summaryAr:
      "تصل رسالة رسمية بهوية سوق بوينت إلى بريدك الإلكتروني تحتوي على رمز تحقق حقيقي مكوّن من 4 أرقام (بدون أي رموز تجريبية). واجهة الإدخال تدعم 4 خانات ذكية تنتقل تلقائياً للخانة التالية وتدعم اللصق المباشر وإعادة الإرسال بعد عداد انتظار.",
    summaryEn:
      "A branded Souq Point email arrives in your inbox with a real 4-digit OTP (no demo codes). The 4 input boxes auto-focus as you type, support instant paste, and provide a resend button with a cooldown timer.",
    bulletsAr: [
      "4 خانات إدخال مع انتقال تلقائي ودعم اللصق المباشر للرمز.",
      "رمز OTP حقيقي مشفّر في قاعدة البيانات، صالح لمدة 10 دقائق وبحد أقصى 5 محاولات.",
      "زر «إعادة الإرسال» يعمل بعد انتهاء مهلة الانتظار المؤقتة.",
    ],
    bulletsEn: [
      "4 smart boxes with auto-focus next box and full clipboard paste support.",
      "Real OTP only (hashed in database, 10-minute expiry, 5 attempts maximum).",
      "Resend code button protected by a short cooldown timer.",
    ],
    validationAr: "رسالة التحقق عند رمز غير صحيح: «الرمز خاطئ.»",
    validationEn: 'Validation message: "Wrong code."',
    sideGuideTitleAr: "تفقد بريدك الوارد",
    sideGuideTitleEn: "Check your inbox",
    sideGuideTextAr: "الرسالة تحمل شعار وهوية سوق بوينت. راجع مجلد الرسائل غير المرغوبة (Spam) إن لم تظهر فوراً.",
    sideGuideTextEn: "The email carries Souq Point branding. Check spam too if it does not appear immediately.",
  },
  {
    number: "04",
    id: "step-4-welcome",
    icon: "party",
    phaseAr: "الخطوة 04 · الترحيب",
    phaseEn: "Step 04 · Welcome",
    titleAr: "مرحباً بك في سوق بوينت",
    titleEn: "Welcome to Souq Point",
    subAr: "حسابك جاهز الآن.",
    subEn: "Your account is ready.",
    summaryAr:
      "بمجرد تأكيد بريدك تظهر شاشة ترحيبية احتفالية بعنوان «هيا نبدأ!» (Let's go!) لتأكيد جاهزية حسابك والانتقال فوراً لأسئلة إعداد المتجر السريعة.",
    summaryEn:
      'Once your email is verified, a celebratory welcome screen ("Let\'s go! | هيا نبدأ!") confirms your account is active and invites you into the quick store-tailoring questions.',
    bulletsAr: [
      "تأكيد فوري لجاهزية حساب التاجر وتفعيل البريد.",
      "زر الانطلاق المباشر: «هيا نبدأ» (Let's go).",
    ],
    bulletsEn: [
      "Instant confirmation that your merchant account is verified and active.",
      'Single primary action button: "Let\'s go | هيا نبدأ".',
    ],
    sideGuideTitleAr: "أنت الآن داخل المنصة",
    sideGuideTitleEn: "You're in",
    sideGuideTextAr: "بضعة أسئلة سريعة فقط كافية لتخصيص العملة والضريبة وتصميم متجرك تلقائياً.",
    sideGuideTextEn: "A few quick questions will set up your store defaults automatically.",
  },
  {
    number: "05",
    id: "step-5-location",
    icon: "globe",
    phaseAr: "الخطوة 05 · الموقع (الخليج فقط)",
    phaseEn: "Step 05 · Location (Gulf Only)",
    titleAr: "أين موقعك؟",
    titleEn: "Where are you located?",
    subAr: "اختر دولتك من دول مجلس التعاون الخليجي.",
    subEn: "Single select — Gulf countries only.",
    summaryAr:
      "يقتصر اختيار الدولة على دول الخليج العربي الست فقط لضبط العملة الافتراضية، ضريبة القيمة المضافة، وشركات الشحن المحلية المعتمدة تلقائياً.",
    summaryEn:
      "Country selection is dedicated exclusively to the six Gulf Cooperation Council states so your store automatically configures local currency, VAT rules, and regional couriers.",
    bulletsAr: [
      "اختيار واحد حصري من دول الخليج الست فقط.",
      "يضبط العملة والضريبة وشركات الشحن المحلية تلقائياً.",
    ],
    bulletsEn: [
      "Single selection restricted strictly to the 6 GCC countries.",
      "Automatically sets store currency, tax configuration, and courier defaults.",
    ],
    options: [
      { ar: "السعودية", en: "Saudi Arabia" },
      { ar: "الإمارات", en: "UAE" },
      { ar: "الكويت", en: "Kuwait" },
      { ar: "قطر", en: "Qatar" },
      { ar: "البحرين", en: "Bahrain" },
      { ar: "عُمان", en: "Oman" },
    ],
    validationAr: "رسالة التحقق: «اختر دولة.»",
    validationEn: 'Validation message: "Choose a country."',
    sideGuideTitleAr: "الدولة تضبط الإعدادات الافتراضية",
    sideGuideTitleEn: "Country sets defaults",
    sideGuideTextAr: "العملة، إعدادات الضريبة، وخيارات الشحن تعتمد مباشرة على الدولة المختارة.",
    sideGuideTextEn: "Currency, tax and shipping depend directly on your selected country.",
  },
  {
    number: "06",
    id: "step-6-legal-identity",
    icon: "building",
    phaseAr: "الخطوة 06 · الهوية القانونية",
    phaseEn: "Step 06 · Legal Identity",
    titleAr: "الهوية القانونية",
    titleEn: "Legal identity",
    subAr: "كيف تم تسجيل نشاطك التجاري؟",
    subEn: "How is your business registered?",
    summaryAr:
      "حدد الصفة القانونية لنشاطك (فرد، شركة، أو أخرى) حتى يجهّز لك النظام متطلبات التوثيق ومستندات تفعيل بوابات الدفع الإلكتروني المناسبة.",
    summaryEn:
      "Select how your business is registered (Individual, Company, or Other) so Souq Point prepares the matching verification checklist for payment gateway onboarding.",
    bulletsAr: [
      "اختيار واحد يحدد نوع الوثائق المطلوبة لاحقاً لتفعيل بوابات الدفع.",
      "مناسب لأصحاب وثيقة العمل الحر والأفراد والشركات المسجلة.",
    ],
    bulletsEn: [
      "Single select that aligns your payment onboarding requirements.",
      "Supports freelance/individual sellers as well as registered companies.",
    ],
    options: [
      { ar: "فرد", en: "Individual person" },
      { ar: "شركة", en: "Company" },
      { ar: "أخرى", en: "Other" },
    ],
    validationAr: "رسالة التحقق: «اختر خياراً.»",
    validationEn: 'Validation message: "Choose one."',
    sideGuideTitleAr: "اختر الأقرب لنشاطك",
    sideGuideTitleEn: "Pick the closest",
    sideGuideTextAr: "هذا الاختيار يحدد المستندات المطلوبة لاحقاً عند ربط بوابات الدفع.",
    sideGuideTextEn: "This affects payment onboarding documents later in your dashboard.",
  },
  {
    number: "07",
    id: "step-7-product-type",
    icon: "rocket",
    phaseAr: "الخطوة 07 · نوع المنتجات",
    phaseEn: "Step 07 · Selling Model",
    titleAr: "ماذا تخطط أن تبيع؟",
    titleEn: "What do you plan to sell?",
    subAr: "اختر نوعاً واحداً يصف طبيعة منتجاتك.",
    subEn: "Pick one selling model.",
    summaryAr:
      "تحديد نوع ما تبيعه يخصّص تجربة المتجر بذكاء: فمتاجر المنتجات الرقمية وحجز الخدمات تتجاوز خطوات إعداد الشحن تلقائياً لأنها لا تحتاج توصيل شحنات مادية.",
    summaryEn:
      "Choosing your selling model customizes your workflow automatically: Digital Products and Services Booking stores intelligently skip physical shipping configuration.",
    bulletsAr: [
      "اختيار واحد من بين 6 نماذج تجارية رئيسية.",
      "منطق ذكي: المنتجات الرقمية وحجز الخدمات تتجاوز إعداد الشحن تلقائياً.",
    ],
    bulletsEn: [
      "Single choice across 6 distinct commerce models.",
      "Smart routing: Digital products and Services booking automatically skip shipping setup.",
    ],
    options: [
      { ar: "منتجات مادية", en: "Physical products" },
      { ar: "دروب شيبينغ", en: "Dropshipping" },
      { ar: "منتجات رقمية", en: "Digital products" },
      { ar: "حجز خدمات", en: "Services booking" },
      { ar: "طباعة عند الطلب", en: "Print on demand" },
      { ar: "لست متأكداً", en: "Not sure" },
    ],
    validationAr: "رسالة التحقق: «اختر خياراً.»",
    validationEn: 'Validation message: "Choose one."',
    sideGuideTitleAr: "نوع المنتج يخصص الإعداد",
    sideGuideTitleEn: "Product type",
    sideGuideTextAr: "متاجر المنتجات الرقمية وحجز الخدمات تتخطى إعداد الشحن تلقائياً.",
    sideGuideTextEn: "Digital and booking stores automatically skip shipping setup.",
  },
  {
    number: "08",
    id: "step-8-categories",
    icon: "shoppingCart",
    phaseAr: "الخطوة 08 · الأقسام الرئيسية",
    phaseEn: "Step 08 · Store Categories",
    titleAr: "اقتربنا: ماذا ستبيع؟",
    titleEn: "Almost there: what will you sell?",
    subAr: "اختر أقسام متجرك (اختيار متعدد — قسم واحد على الأقل).",
    subEn: "Pick your categories (multi-select, minimum 1).",
    summaryAr:
      "اختر قسماً واحداً أو أكثر من بين 18 قطاعاً جاهزاً. كل قسم يتم اختياره تظهر عليه علامة صح واضحة، ويمكن للتاجر المتابعة بقسم واحد فقط أو بعدة أقسام حسب تنوع منتجاته.",
    summaryEn:
      "Select one or more categories from 18 commerce verticals. Each selected chip displays a clear checkmark, and merchants can proceed smoothly with as few as 1 selected category.",
    bulletsAr: [
      "اختيار متعدد بحد أدنى قسم واحد (يمكن المتابعة بقسم واحد فقط).",
      "تظهر علامة صح على كل قسم مختار، ويتم ربطه مباشرة بالأقسام الفرعية في الخطوة التالية.",
    ],
    bulletsEn: [
      "Multi-select with a minimum of 1 category required to continue.",
      "Every selected category shows a checkmark and unlocks its matching sub-categories in Step 9.",
    ],
    options: [
      { ar: "إلكترونيات", en: "Electronics" },
      { ar: "مستلزمات المنزل", en: "Home Supplies" },
      { ar: "أزياء", en: "Fashion" },
      { ar: "مجوهرات", en: "Jewelry" },
      { ar: "تجميل وعناية", en: "Cosmetics and care" },
      { ar: "إكسسوارات وهدايا", en: "Accessories and gifts" },
      { ar: "فنون وموسيقى", en: "Arts and Music" },
      { ar: "كتب وتعليم", en: "Books and Education" },
      { ar: "خدمات", en: "Services" },
      { ar: "صحة ولياقة", en: "Health and Fitness" },
      { ar: "مطاعم ومقاهي", en: "Restaurants and cafes" },
      { ar: "أغذية وبقالة", en: "Food and Grocery" },
      { ar: "حيوانات", en: "Animals" },
      { ar: "سيارات", en: "Cars" },
      { ar: "منتجات رقمية", en: "Digital products" },
      { ar: "خيري", en: "Charity" },
      { ar: "ألعاب", en: "Toys" },
      { ar: "عيادة طبية", en: "Medical clinic" },
    ],
    validationAr: "رسالة التحقق: «اختر قسماً واحداً على الأقل.»",
    validationEn: 'Validation message: "Pick at least one."',
    sideGuideTitleAr: "الأقسام الرئيسية أولاً",
    sideGuideTitleEn: "Categories first",
    sideGuideTextAr: "في الخطوة التالية ستختار الأقسام الفرعية التابعة فقط للأقسام التي حددتها هنا.",
    sideGuideTextEn: "Next you'll pick sub-categories grouped under the categories chosen here.",
  },
  {
    number: "09",
    id: "step-9-subcategories",
    icon: "layers",
    phaseAr: "الخطوة 09 · الأقسام الفرعية",
    phaseEn: "Step 09 · Sub-categories",
    titleAr: "الأقسام الفرعية",
    titleEn: "Sub-categories",
    subAr: "اختر التصنيفات الدقيقة لمنتجاتك (اختياري).",
    subEn: "Optional multi-select grouped under your chosen categories.",
    summaryAr:
      "تظهر هنا فقط الأقسام الفرعية المرتبطة بالأقسام التي اخترتها في الخطوة 8، مرتّبة تحت اسم كل قسم رئيسي. هذه الخطوة اختيارية بالكامل وتُدار قائمتها من لوحة الإدارة العامة لتشكيل فلاتر وقوائم متجرك بدقة.",
    summaryEn:
      "Displays ONLY the sub-categories belonging to the categories picked in Step 8, neatly grouped under each parent category. Multi-select is optional and shapes your storefront filters and navigation.",
    bulletsAr: [
      "تظهر فقط الأقسام الفرعية التابعة لاختياراتك في الخطوة 8.",
      "اختيار متعدد واختياري — قابل للتعديل أو الإضافة لاحقاً من لوحة المتجر.",
      "مثال: الإلكترونيات (هواتف، لابتوب، صوتيات) · الأزياء (رجالي، نسائي، أطفال) · مستلزمات المنزل (مطبخ، أثاث، ديكور).",
    ],
    bulletsEn: [
      "Filtered dynamically to show only sub-categories of Step 8 selections.",
      "Optional multi-select managed centrally by Master Admin.",
      "Examples: Electronics (Phones, Laptops, Audio), Fashion (Men, Women, Kids), Home Supplies (Kitchen, Furniture, Decor).",
    ],
    sideGuideTitleAr: "كن أكثر تحديداً",
    sideGuideTitleEn: "Be specific",
    sideGuideTextAr: "الأقسام الفرعية تشكّل هيكل المتجر وفلاتر البحث للعملاء تلقائياً.",
    sideGuideTextEn: "They shape your store layout, navigation menus, and product filters.",
  },
  {
    number: "10",
    id: "step-10-installing",
    icon: "loader",
    phaseAr: "الخطوة 10 · التجهيز الفعلي",
    phaseEn: "Step 10 · Live Provisioning",
    titleAr: "جارٍ تثبيت متجرك",
    titleEn: "Installing your store",
    subAr: "تجهيز حقيقي للبيئة والثيم والإعدادات خلال ~10 ثوانٍ.",
    subEn: "Real store provisioning with progress bar & ~10s countdown.",
    summaryAr:
      "خلال هذه الخطوة يعمل الخادم فعلياً على إنشاء مساحة متجرك المعزولة، نسخ نسخة مستقلة من الثيم الافتراضي خاصة بك وحدك، وتعبئة إعدادات الدولة والعملة والأقسام حتى تظهر رسالة: «تم! متجرك جاهز.»",
    summaryEn:
      'An animated progress bar and ~10-second countdown track the real backend provisioning job — creating your isolated store workspace, cloning a dedicated copy of the default theme, and seeding settings until "Done. Your store is ready."',
    bulletsAr: [
      "إنشاء سجل المتجر المعزول (Multi-tenant Isolation) ومجلد تخزين خاص بكل تاجر.",
      "نسخ نسخة ثيم مستقلة (Theme Instance) لكل متجر بحيث لا يؤثر تعديل تاجر على آخر.",
      "رسالة الاكتمال: «تم! متجرك جاهز.» (Done. Your store is ready.)",
    ],
    bulletsEn: [
      "Creates an isolated multi-tenant store workspace and private media folder.",
      "Clones an independent default theme instance unique to your store.",
      'Completion message: "Done. Your store is ready."',
    ],
    sideGuideTitleAr: "لحظات فقط...",
    sideGuideTitleEn: "Sit tight",
    sideGuideTextAr: "يستغرق التثبيت الفعلي وتجهيز الثيم حوالي 10 ثوانٍ فقط.",
    sideGuideTextEn: "This takes about 10 seconds while your store and theme are provisioned.",
  },
  {
    number: "11",
    id: "step-11-pricing",
    icon: "creditCard",
    phaseAr: "الخطوة 11 · الباقة والاشتراك",
    phaseEn: "Step 11 · Plan & Subscription",
    titleAr: "قائمة الأسعار والاشتراك",
    titleEn: "Price list & subscription",
    subAr: "قارن بين الباقات (أساسي، النمو، مميز) واختر الأنسب لمتجرك.",
    subEn: "Compare Basic (100 SAR), Growth (300 SAR), and Premium (600 SAR).",
    summaryAr:
      "تُعرض لك جدول المقارنة الكامل لجميع مزايا الباقات الثلاث (أساسي 100 ريال، النمو 300 ريال، مميز 600 ريال) مباشرة من قاعدة الباقات. بعد اختيار الباقة، تنتقل لخطوة الدفع الحقيقي (تحويل بنكي مع رفع إيصال الدفع JPG/PNG/PDF بحد أقصى 5 ميجابايت، أو عبر بوابة دفع معتمدة مثل ميسر / تاب / هايبر باي) ليتم تفعيل الباقة فور اعتماد الإدارة.",
    summaryEn:
      "Review the full live comparison table across Basic (100 SAR/mo), Growth (300 SAR/mo), and Premium (600 SAR/mo — Most comprehensive). After picking your plan, complete real subscription payment via bank transfer with receipt upload (JPG/PNG/PDF up to 5 MB) or a verified Saudi gateway (Moyasar / Tap / HyperPay), activated upon Master Admin approval.",
    bulletsAr: [
      "الباقات الثلاث: أساسي (100 ريال/شهر) · النمو (300 ريال/شهر) · مميز (600 ريال/شهر — الأكثر شمولاً).",
      "دفع حقيقي فقط (بدون أي دفع وهمي أو تجريبي): تحويل بنكي + رفع إثبات الدفع (حتى 5MB) أو بوابة دفع موثّقة.",
      "التفعيل يتم بعد مراجعة واعتماد المدير العام مع تسجيل كامل في سجل المتابعة.",
    ],
    bulletsEn: [
      "Three transparent tiers: Basic (100 SAR/mo), Growth (300 SAR/mo), Premium (600 SAR/mo — Most comprehensive).",
      "Real payments only: Bank transfer with private proof upload (JPG/PNG/PDF, max 5 MB) or signed server-webhook gateway.",
      "Package and store activate upon Master Admin review and approval.",
    ],
    validationAr: "رسالة التحقق: «اختر باقة.»",
    validationEn: 'Validation message: "Choose a plan."',
    sideGuideTitleAr: "مرونة الترقية في أي وقت",
    sideGuideTitleEn: "Scale at your pace",
    sideGuideTextAr: "ابدأ بالباقة المناسبة لمرحلتك ويمكنك الترقية في أي وقت مع نمو مبيعاتك.",
    sideGuideTextEn: "Choose the package that fits today and upgrade anytime as your store grows.",
  },
  {
    number: "12",
    id: "step-12-customer-payments",
    icon: "wallet",
    phaseAr: "الخطوة 12 · دفع العملاء",
    phaseEn: "Step 12 · Customer Payments",
    titleAr: "طرق الدفع لعملائك",
    titleEn: "Payment options",
    subAr: "كيف سيدفع عملاؤك عند الشراء من متجرك؟",
    subEn: "How will customers pay? (Multi-select, minimum 1).",
    summaryAr:
      "حدد طرق الدفع التي تريد توفيرها لمتسوقي متجرك (منفصلة تماماً عن دفع اشتراكك الشخصي في الخطوة 11). يمكنك اختيار طريقة واحدة أو أكثر وتعديلها أو إضافة بوابات أخرى لاحقاً من الإعدادات.",
    summaryEn:
      "Select how your shoppers will pay inside your storefront (completely separate from your Step 11 merchant subscription payment). Pick at least one method now and add or adjust more anytime in Settings.",
    bulletsAr: [
      "اختيار متعدد بحد أدنى طريقة دفع واحدة للعملاء.",
      "منفصلة عن اشتراك التاجر، وقابلة للتوسعة لاحقاً من إعدادات المتجر.",
    ],
    bulletsEn: [
      "Multi-select with at least 1 customer payment method required.",
      "Separate from merchant subscription billing; expandable anytime from Settings.",
    ],
    options: [
      { ar: "بطاقات (مدى / فيزا / ماستركارد)", en: "Cards" },
      { ar: "الدفع عند الاستلام", en: "Cash on delivery" },
      { ar: "تحويل بنكي", en: "Bank transfer" },
      { ar: "محفظة إلكترونية", en: "Wallet" },
    ],
    validationAr: "رسالة التحقق: «اختر طريقة.»",
    validationEn: 'Validation message: "Pick one."',
    sideGuideTitleAr: "استقبل مدفوعاتك بسهولة",
    sideGuideTitleEn: "Get paid",
    sideGuideTextAr: "فعّل الخيارات الأساسية الآن وأضف المزيد من وسائل الدفع لاحقاً من الإعدادات.",
    sideGuideTextEn: "Start accepting orders right away and add more payment methods later in Settings.",
  },
  {
    number: "13",
    id: "step-13-all-set",
    icon: "award",
    phaseAr: "الخطوة 13 · الإطلاق والمتابعة",
    phaseEn: "Step 13 · Launch & Tracking",
    titleAr: "كل شيء جاهز — مبروك!",
    titleEn: "All set — Congratulations!",
    subAr: "التالي: أضف أول منتج وتابع حالة التفعيل.",
    subEn: "Next: add your first product and track your activation timeline.",
    summaryAr:
      "تهانينا! تظهر شاشة التهنئة مع خط زمني واضح لمتابعة حالة متجرك لحظة بلحظة ورابط مباشر للوحة تحكم التاجر لإضافة أول منتج وإتمام الإعدادات.",
    summaryEn:
      'Congratulations! Your completion screen displays a live Merchant Tracking Timeline ("Registered → Email verified → Package chosen → Payment submitted → Under review → Approved → Store ready") plus a direct link to your dashboard to add your first product.',
    bulletsAr: [
      "عرض الخط الزمني لحالة التاجر مع التواريخ، وحالة المراجعة أو إعادة رفع الإيصال عند الحاجة.",
      "رابط مباشر للوحة التحكم لفتح الإعدادات وإضافة أول منتج في متجرك.",
    ],
    bulletsEn: [
      "Displays your live merchant tracking timeline with timestamps and status updates.",
      "Direct dashboard button to review Settings and publish your first product.",
    ],
    sideGuideTitleAr: "الخطوة التالية في لوحة التحكم",
    sideGuideTitleEn: "Next step",
    sideGuideTextAr: "افتح الإعدادات، تأكد من توثيق البريد، ثم ابدأ بإضافة منتجاتك الأولى.",
    sideGuideTextEn: "Open Settings, confirm email verification, then add your first products.",
  },
];

export const CATEGORY_SUBCATEGORIES_GUIDE: Array<{
  catAr: string;
  catEn: string;
  subsAr: string[];
  subsEn: string[];
}> = [
  { catAr: "إلكترونيات", catEn: "Electronics", subsAr: ["هواتف", "لابتوب", "صوتيات"], subsEn: ["Phones", "Laptops", "Audio"] },
  { catAr: "مستلزمات المنزل", catEn: "Home Supplies", subsAr: ["مطبخ", "أثاث", "ديكور"], subsEn: ["Kitchen", "Furniture", "Decor"] },
  { catAr: "أزياء", catEn: "Fashion", subsAr: ["رجالي", "نسائي", "أطفال"], subsEn: ["Men", "Women", "Kids"] },
  { catAr: "مجوهرات", catEn: "Jewelry", subsAr: ["خواتم", "ساعات"], subsEn: ["Rings", "Watches"] },
  { catAr: "تجميل وعناية", catEn: "Cosmetics & Care", subsAr: ["العناية بالبشرة", "عطور"], subsEn: ["Skin care", "Perfume"] },
  { catAr: "إكسسوارات وهدايا", catEn: "Accessories & Gifts", subsAr: ["حقائب", "أطقم هدايا"], subsEn: ["Bags", "Gift sets"] },
  { catAr: "فنون وموسيقى", catEn: "Arts & Music", subsAr: ["آلات موسيقية", "أدوات فنية"], subsEn: ["Instruments", "Art supplies"] },
  { catAr: "كتب وتعليم", catEn: "Books & Education", subsAr: ["كتب", "دورات تدريبية"], subsEn: ["Books", "Courses"] },
  { catAr: "خدمات", catEn: "Services", subsAr: ["صيانة", "استشارات"], subsEn: ["Repair", "Consulting"] },
  { catAr: "صحة ولياقة", catEn: "Health & Fitness", subsAr: ["مكملات غذائية", "معدات رياضية"], subsEn: ["Supplements", "Equipment"] },
  { catAr: "مطاعم ومقاهي", catEn: "Restaurants & Cafes", subsAr: ["وجبات", "مشروبات"], subsEn: ["Meals", "Drinks"] },
  { catAr: "أغذية وبقالة", catEn: "Food & Grocery", subsAr: ["طازج", "معلّب ومغلف"], subsEn: ["Fresh", "Packaged"] },
  { catAr: "حيوانات", catEn: "Animals", subsAr: ["طعام", "مستلزمات"], subsEn: ["Food", "Accessories"] },
  { catAr: "سيارات", catEn: "Cars", subsAr: ["قطع غيار", "إكسسوارات"], subsEn: ["Parts", "Accessories"] },
  { catAr: "منتجات رقمية", catEn: "Digital Products", subsAr: ["برمجيات", "كتب إلكترونية"], subsEn: ["Software", "E-books"] },
  { catAr: "خيري", catEn: "Charity", subsAr: ["تبرعات"], subsEn: ["Donations"] },
  { catAr: "ألعاب", catEn: "Toys", subsAr: ["ألعاب أطفال", "ألعاب تعليمية"], subsEn: ["Kids", "Educational"] },
  { catAr: "عيادة طبية", catEn: "Medical Clinic", subsAr: ["حجز مواعيد", "صيدلية"], subsEn: ["Booking", "Pharmacy"] },
];

export const MERCHANT_TRACKING_TIMELINE: Array<{
  step: string;
  ar: string;
  en: string;
  descAr: string;
  descEn: string;
}> = [
  { step: "01", ar: "تم التسجيل", en: "Registered", descAr: "إنشاء حساب التاجر بالبريد والجوال", descEn: "Merchant account created" },
  { step: "02", ar: "تفعيل البريد", en: "Email verified", descAr: "تأكيد رمز OTP المكوّن من 4 أرقام", descEn: "4-digit email OTP confirmed" },
  { step: "03", ar: "اختيار الباقة", en: "Package chosen", descAr: "أساسي أو النمو أو مميز", descEn: "Basic, Growth, or Premium selected" },
  { step: "04", ar: "إرسال الدفع", en: "Payment submitted", descAr: "رفع إيصال التحويل أو الدفع عبر البوابة", descEn: "Transfer proof or gateway paid" },
  { step: "05", ar: "قيد المراجعة", en: "Under review", descAr: "مراجعة الإيصال والبيانات من الإدارة", descEn: "Master Admin reviewing proof" },
  { step: "06", ar: "تم الاعتماد", en: "Approved", descAr: "الموافقة على الدفع وتفعيل الباقة", descEn: "Payment approved & plan active" },
  { step: "07", ar: "المتجر جاهز", en: "Store ready", descAr: "استلام نسخة الثيم المستقلة وإضافة المنتجات", descEn: "Isolated store & theme live" },
];

export type PricingGuideGroup = {
  groupAr: string;
  groupEn: string;
  rows: Array<{
    featureAr: string;
    featureEn: string;
    basicAr: string;
    basicEn: string;
    growthAr: string;
    growthEn: string;
    premiumAr: string;
    premiumEn: string;
  }>;
};

export const INSTALL_GUIDE_PRICING_MATRIX: PricingGuideGroup[] = [
  {
    groupAr: "إعداد المتجر والكتالوج",
    groupEn: "Store setup and catalog",
    rows: [
      { featureAr: "إنشاء المتجر والإعدادات", featureEn: "Store creation and settings", basicAr: "متاح", basicEn: "Available", growthAr: "متاح", growthEn: "Available", premiumAr: "متاح", premiumEn: "Available" },
      { featureAr: "المنتجات والأقسام", featureEn: "Products and categories", basicAr: "أساسي", basicEn: "Basic", growthAr: "متقدم", growthEn: "Advanced", premiumAr: "متقدم", premiumEn: "Advanced" },
      { featureAr: "عدد المنتجات", featureEn: "Number of products", basicAr: "حتى 20", basicEn: "Up to 20", growthAr: "حتى 500", growthEn: "Up to 500", premiumAr: "غير محدود", premiumEn: "Unlimited" },
      { featureAr: "خيارات المنتجات", featureEn: "Product options", basicAr: "أساسي", basicEn: "Basic", growthAr: "متقدم", growthEn: "Advanced", premiumAr: "متقدم", premiumEn: "Advanced" },
      { featureAr: "المستودعات", featureEn: "Warehouses", basicAr: "1", basicEn: "1", growthAr: "حتى 3", growthEn: "Up to 3", premiumAr: "حتى 10", premiumEn: "Up to 10" },
      { featureAr: "إدارة المخزون", featureEn: "Inventory management", basicAr: "أساسي", basicEn: "Basic", growthAr: "متقدم", growthEn: "Advanced", premiumAr: "متقدم", premiumEn: "Advanced" },
      { featureAr: "استيراد وتصدير المنتجات", featureEn: "Product import/export", basicAr: "غير متاح", basicEn: "Not available", growthAr: "محدود", growthEn: "Limited", premiumAr: "متقدم", premiumEn: "Advanced" },
    ],
  },
  {
    groupAr: "الطلبات والعملاء",
    groupEn: "Orders and customers",
    rows: [
      { featureAr: "إدارة الطلبات", featureEn: "Order management", basicAr: "أساسي", basicEn: "Basic", growthAr: "متقدم", growthEn: "Advanced", premiumAr: "متقدم", premiumEn: "Advanced" },
      { featureAr: "عدد الطلبات شهرياً", featureEn: "Orders per month", basicAr: "حتى 30", basicEn: "Up to 30", growthAr: "حتى 500", growthEn: "Up to 500", premiumAr: "غير محدود", premiumEn: "Unlimited" },
      { featureAr: "إدارة العملاء", featureEn: "Customer management", basicAr: "أساسي", basicEn: "Basic", growthAr: "متقدم", growthEn: "Advanced", premiumAr: "متقدم", premiumEn: "Advanced" },
      { featureAr: "الكوبونات والخصومات", featureEn: "Coupons and discounts", basicAr: "محدود", basicEn: "Limited", growthAr: "متاح", growthEn: "Available", premiumAr: "متاح", premiumEn: "Available" },
      { featureAr: "استرداد السلات المتروكة", featureEn: "Abandoned cart recovery", basicAr: "غير متاح", basicEn: "Not available", growthAr: "متاح", growthEn: "Available", premiumAr: "متاح", premiumEn: "Available" },
      { featureAr: "تقييمات المنتجات", featureEn: "Product reviews", basicAr: "غير متاح", basicEn: "Not available", growthAr: "متاح", growthEn: "Available", premiumAr: "متاح", premiumEn: "Available" },
      { featureAr: "البيع التكميلي والترقية (Upsell)", featureEn: "Upsell and cross-sell", basicAr: "غير متاح", basicEn: "Not available", growthAr: "أساسي", growthEn: "Basic", premiumAr: "متقدم", premiumEn: "Advanced" },
    ],
  },
  {
    groupAr: "التصميم والمظهر",
    groupEn: "Design and appearance",
    rows: [
      { featureAr: "استوديو التصميم", featureEn: "Design studio", basicAr: "غير متاح", basicEn: "Not available", growthAr: "متاح", growthEn: "Available", premiumAr: "متاح", premiumEn: "Available" },
      { featureAr: "ثيمات المتجر", featureEn: "Store themes", basicAr: "ثيمات مختارة", basicEn: "Selected themes", growthAr: "ثيمات متعددة", growthEn: "Multiple themes", premiumAr: "جميع الثيمات", premiumEn: "All themes" },
      { featureAr: "صفحات وسياسات المتجر", featureEn: "Store pages and policies", basicAr: "متاح", basicEn: "Available", growthAr: "متاح", growthEn: "Available", premiumAr: "متاح", premiumEn: "Available" },
      { featureAr: "إعدادات SEO", featureEn: "SEO settings", basicAr: "متقدم", basicEn: "Advanced", growthAr: "متاح", growthEn: "Available", premiumAr: "متقدم", premiumEn: "Advanced" },
    ],
  },
  {
    groupAr: "أدوات الذكاء الاصطناعي",
    groupEn: "AI tools",
    rows: [
      { featureAr: "الصور شهرياً", featureEn: "Images per month", basicAr: "50", basicEn: "50", growthAr: "150", growthEn: "150", premiumAr: "200", premiumEn: "200" },
      { featureAr: "المستشار الذكي للمتجر", featureEn: "Smart store advisor", basicAr: "غير متاح", basicEn: "Not available", growthAr: "متاح", growthEn: "Available", premiumAr: "متاح", premiumEn: "Available" },
      { featureAr: "المساعد الذكي", featureEn: "AI assistant", basicAr: "محدود", basicEn: "Limited", growthAr: "أوسع", growthEn: "Wider", premiumAr: "أوسع + أولوية أعلى", premiumEn: "Wider + higher priority" },
      { featureAr: "رصيد الذكاء الاصطناعي", featureEn: "AI credit", basicAr: "1 ريال/شهر", basicEn: "1 SAR/mo", growthAr: "3 ريال/شهر", growthEn: "3 SAR/mo", premiumAr: "8 ريال/شهر", premiumEn: "8 SAR/mo" },
    ],
  },
  {
    groupAr: "التسويق والرسائل",
    groupEn: "Marketing and messaging",
    rows: [
      { featureAr: "جدولة منشورات التواصل", featureEn: "Social post scheduling", basicAr: "غير متاح", basicEn: "Not available", growthAr: "حتى 20", growthEn: "Up to 20", premiumAr: "حتى 60", premiumEn: "Up to 60" },
      { featureAr: "رسائل واتساب", featureEn: "WhatsApp messages", basicAr: "20 تسويقية + 100 خدمية", basicEn: "20 marketing + 100 service", growthAr: "60 تسويقية + 300 خدمية", growthEn: "60 marketing + 300 service", premiumAr: "20 تسويقية + 100 خدمية*", premiumEn: "20 marketing + 100 service*" },
      { featureAr: "التسويق بالعمولة", featureEn: "Affiliate marketing", basicAr: "غير متاح", basicEn: "Not available", growthAr: "متاح", growthEn: "Available", premiumAr: "متاح", premiumEn: "Available" },
      { featureAr: "ربط أدوات التسويق والتتبع", featureEn: "Marketing & tracking integrations", basicAr: "غير متاح", basicEn: "Not available", growthAr: "أساسي", growthEn: "Basic", premiumAr: "متقدم", premiumEn: "Advanced" },
    ],
  },
  {
    groupAr: "التقارير والفريق والدعم",
    groupEn: "Reports, team and support",
    rows: [
      { featureAr: "تقارير المبيعات والأداء", featureEn: "Sales and performance reports", basicAr: "أساسي", basicEn: "Basic", growthAr: "متقدم", growthEn: "Advanced", premiumAr: "تفصيلي", premiumEn: "Detailed" },
      { featureAr: "حسابات الموظفين", featureEn: "Staff accounts", basicAr: "1", basicEn: "1", growthAr: "حتى 3", growthEn: "Up to 3", premiumAr: "حتى 10", premiumEn: "Up to 10" },
      { featureAr: "صلاحيات الموظفين", featureEn: "Staff permissions", basicAr: "أساسي", basicEn: "Basic", growthAr: "متعددة", growthEn: "Multiple", premiumAr: "متقدمة", premiumEn: "Advanced" },
      { featureAr: "الدعم الفني", featureEn: "Technical support", basicAr: "مركز المساعدة", basicEn: "Help center", growthAr: "دعم قياسي", growthEn: "Standard support", premiumAr: "دعم بأولوية", premiumEn: "Priority support" },
    ],
  },
];

export const PLATFORM_PILLARS_GUIDE: Array<{
  id: string;
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
}> = [
  {
    id: "emails",
    titleAr: "رسائل بريد رسمية ثنائية اللغة بهوية سوق بوينت",
    titleEn: "Branded Bilingual Emails (Arabic RTL & English LTR)",
    bodyAr:
      "تصلك كافة الرسائل الآلية (رمز OTP، تفعيل البريد، الترحيب، استلام واعتماد أو رفض الدفع مع السبب، تغيير الباقة، تأكيد الطلب، الشحن ورقم التتبع، الاسترداد خلال 3–5 أيام، وطلبات الإرجاع) بتصميم رسمي موحّد ومتوافق مع الوضع الليلي والجوال.",
    bodyEn:
      "Every automated email — OTP, Verify Email, Welcome, Payment Received / Approved / Rejected (with reason & re-upload link), Package Changed, Order Confirmed, Shipping Tracking, Refund Approved, and Return Request — is sent in your chosen language with Souq Point branding.",
  },
  {
    id: "notifications",
    titleAr: "إشعارات فورية في لوحة التحكم والبريد مع تنبيه صوتي",
    titleEn: "Live Dashboard, Email & Sound Notifications",
    bodyAr:
      "يتلقى التاجر والمدير العام تنبيهات لحظية عند كل حدث مهم (تسجيل تاجر جديد، تفعيل البريد، اختيار الباقة، رفع إيصال الدفع، اكتمال المتجر، وأحداث الطلبات) مع زر كتم الصوت وشارة العداد في عنوان المتصفح.",
    bodyEn:
      "Both merchants and Master Admin receive real-time alerts with an optional notification sound (with per-user mute toggle), unread badge counter, and direct links to the relevant record.",
  },
  {
    id: "real-payment",
    titleAr: "دفع حقيقي وموثّق فقط — بدون أي معاملات وهمية",
    titleEn: "Verified Real Payments & Master Admin Approval",
    bodyAr:
      "بعد اختيار الباقة يظهر المبلغ بالريال السعودي وبيانات الحساب البنكي الرسمية لرفع إثبات التحويل (JPG/PNG/PDF حتى 5 ميجابايت في مجلد خاص ومؤمّن) أو السداد عبر بوابة دفع معتمدة (ميسر / تاب / هايبر باي)، ولا تُفعّل الباقة إلا بعد اعتماد الإدارة.",
    bodyEn:
      "After picking a plan, merchants pay in SAR via real bank transfer with private receipt upload (JPG/PNG/PDF max 5 MB) or a signed server-verified gateway (Moyasar / Tap / HyperPay). Activation happens strictly after Master Admin approval with a complete audit log.",
  },
  {
    id: "isolation",
    titleAr: "عزل كامل للمتاجر (Multi-Tenant) ونسخة ثيم مستقلة",
    titleEn: "Full Store Isolation & Dedicated Theme Instance",
    bodyAr:
      "كل متجر يعمل ضمن نطاق بيانات معزول تماماً ومجلد ملفات خاص لا يمكن لأي تاجر آخر الوصول إليه. وعند الاعتماد تُنسخ نسخة ثيم مستقلة خاصة بمتجرك بحيث لا يؤثر تعديل تصميمك على أي متجر آخر.",
    bodyEn:
      "Every merchant store runs with strict tenant isolation and its own private storage folder. Upon approval, a dedicated copy of the default theme is cloned for your store so design edits never impact other merchants.",
  },
];
