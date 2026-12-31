"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  ArrowUpLeft,
  ArrowUpRight,
  Award,
  BellRing,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  FileText,
  Globe,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  List,
  Loader2,
  Mail,
  MailCheck,
  PartyPopper,
  Pencil,
  RefreshCw,
  Rocket,
  RotateCcw,
  Search,
  Server,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  Truck,
  Upload,
  UserCheck,
  Wallet,
  X,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import {
  CATEGORY_SUBCATEGORIES_GUIDE,
  INSTALL_GUIDE_PRICING_MATRIX,
  INSTALL_GUIDE_STEPS,
  MERCHANT_TRACKING_TIMELINE,
  PLATFORM_PILLARS_GUIDE,
  type GuideStepIconKey,
  type InstallGuideStepDetail,
} from "@/lib/installGuideData";
import {
  CURATED_IMAGES,
  DEFAULT_MANAGED_PAGES,
  MANAGED_PAGE_META,
  useStoreCustomizer,
  type ManagedPageId,
  type PageLayoutVariant,
} from "@/lib/storeCustomizer";
import { InnerPageBanner } from "./InnerPageBanner";

function StepIcon({
  icon,
  size = 18,
}: {
  icon: GuideStepIconKey;
  size?: number;
}) {
  switch (icon) {
    case "mail":
      return <Mail size={size} />;
    case "user":
      return <UserCheck size={size} />;
    case "checkSquare":
      return <CheckCircle2 size={size} />;
    case "party":
      return <PartyPopper size={size} />;
    case "globe":
      return <Globe size={size} />;
    case "building":
      return <Building2 size={size} />;
    case "rocket":
      return <Rocket size={size} />;
    case "shoppingCart":
      return <ShoppingCart size={size} />;
    case "layers":
      return <Layers size={size} />;
    case "loader":
      return <Loader2 size={size} />;
    case "creditCard":
      return <CreditCard size={size} />;
    case "wallet":
      return <Wallet size={size} />;
    case "award":
      return <Award size={size} />;
  }
}

function SiblingIcon({
  pageId,
  size = 14,
}: {
  pageId: ManagedPageId;
  size?: number;
}) {
  switch (pageId) {
    case "paymentTerms":
      return <CreditCard size={size} />;
    case "shippingTerms":
      return <Truck size={size} />;
    case "privacyPolicy":
      return <ShieldCheck size={size} />;
    case "returnRefund":
      return <RefreshCw size={size} />;
    case "faqPage":
      return <HelpCircle size={size} />;
    case "installGuide":
      return <Rocket size={size} />;
    default:
      return <FileText size={size} />;
  }
}

function PillarIcon({ id }: { id: string }) {
  switch (id) {
    case "emails":
      return <MailCheck size={18} />;
    case "notifications":
      return <BellRing size={18} />;
    case "real-payment":
      return <ShieldCheck size={18} />;
    default:
      return <Server size={18} />;
  }
}

function SideGuideCard({
  step,
  stepIndex,
  totalSteps,
  isAr,
  compact = false,
}: {
  step: InstallGuideStepDetail;
  stepIndex: number;
  totalSteps: number;
  isAr: boolean;
  compact?: boolean;
}) {
  return (
    <aside
      aria-label={isAr ? "إرشاد الخطوة" : "Step side guide"}
      className={`flex flex-col justify-between rounded-2xl border border-[#1B5761]/70 bg-gradient-to-br from-[#0B2E34] via-[#0F3F47] to-[#081F26] text-white ${
        compact ? "p-4" : "p-5 sm:p-6"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/12 text-[#ECCF91] ring-1 ring-white/15">
              <StepIcon icon={step.icon} size={17} />
            </span>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#ECCF91]">
              {isAr ? "إرشاد الخطوة" : "Side Guide"}
            </span>
          </div>
          <span className="font-mono text-[11px] font-bold tabular-nums text-white/65">
            {step.number} / {String(totalSteps).padStart(2, "0")}
          </span>
        </div>

        <h4 className="mt-4 text-sm font-extrabold leading-snug text-white sm:text-[15px]">
          {isAr ? step.sideGuideTitleAr : step.sideGuideTitleEn}
        </h4>
        <p className="mt-2 text-xs leading-relaxed text-white/85 sm:text-[13px]">
          {isAr ? step.sideGuideTextAr : step.sideGuideTextEn}
        </p>
      </div>

      {/* 13-Segment Progress Indicator */}
      <div className="mt-5 pt-3 border-t border-white/10">
        <div className="flex items-center gap-1" aria-hidden="true">
          {Array.from({ length: totalSteps }).map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                idx <= stepIndex ? "bg-[#E5B85B]" : "bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}

export function InstallGuideBlogPage({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;

  const {
    config,
    adminMode,
    notify,
    updateManagedPage,
    resetManagedPage,
    updateInstallStepOverride,
    resetInstallStepOverrides,
  } = useStoreCustomizer();

  const page = config.managedPages?.installGuide ?? DEFAULT_MANAGED_PAGES.installGuide;

  const [query, setQuery] = useState("");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const [editorOpen, setEditorOpen] = useState(false);
  const [selectedEditStepId, setSelectedEditStepId] = useState<string>(
    INSTALL_GUIDE_STEPS[0].id,
  );
  const heroImgFileRef = useRef<HTMLInputElement>(null);

  const mergedSteps = useMemo(() => {
    const overrides = config.installStepOverrides ?? {};
    return INSTALL_GUIDE_STEPS.map((step) => {
      const ov = overrides[step.id];
      if (!ov) return step;
      return {
        ...step,
        titleAr: ov.titleAr ?? step.titleAr,
        titleEn: ov.titleEn ?? step.titleEn,
        subAr: ov.subAr ?? step.subAr,
        subEn: ov.subEn ?? step.subEn,
        summaryAr: ov.summaryAr ?? step.summaryAr,
        summaryEn: ov.summaryEn ?? step.summaryEn,
        sideGuideTitleAr: ov.sideGuideTitleAr ?? step.sideGuideTitleAr,
        sideGuideTitleEn: ov.sideGuideTitleEn ?? step.sideGuideTitleEn,
        sideGuideTextAr: ov.sideGuideTextAr ?? step.sideGuideTextAr,
        sideGuideTextEn: ov.sideGuideTextEn ?? step.sideGuideTextEn,
      };
    });
  }, [config.installStepOverrides]);

  const activeEditStep = useMemo(
    () => mergedSteps.find((s) => s.id === selectedEditStepId) ?? mergedSteps[0],
    [mergedSteps, selectedEditStepId],
  );

  const filteredSteps = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return mergedSteps;
    return mergedSteps.filter((step) => {
      const haystack = [
        step.number,
        step.phaseAr,
        step.phaseEn,
        step.titleAr,
        step.titleEn,
        step.subAr,
        step.subEn,
        step.summaryAr,
        step.summaryEn,
        step.sideGuideTitleAr,
        step.sideGuideTitleEn,
        step.sideGuideTextAr,
        step.sideGuideTextEn,
        ...(step.bulletsAr ?? []),
        ...(step.bulletsEn ?? []),
        ...(step.options?.flatMap((o) => [o.ar, o.en]) ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [mergedSteps, query]);

  const isExpanded = (id: string, index: number) =>
    openIds[id] !== undefined ? openIds[id] : index === 0;

  const toggleAccordion = (id: string, index: number) => {
    setOpenIds((prev) => ({ ...prev, [id]: !isExpanded(id, index) }));
  };

  const setAllAccordions = (open: boolean) => {
    const next: Record<string, boolean> = {};
    for (const step of INSTALL_GUIDE_STEPS) next[step.id] = open;
    setOpenIds(next);
  };

  const handleHeroUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateManagedPage("installGuide", { heroImage: reader.result });
        notify(
          isAr ? "تم تحديث صورة البانر بنجاح" : "Hero banner image updated",
          "success",
        );
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const layoutOptions: Array<{ id: PageLayoutVariant; ar: string; en: string }> = [
    { id: "layout1", ar: "01 · مقال إرشادي + فهرس", en: "01 · Blog Walkthrough" },
    { id: "layout2", ar: "02 · شبكة خطوات مزدوجة", en: "02 · 2-Column Grid" },
    { id: "layout3", ar: "03 · قارئ خطوات قابل للطي", en: "03 · Expandable Steps" },
  ];

  const siblingPages = MANAGED_PAGE_META.filter((m) => m.id !== "blogPage");

  const referenceLinks = [
    {
      href: "#subcategories-map",
      ar: "دليل 18 قسماً والأقسام الفرعية",
      en: "18 Categories & Sub-Categories",
    },
    {
      href: "#pricing-guide",
      ar: "جدول مقارنة الباقات (100 / 300 / 600)",
      en: "Full Plan Comparison Table",
    },
    {
      href: "#tracking-timeline",
      ar: "خط متابعة التاجر (7 مراحل)",
      en: "7-Stage Merchant Timeline",
    },
    {
      href: "#platform-pillars",
      ar: "البريد، الإشعارات، الدفع وعزل المتاجر",
      en: "Emails, Payments & Isolation",
    },
  ];

  return (
    <div
      className="min-h-screen transition-colors duration-200"
      style={{
        backgroundColor:
          page.bgColor || (config.pageBgColor || config.pageBgImage ? "transparent" : "#FFFFFF"),
        color: page.textColor || "#0B1F35",
      }}
    >
      {/* Hero Banner with crisp Heading & Subheading over Banner Image */}
      <InnerPageBanner
        locale={locale}
        image={page.heroImage || "/images/souq-onboarding.webp"}
        breadcrumbLabel={isAr ? page.titleAr : page.titleEn}
        eyebrow={isAr ? page.eyebrowAr : page.eyebrowEn}
        eyebrowIcon={<BookOpen size={15} />}
        title={isAr ? page.titleAr : page.titleEn}
        subtitle={isAr ? page.subtitleAr : page.subtitleEn}
        meta={
          <>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Rocket size={13} />
              <span>{isAr ? "13 خطوة عملية" : "13 Guided Steps"}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} />
              <span>{isAr ? "قراءة 8 دقائق" : "8 min read"}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? "مخصص لدول الخليج الست" : "Gulf-Ready Setup"}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={13} />
              <span>
                {isAr ? "آخر تحديث:" : "Updated:"} {page.updatedDate}
              </span>
            </span>
          </>
        }
        rightSlot={
          <div className="relative">
            <Search
              size={16}
              className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-white/70"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isAr ? "ابحث داخل خطوات التثبيت..." : "Search inside the 13 steps..."
              }
              className="w-full rounded-xl border border-white/25 bg-white/12 py-3 pe-4 ps-11 text-sm font-medium text-white placeholder:text-white/70 backdrop-blur-md outline-none transition focus:border-[color:var(--souq-accent-soft)] focus:bg-white/20"
            />
          </div>
        }
        bottomSlot={
          adminMode ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#081526]/75 px-4 py-3 backdrop-blur-md">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="me-2 inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[color:var(--souq-gold-soft)]">
                  <SlidersHorizontal size={13} />
                  <span>{isAr ? "تصميم الدليل:" : "Guide Layout:"}</span>
                </span>
                {layoutOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      updateManagedPage("installGuide", { layout: opt.id });
                      notify(
                        isAr ? `تم تفعيل ${opt.ar}` : `Switched to ${opt.en}`,
                        "success",
                      );
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-extrabold whitespace-nowrap transition ${
                      page.layout === opt.id
                        ? "bg-[color:var(--souq-gold)] text-[#0B1F35]"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    {isAr ? opt.ar : opt.en}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setEditorOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-extrabold text-[#0B1F35] transition hover:bg-[color:var(--souq-accent-soft)]"
              >
                <Pencil size={13} />
                <span>{isAr ? "تعديل الهيرو والألوان" : "Edit Hero & Colors"}</span>
              </button>
            </div>
          ) : null
        }
      />

      {/* Sibling Policy & Guides Navigation Strip */}
      <div className="border-b border-slate-200 bg-white">
        <div className="souq-container flex items-center gap-2 overflow-x-auto py-3.5">
          {siblingPages.map((item) => {
            const active = item.id === "installGuide";
            return (
              <Link
                key={item.id}
                href={`/${locale}/${item.routeSlug}`}
                prefetch
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? "bg-[var(--souq-primary,#112E4D)] text-white"
                    : "text-[#263F59] hover:bg-slate-100 hover:text-[#0B1F35]"
                }`}
              >
                <SiblingIcon pageId={item.id} size={13} />
                <span>{isAr ? item.labelAr : item.labelEn}</span>
              </Link>
            );
          })}
          <Link
            href={`/${locale}/blog`}
            prefetch
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-bold text-[#263F59] transition hover:bg-slate-100 hover:text-[#0B1F35]"
          >
            <BookOpen size={13} />
            <span>{isAr ? "المدونة" : "Blog"}</span>
          </Link>
        </div>
      </div>

      {/* Main Editorial Blog Guide Container */}
      <main className="souq-container py-10 sm:py-14">
        {/* Editorial Quick-Read Overview Band */}
        <section className="mb-10 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--souq-accent,#1D7893)]">
                {isAr
                  ? "قبل أن تبدأ · نظرة شاملة على رحلة التثبيت"
                  : "Before You Start · Complete Onboarding Walkthrough"}
              </p>
              <h2 className="mt-1.5 text-xl font-black tracking-tight text-[#0B1F35] sm:text-2xl">
                {isAr
                  ? "كيف يعمل إعداد متجرك على سوق بوينت من الخطوة 01 حتى الإطلاق"
                  : "How Souq Point Store Setup Works From Step 01 to Launch"}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#354E68]">
                {isAr
                  ? "يشرح هذا الدليل التفاعلي بأسلوب المقال كل خطوة يمر بها التاجر عند إنشاء متجره — بدءاً من التحقق الحقيقي بالبريد الإلكتروني واختيار الدولة الخليجية والأقسام، مروراً بالتثبيت الفعلي للثيم المستقل خلال 10 ثوانٍ، وحتى اختيار الباقة وتفعيل الدفع الحقيقي ومتابعة الجاهزية."
                  : "This blog-style handbook walks through every step of launching a Souq Point store — from real email OTP verification, Gulf-only country defaults, and 18 store categories to live ~10-second theme provisioning, subscription plan comparison, customer payment options, and 7-stage activation tracking."}
              </p>
            </div>

            <div className="grid shrink-0 grid-cols-3 gap-4 border-t border-slate-200 pt-4 text-center lg:border-s lg:border-t-0 lg:ps-6 lg:pt-0">
              <div>
                <div className="text-2xl font-black tabular-nums text-[#0B1F35]">13</div>
                <div className="mt-0.5 text-[11px] font-semibold text-[#526B84]">
                  {isAr ? "خطوة منظّمة" : "Guided Steps"}
                </div>
              </div>
              <div>
                <div className="text-2xl font-black tabular-nums text-[#0B1F35]">6</div>
                <div className="mt-0.5 text-[11px] font-semibold text-[#526B84]">
                  {isAr ? "دول الخليج" : "Gulf Countries"}
                </div>
              </div>
              <div>
                <div className="text-2xl font-black tabular-nums text-[#0B1F35]">~10s</div>
                <div className="mt-0.5 text-[11px] font-semibold text-[#526B84]">
                  {isAr ? "تثبيت فعلي" : "Provisioning"}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Jump Strip to Reference Chapters */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200 pt-4 text-xs font-bold text-[#1D546D]">
            <span className="text-[#526B84]">
              {isAr ? "انتقل مباشرة إلى:" : "Jump to reference:"}
            </span>
            {referenceLinks.map((lnk) => (
              <a
                key={lnk.href}
                href={lnk.href}
                className="underline-offset-4 transition hover:text-[#0B1F35] hover:underline"
              >
                {isAr ? lnk.ar : lnk.en}
              </a>
            ))}
          </div>
        </section>

        {/* Empty Search State */}
        {filteredSteps.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <Search size={28} className="mx-auto text-slate-400" />
            <h3 className="mt-3 text-base font-extrabold text-[#0B1F35]">
              {isAr ? "لا توجد خطوات مطابقة للبحث" : "No matching steps found"}
            </h3>
            <p className="mt-1 text-sm text-[#526B84]">
              {isAr
                ? "جرّب كلمة بحث أخرى مثل: OTP، الخليج، الباقات، أو الدفع."
                : "Try another term such as OTP, Gulf, categories, pricing, or payment."}
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 rounded-xl bg-[#112E4D] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#19406B]"
            >
              {isAr ? "عرض جميع الخطوات الـ 13" : "Show all 13 steps"}
            </button>
          </div>
        ) : page.layout === "layout2" ? (
          /* LAYOUT 2: 2-Column Editorial Guide Grid */
          <section aria-label={isAr ? "الخطوات الـ 13" : "All 13 Steps"}>
            <div className="grid gap-6 lg:grid-cols-2">
              {filteredSteps.map((step) => {
                const origIdx = INSTALL_GUIDE_STEPS.findIndex((s) => s.id === step.id);
                return (
                  <article
                    key={step.id}
                    id={step.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#1D7893]">
                        <span className="tabular-nums">
                          {isAr ? step.phaseAr : step.phaseEn}
                        </span>
                        <span className="font-mono text-sm font-black tabular-nums text-[#0B1F35]/35">
                          {step.number}
                        </span>
                      </div>

                      <h3 className="mt-2 text-lg font-black leading-snug text-[#0B1F35]">
                        {isAr ? step.titleAr : step.titleEn}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#526B84]">
                        {isAr ? step.subAr : step.subEn}
                      </p>

                      <p className="mt-3.5 text-sm leading-relaxed text-[#263F59]">
                        {isAr ? step.summaryAr : step.summaryEn}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {(isAr ? step.bulletsAr : step.bulletsEn).map((b, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#354E68]"
                          >
                            <CheckCircle2
                              size={14}
                              className="mt-0.5 shrink-0 text-[#1D7893]"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>

                      {step.options && step.options.length > 0 ? (
                        <div className="mt-4 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                          {step.options.map((opt, idx) => (
                            <div
                              key={idx}
                              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-[#0B1F35]"
                            >
                              {isAr ? opt.ar : opt.en}
                            </div>
                          ))}
                        </div>
                      ) : null}

                      {(isAr ? step.validationAr : step.validationEn) ? (
                        <p className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#8A5A12]">
                          <AlertCircle size={13} className="shrink-0" />
                          <span>{isAr ? step.validationAr : step.validationEn}</span>
                        </p>
                      ) : null}
                    </div>

                    <div className="mt-5">
                      <SideGuideCard
                        step={step}
                        stepIndex={origIdx >= 0 ? origIdx : 0}
                        totalSteps={INSTALL_GUIDE_STEPS.length}
                        isAr={isAr}
                        compact
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ) : page.layout === "layout3" ? (
          /* LAYOUT 3: Expandable Step Reader */
          <section aria-label={isAr ? "قارئ الخطوات" : "Expandable Step Reader"}>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-bold text-[#526B84] tabular-nums">
                {isAr
                  ? `عرض ${filteredSteps.length} من أصل 13 خطوة`
                  : `Showing ${filteredSteps.length} of 13 setup steps`}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAllAccordions(true)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#0B1F35] transition hover:bg-slate-50"
                >
                  {isAr ? "توسيع الكل" : "Expand All"}
                </button>
                <button
                  type="button"
                  onClick={() => setAllAccordions(false)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#0B1F35] transition hover:bg-slate-50"
                >
                  {isAr ? "طي الكل" : "Collapse All"}
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {filteredSteps.map((step, index) => {
                const expanded = isExpanded(step.id, index);
                const origIdx = INSTALL_GUIDE_STEPS.findIndex((s) => s.id === step.id);
                return (
                  <article
                    key={step.id}
                    id={step.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(step.id, index)}
                      aria-expanded={expanded}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start transition hover:bg-slate-50/80 sm:px-6"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B2E34] font-mono text-sm font-black tabular-nums text-[#ECCF91]">
                          {step.number}
                        </span>
                        <div>
                          <div className="text-[11px] font-bold text-[#1D7893]">
                            {isAr ? step.phaseAr : step.phaseEn}
                          </div>
                          <h3 className="text-base font-black text-[#0B1F35]">
                            {isAr ? step.titleAr : step.titleEn}
                          </h3>
                          <p className="text-xs text-[#526B84]">
                            {isAr ? step.subAr : step.subEn}
                          </p>
                        </div>
                      </div>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-[#526B84] transition-transform duration-200 ${
                          expanded ? "rotate-180 text-[#0B1F35]" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {expanded ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden border-t border-slate-100"
                        >
                          <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[1fr_290px]">
                            <div>
                              <p className="text-sm leading-relaxed text-[#263F59]">
                                {isAr ? step.summaryAr : step.summaryEn}
                              </p>
                              <ul className="mt-4 space-y-2">
                                {(isAr ? step.bulletsAr : step.bulletsEn).map((b, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#354E68]"
                                  >
                                    <CheckCircle2
                                      size={15}
                                      className="mt-1 shrink-0 text-[#1D7893]"
                                    />
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>

                              {step.options && step.options.length > 0 ? (
                                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                                  {step.options.map((opt, idx) => (
                                    <div
                                      key={idx}
                                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0B1F35]"
                                    >
                                      {isAr ? opt.ar : opt.en}
                                    </div>
                                  ))}
                                </div>
                              ) : null}

                              {(isAr ? step.validationAr : step.validationEn) ? (
                                <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#8A5A12]">
                                  <AlertCircle size={14} className="shrink-0" />
                                  <span>{isAr ? step.validationAr : step.validationEn}</span>
                                </p>
                              ) : null}
                            </div>

                            <SideGuideCard
                              step={step}
                              stepIndex={origIdx >= 0 ? origIdx : 0}
                              totalSteps={INSTALL_GUIDE_STEPS.length}
                              isAr={isAr}
                            />
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </article>
                );
              })}
            </div>
          </section>
        ) : (
          /* LAYOUT 1 (Default): Classic Editorial Blog Walkthrough + Sticky Index Sidebar */
          <div className="grid gap-10 lg:grid-cols-[270px_minmax(0,1fr)] lg:items-start">
            {/* Sticky Editorial Table of Contents */}
            <aside className="hidden lg:sticky lg:top-24 lg:block">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#0B1F35]">
                    {isAr ? "فهرس الخطوات (13)" : "Step Index (13)"}
                  </span>
                  <List size={14} className="text-[#1D7893]" />
                </div>

                <nav
                  aria-label={isAr ? "فهرس دليل التثبيت" : "Install guide contents"}
                  className="mt-3 max-h-[58vh] space-y-0.5 overflow-y-auto pe-1"
                >
                  {INSTALL_GUIDE_STEPS.map((step) => (
                    <a
                      key={step.id}
                      href={`#${step.id}`}
                      className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-[#354E68] transition hover:bg-slate-50 hover:text-[#0B1F35]"
                    >
                      <span className="font-mono text-[11px] font-black tabular-nums text-[#1D7893]">
                        {step.number}
                      </span>
                      <span className="truncate">
                        {isAr ? step.titleAr : step.titleEn}
                      </span>
                    </a>
                  ))}
                </nav>

                <div className="mt-4 border-t border-slate-100 pt-3">
                  <div className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#526B84]">
                    {isAr ? "الملاحق المرجعية" : "Reference Sections"}
                  </div>
                  <div className="space-y-1">
                    {referenceLinks.map((lnk) => (
                      <a
                        key={lnk.href}
                        href={lnk.href}
                        className="block rounded-lg px-2.5 py-1.5 text-xs font-bold text-[#1D546D] transition hover:bg-slate-50 hover:text-[#0B1F35]"
                      >
                        {isAr ? lnk.ar : lnk.en}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Editorial Blog Article Stream — All 13 Steps */}
            <div className="space-y-8">
              {filteredSteps.map((step) => {
                const origIdx = INSTALL_GUIDE_STEPS.findIndex((s) => s.id === step.id);
                return (
                  <article
                    key={step.id}
                    id={step.id}
                    className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
                  >
                    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_290px] xl:items-stretch">
                      {/* Left / Reading Narrative */}
                      <div className="flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2.5 text-xs font-extrabold text-[#1D7893]">
                            <span className="font-mono text-sm font-black tabular-nums text-[#0B1F35]">
                              {step.number}
                            </span>
                            <span aria-hidden="true" className="text-slate-300">
                              ·
                            </span>
                            <span>{isAr ? step.phaseAr : step.phaseEn}</span>
                          </div>

                          <h3 className="font-display mt-2 text-xl font-black leading-snug tracking-tight text-[#0B1F35] sm:text-2xl">
                            {isAr ? step.titleAr : step.titleEn}
                          </h3>
                          <p className="mt-1 text-sm font-semibold text-[#526B84]">
                            {isAr ? step.subAr : step.subEn}
                          </p>

                          <p className="mt-4 text-sm leading-7 text-[#263F59] sm:text-[15px]">
                            {isAr ? step.summaryAr : step.summaryEn}
                          </p>

                          <ul className="mt-4 space-y-2.5">
                            {(isAr ? step.bulletsAr : step.bulletsEn).map((b, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#354E68]"
                              >
                                <CheckCircle2
                                  size={16}
                                  className="mt-1 shrink-0 text-[#1D7893]"
                                />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Structured Options Grid (Steps 5, 6, 7, 8, 12) */}
                          {step.options && step.options.length > 0 ? (
                            <div className="mt-5">
                              <div className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#526B84]">
                                {isAr
                                  ? "الخيارات المتاحة في هذه الخطوة"
                                  : "Available choices in this step"}
                              </div>
                              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                                {step.options.map((opt, idx) => (
                                  <div
                                    key={idx}
                                    className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/80 px-3 py-2 text-xs font-semibold text-[#0B1F35]"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D7893]"
                                    />
                                    <span>{isAr ? opt.ar : opt.en}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ) : null}
                        </div>

                        {/* Validation Message Note */}
                        {(isAr ? step.validationAr : step.validationEn) ? (
                          <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-3.5 text-xs font-semibold text-[#8A5A12]">
                            <AlertCircle size={14} className="shrink-0" />
                            <span>{isAr ? step.validationAr : step.validationEn}</span>
                          </div>
                        ) : null}
                      </div>

                      {/* Signature Dark-Teal Side-Guide Tip Card */}
                      <SideGuideCard
                        step={step}
                        stepIndex={origIdx >= 0 ? origIdx : 0}
                        totalSteps={INSTALL_GUIDE_STEPS.length}
                        isAr={isAr}
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* REFERENCE CHAPTER 1: 18 Categories & Sub-Categories (Steps 8 & 9)  */}
        {/* =================================================================== */}
        <section
          id="subcategories-map"
          className="mt-16 scroll-mt-24 border-t border-slate-200 pt-12"
        >
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#1D7893]">
              {isAr
                ? "مرجع الخطوتين 08 و 09 · هيكل التصنيفات"
                : "Steps 08 & 09 Reference · Category Taxonomy"}
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-black tracking-tight text-[#0B1F35] sm:text-3xl">
              {isAr
                ? "دليل الأقسام الرئيسية الـ 18 والأقسام الفرعية المرتبطة بها"
                : "Complete 18 Store Categories & Default Sub-Categories"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#354E68]">
              {isAr
                ? "عند اختيار قسم واحد أو أكثر في الخطوة 8، تعرض لك الخطوة 9 الأقسام الفرعية التابعة فقط لاختياراتك لتشكيل قوائم وفلاتر متجرك بدقة — مع إمكانية إدارتها وتحديثها من لوحة الإدارة العامة."
                : "When a merchant picks one or more categories in Step 8, Step 9 automatically displays only the matching sub-categories grouped under each parent category. Master Admin can manage and expand this table centrally."}
            </p>
          </div>

          <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORY_SUBCATEGORIES_GUIDE.map((entry, idx) => (
              <div
                key={entry.catEn}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-[#0B1F35]">
                    {isAr ? entry.catAr : entry.catEn}
                  </h3>
                  <span className="font-mono text-[11px] font-bold tabular-nums text-slate-400">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#526B84]">
                  {(isAr ? entry.subsAr : entry.subsEn).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* =================================================================== */}
        {/* REFERENCE CHAPTER 2: Full Pricing Comparison Table (Step 11)        */}
        {/* =================================================================== */}
        <section
          id="pricing-guide"
          className="mt-16 scroll-mt-24 border-t border-slate-200 pt-12"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#1D7893]">
                {isAr
                  ? "مرجع الخطوة 11 · مقارنة الباقات الكاملة"
                  : "Step 11 Reference · Complete Subscription Matrix"}
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-black tracking-tight text-[#0B1F35] sm:text-3xl">
                {isAr
                  ? "مقارنة باقات سوق بوينت: أساسي · النمو · مميز"
                  : "Souq Point Plans Comparison: Basic · Growth · Premium"}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#354E68]">
                {isAr
                  ? "تظهر هذه المقارنة الكاملة للتاجر في الخطوة 11 مباشرة من جدول الباقات القابل للتعديل من لوحة الإدارة العامة، يليها الدفع الحقيقي بالريال السعودي قبل التفعيل."
                  : "Merchants review this complete comparison table during Step 11 (loaded dynamically from the Master Admin packages table), followed by real subscription payment in SAR."}
              </p>
            </div>

            <Link
              href={`/${locale}/pricing`}
              prefetch
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-extrabold text-[#0B1F35] transition hover:bg-slate-50 lg:self-auto"
            >
              <span>{isAr ? "صفحة الأسعار الكاملة" : "Open Full Pricing Page"}</span>
              <ArrowIcon size={14} />
            </Link>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-start text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#0B1F35] text-white">
                    <th className="px-5 py-4 text-start text-xs font-extrabold uppercase tracking-wider text-white/80">
                      {isAr ? "الميزة / المجموعة" : "Feature / Group"}
                    </th>
                    <th className="w-[18%] px-4 py-4 text-center">
                      <div className="text-xs font-extrabold text-white/80">
                        {isAr ? "أساسي" : "Basic"}
                      </div>
                      <div className="mt-1 text-base font-black tabular-nums text-white">
                        {isAr ? "100 ريال" : "100 SAR"}
                        <span className="text-[11px] font-semibold text-white/70">
                          {isAr ? "/شهر" : "/mo"}
                        </span>
                      </div>
                    </th>
                    <th className="w-[18%] px-4 py-4 text-center">
                      <div className="text-xs font-extrabold text-white/80">
                        {isAr ? "النمو" : "Growth"}
                      </div>
                      <div className="mt-1 text-base font-black tabular-nums text-white">
                        {isAr ? "300 ريال" : "300 SAR"}
                        <span className="text-[11px] font-semibold text-white/70">
                          {isAr ? "/شهر" : "/mo"}
                        </span>
                      </div>
                    </th>
                    <th className="w-[22%] bg-[#0F3F47] px-4 py-4 text-center">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#ECCF91]">
                        {isAr ? "الأكثر شمولاً" : "Most comprehensive"}
                      </div>
                      <div className="mt-0.5 text-xs font-extrabold text-white">
                        {isAr ? "مميز" : "Premium"}
                      </div>
                      <div className="mt-1 text-base font-black tabular-nums text-white">
                        {isAr ? "600 ريال" : "600 SAR"}
                        <span className="text-[11px] font-semibold text-white/75">
                          {isAr ? "/شهر" : "/mo"}
                        </span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {INSTALL_GUIDE_PRICING_MATRIX.map((group) => (
                    <PricingGroupRows
                      key={group.groupEn}
                      group={group}
                      isAr={isAr}
                    />
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-slate-200 bg-slate-50 px-5 py-3 text-xs text-[#526B84]">
              {isAr
                ? "* ملاحظة: حصة رسائل واتساب في الباقة المميزة معروضة حسب المسودة المرجعية وبانتظار التأكيد النهائي من الإدارة."
                : "* Note: Premium WhatsApp messages quota reflects the source draft and awaits final confirmation."}
            </div>
          </div>
        </section>

        {/* =================================================================== */}
        {/* REFERENCE CHAPTER 3: 7-Stage Merchant Tracking Timeline (Step 13)   */}
        {/* =================================================================== */}
        <section
          id="tracking-timeline"
          className="mt-16 scroll-mt-24 border-t border-slate-200 pt-12"
        >
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#1D7893]">
              {isAr
                ? "مرجع الخطوة 13 · تتبع حالة المتجر"
                : "Step 13 Reference · Live Activation Status"}
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-black tracking-tight text-[#0B1F35] sm:text-3xl">
              {isAr
                ? "الخط الزمني لمتابعة التاجر (7 مراحل واضحة)"
                : "7-Stage Merchant Tracking Timeline"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#354E68]">
              {isAr
                ? "بعد إنهاء الخطوات، يتابع التاجر حالة طلبه بالتاريخ والوقت عبر 7 مراحل شفافة — وفي حال رفض إيصال التحويل يظهر السبب بوضوح مع رابط مباشر لإعادة الرفع."
                : "Once onboarding finishes, merchants see exact timestamps across 7 transparent stages. If a bank-transfer proof needs revision, the rejection reason appears immediately with a direct re-upload option."}
            </p>
          </div>

          <ol className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
            {MERCHANT_TRACKING_TIMELINE.map((stage, idx) => {
              const isFinal = idx === MERCHANT_TRACKING_TIMELINE.length - 1;
              return (
                <li
                  key={stage.step}
                  className={`flex flex-col justify-between rounded-xl border p-4 ${
                    isFinal
                      ? "border-[#0F3F47] bg-[#0B2E34] text-white"
                      : "border-slate-200 bg-white text-[#0B1F35]"
                  }`}
                >
                  <div>
                    <div
                      className={`font-mono text-xs font-black tabular-nums ${
                        isFinal ? "text-[#ECCF91]" : "text-[#1D7893]"
                      }`}
                    >
                      {stage.step}
                    </div>
                    <h3 className="mt-2 text-sm font-extrabold leading-snug">
                      {isAr ? stage.ar : stage.en}
                    </h3>
                  </div>
                  <p
                    className={`mt-2.5 text-xs leading-relaxed ${
                      isFinal ? "text-white/80" : "text-[#526B84]"
                    }`}
                  >
                    {isAr ? stage.descAr : stage.descEn}
                  </p>
                </li>
              );
            })}
          </ol>
        </section>

        {/* =================================================================== */}
        {/* REFERENCE CHAPTER 4: Emails, Notifications, Real Payment & Isolation*/}
        {/* =================================================================== */}
        <section
          id="platform-pillars"
          className="mt-16 scroll-mt-24 border-t border-slate-200 pt-12"
        >
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#1D7893]">
              {isAr
                ? "البنية التشغيلية والأمان · خلف الكواليس"
                : "Operations & Architecture · Under the Hood"}
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-black tracking-tight text-[#0B1F35] sm:text-3xl">
              {isAr
                ? "كيف تعمل رسائل البريد، الإشعارات، الدفع الحقيقي وعزل المتاجر"
                : "How Branded Emails, Notifications, Real Payments & Isolation Work"}
            </h2>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {PLATFORM_PILLARS_GUIDE.map((pillar) => (
              <article
                key={pillar.id}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B2E34] text-[#ECCF91]">
                  <PillarIcon id={pillar.id} />
                </div>
                <h3 className="mt-4 text-base font-black leading-snug text-[#0B1F35]">
                  {isAr ? pillar.titleAr : pillar.titleEn}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#354E68]">
                  {isAr ? pillar.bodyAr : pillar.bodyEn}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Bottom Editorial CTA Card (Strictly Navigation — Zero Install Form) */}
        <section className="mt-16 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B1F35] via-[#0F3147] to-[#0B2E34] p-7 text-white sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#ECCF91]">
                <Sparkles size={14} />
                <span>
                  {isAr ? "هل لديك استفسار حول خطوات الإعداد؟" : "Questions about any setup step?"}
                </span>
              </div>
              <h2 className="font-display mt-2 text-2xl font-black leading-tight text-white sm:text-3xl">
                {isAr
                  ? "فريق سوق بوينت يساعدك في كل خطوة نحو إطلاق متجرك"
                  : "Our team is ready to guide you through every setup step"}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                {isAr
                  ? "تواصل معنا عبر الواتساب أو البريد الإلكتروني أو المحادثة الفورية، أو استعرض تفاصيل الباقات والأسئلة الشائعة."
                  : "Reach out over WhatsApp, email, or live support chat — or review full subscription details and frequently asked questions."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/${locale}/contact`}
                prefetch
                className="inline-flex items-center gap-2 rounded-xl bg-[#E5B85B] px-5 py-3 text-sm font-extrabold text-[#0B1F35] transition hover:bg-[#ECCF91]"
              >
                <span>{isAr ? "تواصل مع الدعم" : "Contact Support"}</span>
                <ArrowIcon size={16} />
              </Link>
              <Link
                href={`/${locale}/faq`}
                prefetch
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-white/20"
              >
                <span>{isAr ? "الأسئلة الشائعة" : "Read FAQ"}</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* SuperAdmin-Only Hero, Layout & Color Editor Drawer */}
      <AnimatePresence>
        {adminMode && editorOpen ? (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditorOpen(false)}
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
                <div>
                  <h3 className="text-sm font-black">
                    {isAr ? "تخصيص دليل التثبيت" : "Customize Install Guide"}
                  </h3>
                  <p className="text-xs text-[#526B84]">
                    {isAr
                      ? "تُطبق التغييرات فوراً على الصفحة."
                      : "Changes apply live immediately."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  aria-label="Close"
                  className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-[#0B1F35]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 space-y-5 overflow-y-auto p-5">
                {/* Layout Picker */}
                <div>
                  <label className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-[#0B1F35]">
                    <LayoutGrid size={13} />
                    <span>{isAr ? "تخطيط العرض" : "Page Layout"}</span>
                  </label>
                  <div className="grid grid-cols-1 gap-2">
                    {layoutOptions.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateManagedPage("installGuide", { layout: opt.id })}
                        className={`rounded-xl border px-3.5 py-2.5 text-start text-xs font-bold transition ${
                          page.layout === opt.id
                            ? "border-[#112E4D] bg-[#112E4D] text-white"
                            : "border-slate-200 bg-white text-[#263F59] hover:bg-slate-50"
                        }`}
                      >
                        {isAr ? opt.ar : opt.en}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div className="space-y-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#354E68]">
                      {isAr ? "عنوان الهيرو" : "Hero Heading"}
                    </label>
                    <input
                      type="text"
                      value={isAr ? page.titleAr : page.titleEn}
                      onChange={(e) =>
                        updateManagedPage(
                          "installGuide",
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
                      value={isAr ? page.subtitleAr : page.subtitleEn}
                      onChange={(e) =>
                        updateManagedPage(
                          "installGuide",
                          isAr
                            ? { subtitleAr: e.target.value }
                            : { subtitleEn: e.target.value },
                        )
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#1D7893]"
                    />
                  </div>
                </div>

                {/* Hero Banner Image */}
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold text-[#0B1F35]">
                    <ImageIcon size={13} />
                    <span>{isAr ? "صورة الهيرو بانر" : "Hero Banner Image"}</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={page.heroImage}
                      onChange={(e) =>
                        updateManagedPage("installGuide", { heroImage: e.target.value })
                      }
                      placeholder="/images/souq-onboarding.webp"
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#1D7893]"
                    />
                    <input
                      ref={heroImgFileRef}
                      type="file"
                      accept="image/*"
                      onChange={handleHeroUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => heroImgFileRef.current?.click()}
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold hover:bg-slate-50"
                    >
                      <Upload size={13} />
                      <span>{isAr ? "رفع" : "Upload"}</span>
                    </button>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {CURATED_IMAGES.slice(0, 6).map((img) => (
                      <button
                        key={img.id}
                        type="button"
                        onClick={() =>
                          updateManagedPage("installGuide", { heroImage: img.src })
                        }
                        className="rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-semibold text-[#263F59] hover:border-[#1D7893] hover:text-[#0B1F35]"
                      >
                        {isAr ? img.labelAr : img.labelEn}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Page Background & Text Colors */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#354E68]">
                      {isAr ? "لون الخلفية" : "Background"}
                    </label>
                    <input
                      type="color"
                      value={page.bgColor || "#FFFFFF"}
                      onChange={(e) =>
                        updateManagedPage("installGuide", { bgColor: e.target.value })
                      }
                      className="h-10 w-full cursor-pointer rounded-xl border border-slate-300 bg-white p-1"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#354E68]">
                      {isAr ? "لون النص" : "Text Color"}
                    </label>
                    <input
                      type="color"
                      value={page.textColor || "#0B1F35"}
                      onChange={(e) =>
                        updateManagedPage("installGuide", { textColor: e.target.value })
                      }
                      className="h-10 w-full cursor-pointer rounded-xl border border-slate-300 bg-white p-1"
                    />
                  </div>
                </div>
                {/* Edit Any of the 13 Steps Live */}
                <div className="space-y-3 border-t border-slate-200 pt-4">
                  <label className="block text-xs font-extrabold text-[#1D7893]">
                    {isAr ? "تعديل نصوص الخطوات الـ 13 مباشرة" : "Edit Any of the 13 Steps Live"}
                  </label>
                  <select
                    value={activeEditStep.id}
                    onChange={(e) => setSelectedEditStepId(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold outline-none focus:border-[#1D7893]"
                  >
                    {mergedSteps.map((st) => (
                      <option key={st.id} value={st.id}>
                        {st.number} — {isAr ? st.titleAr : st.titleEn}
                      </option>
                    ))}
                  </select>
                  <div>
                    <label className="mb-1 block text-[11px] font-bold text-[#354E68]">
                      {isAr ? "عنوان الخطوة" : "Step Title"}
                    </label>
                    <input
                      type="text"
                      value={isAr ? activeEditStep.titleAr : activeEditStep.titleEn}
                      onChange={(e) =>
                        updateInstallStepOverride(
                          activeEditStep.id,
                          isAr ? { titleAr: e.target.value } : { titleEn: e.target.value },
                        )
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs outline-none focus:border-[#1D7893]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-bold text-[#354E68]">
                      {isAr ? "الوصف الفرعي" : "Step Subheading"}
                    </label>
                    <input
                      type="text"
                      value={isAr ? activeEditStep.subAr : activeEditStep.subEn}
                      onChange={(e) =>
                        updateInstallStepOverride(
                          activeEditStep.id,
                          isAr ? { subAr: e.target.value } : { subEn: e.target.value },
                        )
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs outline-none focus:border-[#1D7893]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-bold text-[#354E68]">
                      {isAr ? "شرح الخطوة" : "Step Explanation"}
                    </label>
                    <textarea
                      rows={3}
                      value={isAr ? activeEditStep.summaryAr : activeEditStep.summaryEn}
                      onChange={(e) =>
                        updateInstallStepOverride(
                          activeEditStep.id,
                          isAr ? { summaryAr: e.target.value } : { summaryEn: e.target.value },
                        )
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs outline-none focus:border-[#1D7893]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-bold text-[#354E68]">
                      {isAr ? "عنوان بطاقة الإرشاد الجانبي" : "Side Guide Heading"}
                    </label>
                    <input
                      type="text"
                      value={
                        isAr ? activeEditStep.sideGuideTitleAr : activeEditStep.sideGuideTitleEn
                      }
                      onChange={(e) =>
                        updateInstallStepOverride(
                          activeEditStep.id,
                          isAr
                            ? { sideGuideTitleAr: e.target.value }
                            : { sideGuideTitleEn: e.target.value },
                        )
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs outline-none focus:border-[#1D7893]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-bold text-[#354E68]">
                      {isAr ? "نص بطاقة الإرشاد الجانبي" : "Side Guide Tip Text"}
                    </label>
                    <textarea
                      rows={2}
                      value={
                        isAr ? activeEditStep.sideGuideTextAr : activeEditStep.sideGuideTextEn
                      }
                      onChange={(e) =>
                        updateInstallStepOverride(
                          activeEditStep.id,
                          isAr
                            ? { sideGuideTextAr: e.target.value }
                            : { sideGuideTextEn: e.target.value },
                        )
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs outline-none focus:border-[#1D7893]"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => {
                    resetManagedPage("installGuide");
                    resetInstallStepOverrides();
                    notify(
                      isAr ? "تمت استعادة الإعدادات الافتراضية" : "Reset to defaults",
                      "success",
                    );
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold text-[#354E68] hover:bg-slate-50"
                >
                  <RotateCcw size={13} />
                  <span>{isAr ? "استعادة الافتراضي" : "Reset"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="rounded-xl bg-[#112E4D] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#19406B]"
                >
                  {isAr ? "تم" : "Done"}
                </button>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function PricingGroupRows({
  group,
  isAr,
}: {
  group: (typeof INSTALL_GUIDE_PRICING_MATRIX)[number];
  isAr: boolean;
}) {
  return (
    <>
      <tr className="border-t border-slate-200 bg-slate-100/80">
        <td
          colSpan={4}
          className="px-5 py-2.5 text-xs font-black uppercase tracking-wider text-[#0B1F35]"
        >
          {isAr ? group.groupAr : group.groupEn}
        </td>
      </tr>
      {group.rows.map((row) => (
        <tr
          key={row.featureEn}
          className="border-t border-slate-100 transition hover:bg-slate-50/70"
        >
          <td className="px-5 py-3 font-semibold text-[#0B1F35]">
            {isAr ? row.featureAr : row.featureEn}
          </td>
          <td className="px-4 py-3 text-center text-xs font-semibold tabular-nums text-[#354E68]">
            {isAr ? row.basicAr : row.basicEn}
          </td>
          <td className="px-4 py-3 text-center text-xs font-semibold tabular-nums text-[#263F59]">
            {isAr ? row.growthAr : row.growthEn}
          </td>
          <td className="bg-[#0F3F47]/[0.05] px-4 py-3 text-center text-xs font-extrabold tabular-nums text-[#0B2E34]">
            {isAr ? row.premiumAr : row.premiumEn}
          </td>
        </tr>
      ))}
    </>
  );
}
