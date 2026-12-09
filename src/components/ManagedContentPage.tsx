"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpLeft,
  ArrowUpRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  LayoutGrid,
  List,
  Pencil,
  Plus,
  Rocket,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Truck,
  Upload,
  CreditCard,
  RefreshCw,
  X,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { onboardingUrl } from "@/lib/env";
import {
  CURATED_IMAGES,
  DEFAULT_MANAGED_PAGES,
  MANAGED_PAGE_META,
  useStoreCustomizer,
  type ManagedPageId,
  type PageContentItem,
  type PageLayoutVariant,
} from "@/lib/storeCustomizer";
import { InnerPageBanner } from "./InnerPageBanner";

function PageIcon({ pageId, size = 18 }: { pageId: ManagedPageId; size?: number }) {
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

export function ManagedContentPage({
  pageId,
  locale,
}: {
  pageId: Exclude<ManagedPageId, "blogPage">;
  locale: Locale;
}) {
  const isAr = locale === "ar";
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;
  const installHref = onboardingUrl();

  const {
    config,
    adminMode,
    notify,
    updateManagedPage,
    addManagedPageItem,
    updateManagedPageItem,
    removeManagedPageItem,
    moveManagedPageItem,
    resetManagedPage,
  } = useStoreCustomizer();

  const page = config.managedPages?.[pageId] ?? DEFAULT_MANAGED_PAGES[pageId];

  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("all");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [newTag, setNewTag] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");
  const [newHighlight, setNewHighlight] = useState("");
  const heroImgFileRef = useRef<HTMLInputElement>(null);

  const tags = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of page.items) {
      const label = (isAr ? item.tagAr : item.tagEn).trim();
      if (!label) continue;
      map.set(label, (map.get(label) ?? 0) + 1);
    }
    return Array.from(map.entries());
  }, [page.items, isAr]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return page.items.filter((item) => {
      const tag = (isAr ? item.tagAr : item.tagEn).trim();
      if (selectedTag !== "all" && tag !== selectedTag) return false;
      if (!q) return true;
      const title = (isAr ? item.titleAr : item.titleEn).toLowerCase();
      const body = (isAr ? item.bodyAr : item.bodyEn).toLowerCase();
      return title.includes(q) || body.includes(q) || tag.toLowerCase().includes(q);
    });
  }, [page.items, query, selectedTag, isAr]);

  const isExpanded = (id: string, index: number) =>
    openIds[id] !== undefined ? openIds[id] : index === 0;

  const toggleAccordion = (id: string, index: number) => {
    setOpenIds((prev) => ({ ...prev, [id]: !isExpanded(id, index) }));
  };

  const setAllAccordions = (open: boolean) => {
    const next: Record<string, boolean> = {};
    for (const it of page.items) next[it.id] = open;
    setOpenIds(next);
  };

  const handleHeroUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateManagedPage(pageId, { heroImage: reader.result });
        notify(isAr ? "تم تحديث صورة الهيرو بنجاح" : "Hero banner image updated", "success");
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim()) {
      notify(isAr ? "أدخل العنوان والمحتوى أولاً" : "Enter title and content first", "alert");
      return;
    }
    const tagVal =
      newTag.trim() ||
      (pageId === "faqPage"
        ? isAr
          ? "عام"
          : "General"
        : pageId === "installGuide"
          ? isAr
            ? `الخطوة 0${page.items.length + 1}`
            : `Step 0${page.items.length + 1}`
          : isAr
            ? "بند إضافي"
            : "Additional Clause");
    addManagedPageItem(pageId, {
      tagAr: tagVal,
      tagEn: tagVal,
      titleAr: newTitle.trim(),
      titleEn: newTitle.trim(),
      bodyAr: newBody.trim(),
      bodyEn: newBody.trim(),
      highlightAr: newHighlight.trim() || undefined,
      highlightEn: newHighlight.trim() || undefined,
    });
    setNewTag("");
    setNewTitle("");
    setNewBody("");
    setNewHighlight("");
    notify(isAr ? "تمت إضافة البند بنجاح" : "New item added live", "success");
  };

  const layoutOptions: Array<{ id: PageLayoutVariant; ar: string; en: string }> = [
    { id: "layout1", ar: "01 · فهرس جانبي + قراءة", en: "01 · Split TOC" },
    { id: "layout2", ar: "02 · شبكة بطاقات", en: "02 · Card Grid" },
    { id: "layout3", ar: "03 · أكورديون تفاعلي", en: "03 · Accordion" },
  ];

  const siblingPages = MANAGED_PAGE_META.filter((m) => m.id !== "blogPage");

  return (
    <div
      className="min-h-screen transition-colors duration-200"
      style={{
        backgroundColor:
          page.bgColor || (config.pageBgColor || config.pageBgImage ? "transparent" : "#FFFFFF"),
        color: page.textColor || "#0B1F35",
      }}
    >
      {/* Topic-Matched Hero Banner with Crisp Heading & Subheading Overlay */}
      <InnerPageBanner
        locale={locale}
        image={page.heroImage || DEFAULT_MANAGED_PAGES[pageId].heroImage}
        breadcrumbLabel={isAr ? page.titleAr : page.titleEn}
        eyebrow={isAr ? page.eyebrowAr : page.eyebrowEn}
        eyebrowIcon={<PageIcon pageId={pageId} size={15} />}
        title={isAr ? page.titleAr : page.titleEn}
        subtitle={isAr ? page.subtitleAr : page.subtitleEn}
        meta={
          <>
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={13} />
              <span>
                {isAr ? "آخر تحديث:" : "Updated:"} {page.updatedDate}
              </span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {page.items.length} {isAr ? "بند مفصّل" : "sections"}
            </span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? "متوافق مع الأنظمة السعودية" : "Saudi Commerce Compliant"}</span>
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
                isAr ? "ابحث داخل هذه الصفحة..." : "Search inside this page..."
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
                  <span>{isAr ? "تصميم الصفحة:" : "Page Design:"}</span>
                </span>
                {layoutOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      updateManagedPage(pageId, { layout: opt.id });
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
                <span>{isAr ? "تعديل محتوى الصفحة" : "Edit Page Content"}</span>
              </button>
            </div>
          ) : null
        }
      />

      {/* Sibling Policy & Guides Navigation Strip */}
      <div className="border-b border-slate-200 bg-white">
        <div className="souq-container flex items-center gap-2 overflow-x-auto py-3.5">
          {siblingPages.map((item) => {
            const active = item.id === pageId;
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
                <PageIcon pageId={item.id} size={13} />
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

      {/* Interactive Topic Filter Bar (when multiple topics exist) */}
      {tags.length > 1 ? (
        <div className="border-b border-slate-100 bg-white">
          <div className="souq-container flex flex-wrap items-center justify-between gap-3 py-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedTag("all")}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition ${
                  selectedTag === "all"
                    ? "bg-[var(--souq-primary,#112E4D)] text-white"
                    : "bg-slate-100 text-[#263F59] hover:bg-slate-200"
                }`}
              >
                {isAr ? `الكل (${page.items.length})` : `All (${page.items.length})`}
              </button>
              {tags.map(([tag, count]) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition ${
                    selectedTag === tag
                      ? "bg-[var(--souq-primary,#112E4D)] text-white"
                      : "bg-slate-100 text-[#263F59] hover:bg-slate-200"
                  }`}
                >
                  {tag} ({count})
                </button>
              ))}
            </div>

            {page.layout === "layout3" ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAllAccordions(true)}
                  className="text-xs font-bold text-[color:var(--souq-primary)] hover:underline"
                >
                  {isAr ? "فتح الكل" : "Expand All"}
                </button>
                <span className="text-slate-300">/</span>
                <button
                  type="button"
                  onClick={() => setAllAccordions(false)}
                  className="text-xs font-bold text-[#526C86] hover:underline"
                >
                  {isAr ? "طي الكل" : "Collapse All"}
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Main Content Body (3 Live Designs) */}
      <main className="bg-white py-12 md:py-16">
        <div className="souq-container">
          {filteredItems.length === 0 ? (
            <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-slate-50/60 p-10 text-center">
              <p className="font-display text-lg font-extrabold text-[#0B1F35]">
                {isAr ? "لا توجد نتائج مطابقة لبحثك" : "No matching sections found"}
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedTag("all");
                }}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[var(--souq-primary,#112E4D)] px-4 py-2 text-xs font-bold text-white"
              >
                <RotateCcw size={13} />
                <span>{isAr ? "إظهار جميع البنود" : "Show All Sections"}</span>
              </button>
            </div>
          ) : page.layout === "layout2" ? (
            /* DESIGN 02: Structured 2-Column Editorial Card Grid */
            <div className="grid gap-6 md:grid-cols-2">
              {filteredItems.map((item, idx) => (
                <article
                  key={item.id}
                  id={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 transition hover:border-[color:var(--souq-primary)]/35"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-bold text-[#526C86] tabular-nums">
                        {String(idx + 1).padStart(2, "0")}.{" "}
                        {isAr ? item.tagAr : item.tagEn}
                      </span>
                      {adminMode ? (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingItemId(item.id);
                            setEditorOpen(true);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-[#0B1F35] hover:bg-[color:var(--souq-primary)] hover:text-white"
                        >
                          <Pencil size={11} />
                          <span>{isAr ? "تعديل" : "Edit"}</span>
                        </button>
                      ) : null}
                    </div>

                    <h2 className="font-display mt-3 text-xl font-black leading-snug text-[#0B1F35]">
                      {isAr ? item.titleAr : item.titleEn}
                    </h2>

                    <p className="mt-3 text-[15px] leading-[1.75] text-[#263F59]">
                      {isAr ? item.bodyAr : item.bodyEn}
                    </p>
                  </div>

                  {(isAr ? item.highlightAr : item.highlightEn) ? (
                    <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-slate-50 p-3.5 text-xs font-bold text-[#0B1F35]">
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0"
                        style={{ color: "var(--souq-gold)" }}
                      />
                      <span>{isAr ? item.highlightAr : item.highlightEn}</span>
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          ) : page.layout === "layout3" ? (
            /* DESIGN 03: Executive Centered Accordion Reader */
            <div className="mx-auto max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
              {filteredItems.map((item, idx) => {
                const open = isExpanded(item.id, idx);
                return (
                  <div key={item.id} id={item.id} className="py-5">
                    <button
                      type="button"
                      onClick={() => toggleAccordion(item.id, idx)}
                      aria-expanded={open}
                      className="flex w-full items-start justify-between gap-4 text-start"
                    >
                      <div>
                        <p className="text-xs font-bold text-[#526C86] tabular-nums">
                          {String(idx + 1).padStart(2, "0")}.{" "}
                          {isAr ? item.tagAr : item.tagEn}
                        </p>
                        <h2 className="font-display mt-1 text-lg font-black text-[#0B1F35] sm:text-xl">
                          {isAr ? item.titleAr : item.titleEn}
                        </h2>
                      </div>
                      <span
                        className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-[#0B1F35] transition-transform duration-200 ${
                          open ? "rotate-180 bg-[var(--souq-primary,#112E4D)] text-white" : "bg-white"
                        }`}
                      >
                        <ChevronDown size={16} />
                      </span>
                    </button>

                    {open ? (
                      <div className="mt-4 space-y-3 pe-2 text-[15px] leading-[1.8] text-[#263F59]">
                        <p>{isAr ? item.bodyAr : item.bodyEn}</p>
                        {(isAr ? item.highlightAr : item.highlightEn) ? (
                          <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3.5 text-xs font-bold text-[#0B1F35]">
                            <CheckCircle2
                              size={15}
                              className="mt-0.5 shrink-0"
                              style={{ color: "var(--souq-gold)" }}
                            />
                            <span>{isAr ? item.highlightAr : item.highlightEn}</span>
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          ) : (
            /* DESIGN 01 (DEFAULT): Editorial Split with Sticky Table of Contents */
            <div className="grid gap-10 lg:grid-cols-[270px_1fr] lg:items-start">
              {/* Sticky TOC Sidebar */}
              <aside className="hidden rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-28 lg:block">
                <p className="text-xs font-extrabold text-[#0B1F35]">
                  {isAr ? "فهرس المحتويات" : "On This Page"}
                </p>
                <ol className="mt-4 space-y-2">
                  {filteredItems.map((item, idx) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="flex items-start gap-2 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#263F59] transition hover:bg-slate-50 hover:text-[#0B1F35]"
                      >
                        <span className="shrink-0 font-mono text-[11px] font-bold text-[color:var(--souq-gold)] tabular-nums">
                          {String(idx + 1).padStart(2, "0")}.
                        </span>
                        <span className="line-clamp-2">
                          {isAr ? item.titleAr : item.titleEn}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </aside>

              {/* Main Reading Stream */}
              <div className="divide-y divide-slate-200">
                {filteredItems.map((item, idx) => (
                  <article
                    key={item.id}
                    id={item.id}
                    className="scroll-mt-28 py-8 first:pt-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-bold text-[#526C86] tabular-nums">
                        <span>{String(idx + 1).padStart(2, "0")}.</span>{" "}
                        <span>{isAr ? item.tagAr : item.tagEn}</span>
                      </p>
                      {adminMode ? (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingItemId(item.id);
                            setEditorOpen(true);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-[#0B1F35] hover:bg-slate-100"
                        >
                          <Pencil size={11} />
                          <span>{isAr ? "تعديل البند" : "Edit Section"}</span>
                        </button>
                      ) : null}
                    </div>

                    <h2 className="font-display mt-2.5 text-2xl font-black leading-snug text-[#0B1F35]">
                      {isAr ? item.titleAr : item.titleEn}
                    </h2>

                    <p className="mt-3 max-w-[72ch] text-[15.5px] leading-[1.85] text-[#263F59]">
                      {isAr ? item.bodyAr : item.bodyEn}
                    </p>

                    {(isAr ? item.highlightAr : item.highlightEn) ? (
                      <div className="mt-5 flex max-w-[72ch] items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3.5 text-sm font-bold text-[#0B1F35]">
                        <CheckCircle2
                          size={17}
                          className="mt-0.5 shrink-0"
                          style={{ color: "var(--souq-gold)" }}
                        />
                        <span>{isAr ? item.highlightAr : item.highlightEn}</span>
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Conversion CTA Card */}
          <section className="mt-16 rounded-3xl bg-[var(--souq-primary,#112E4D)] p-8 text-white sm:p-12">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl font-black text-white sm:text-3xl">
                  {isAr ? page.ctaTitleAr : page.ctaTitleEn}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
                  {isAr ? page.ctaBodyAr : page.ctaBodyEn}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={installHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold btn-shine inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span>{isAr ? "تثبيت متجرك الآن" : "Install Your Store"}</span>
                  <ArrowIcon size={15} />
                </a>
                <Link
                  href={`/${locale}/contact`}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/25 px-5 py-3 text-xs font-extrabold text-white transition hover:bg-white/10"
                >
                  <span>{isAr ? "تواصل مع الدعم" : "Contact Support"}</span>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* SuperAdmin Live Page Content & Design Drawer */}
      <AnimatePresence>
        {adminMode && editorOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99] flex justify-end bg-[#081526]/65 backdrop-blur-xs"
            onClick={() => setEditorOpen(false)}
          >
            <motion.aside
              initial={{ x: isAr ? -420 : 420 }}
              animate={{ x: 0 }}
              exit={{ x: isAr ? -420 : 420 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-lg flex-col bg-white text-[#0B1F35] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <div>
                  <p className="text-[11px] font-extrabold text-[color:var(--souq-gold)]">
                    {isAr ? "محرر الصفحة المباشر" : "Live Page Editor"}
                  </p>
                  <h3 className="font-display text-base font-black text-[#0B1F35]">
                    {isAr ? page.titleAr : page.titleEn}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      resetManagedPage(pageId);
                      setEditingItemId(null);
                      notify(isAr ? "تمت استعادة الصفحة للوضع الافتراضي" : "Page reset to default", "info");
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1.5 text-[11px] font-bold text-rose-700 hover:bg-rose-50"
                  >
                    <RotateCcw size={12} />
                    <span>{isAr ? "استعادة" : "Reset"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditorOpen(false)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[#0B1F35] hover:bg-slate-200"
                    aria-label="Close"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="flex-1 space-y-5 overflow-y-auto p-5">
                {/* Layout Selector */}
                <div className="space-y-2 rounded-2xl border border-slate-200 p-4">
                  <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#0B1F35]">
                    <LayoutGrid size={14} />
                    <span>{isAr ? "اختر تصميم الصفحة (3 تصاميم)" : "Select Page Layout (3 Designs)"}</span>
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {layoutOptions.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateManagedPage(pageId, { layout: opt.id })}
                        className={`rounded-xl px-2.5 py-2 text-[11px] font-extrabold transition ${
                          page.layout === opt.id
                            ? "bg-[var(--souq-primary,#112E4D)] text-white"
                            : "bg-slate-100 text-[#0B1F35] hover:bg-slate-200"
                        }`}
                      >
                        {isAr ? opt.ar : opt.en}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Hero Banner Settings */}
                <div className="space-y-3 rounded-2xl border border-slate-200 p-4">
                  <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#0B1F35]">
                    <Sparkles size={14} />
                    <span>{isAr ? "تعديل الهيرو بانر" : "Hero Banner Content"}</span>
                  </p>

                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold text-[#526C86]">
                      {isAr ? "الشريط العلوي (Eyebrow)" : "Eyebrow"}
                    </label>
                    <input
                      type="text"
                      value={isAr ? page.eyebrowAr : page.eyebrowEn}
                      onChange={(e) =>
                        updateManagedPage(
                          pageId,
                          isAr ? { eyebrowAr: e.target.value } : { eyebrowEn: e.target.value },
                        )
                      }
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold outline-none focus:border-[color:var(--souq-primary)]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold text-[#526C86]">
                      {isAr ? "عنوان الصفحة الرئيسي" : "Hero Headline"}
                    </label>
                    <input
                      type="text"
                      value={isAr ? page.titleAr : page.titleEn}
                      onChange={(e) =>
                        updateManagedPage(
                          pageId,
                          isAr ? { titleAr: e.target.value } : { titleEn: e.target.value },
                        )
                      }
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold outline-none focus:border-[color:var(--souq-primary)]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold text-[#526C86]">
                      {isAr ? "الوصف التعريفي" : "Hero Subtitle"}
                    </label>
                    <textarea
                      rows={2}
                      value={isAr ? page.subtitleAr : page.subtitleEn}
                      onChange={(e) =>
                        updateManagedPage(
                          pageId,
                          isAr ? { subtitleAr: e.target.value } : { subtitleEn: e.target.value },
                        )
                      }
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-[color:var(--souq-primary)]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="mb-1 block text-[11px] font-bold text-[#526C86]">
                        {isAr ? "تاريخ آخر تحديث" : "Updated Date"}
                      </label>
                      <input
                        type="date"
                        value={page.updatedDate}
                        onChange={(e) =>
                          updateManagedPage(pageId, { updatedDate: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-bold text-[#526C86]">
                        {isAr ? "صورة بانر الهيرو" : "Hero Image"}
                      </label>
                      <button
                        type="button"
                        onClick={() => heroImgFileRef.current?.click()}
                        className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#0B1F35] hover:bg-slate-100"
                      >
                        <Upload size={12} />
                        <span>{isAr ? "رفع صورة" : "Upload"}</span>
                      </button>
                      <input
                        ref={heroImgFileRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleHeroUpload}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-6 gap-1.5">
                    {CURATED_IMAGES.map((img) => (
                      <button
                        key={img.id}
                        type="button"
                        onClick={() => updateManagedPage(pageId, { heroImage: img.src })}
                        className={`aspect-square overflow-hidden rounded-lg border-2 ${
                          page.heroImage === img.src
                            ? "border-[color:var(--souq-gold)]"
                            : "border-transparent"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img.src}
                          alt={img.labelEn}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>

                  {/* Page Background & Text Colors */}
                  <div className="grid grid-cols-2 gap-2 border-t border-slate-200 pt-3">
                    <label className="space-y-1">
                      <span className="block text-[11px] font-bold text-[#526C86]">
                        {isAr ? "لون خلفية الصفحة (BG)" : "Page Background"}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={page.bgColor || "#FFFFFF"}
                          onChange={(e) =>
                            updateManagedPage(pageId, { bgColor: e.target.value })
                          }
                          className="h-8 w-10 cursor-pointer rounded-lg border border-slate-200"
                        />
                        <button
                          type="button"
                          onClick={() => updateManagedPage(pageId, { bgColor: "" })}
                          className="rounded-lg border border-slate-200 px-2 py-1 text-[10px] font-bold text-[#526C86] hover:bg-slate-100"
                        >
                          {isAr ? "أبيض" : "Reset"}
                        </button>
                      </div>
                    </label>
                    <label className="space-y-1">
                      <span className="block text-[11px] font-bold text-[#526C86]">
                        {isAr ? "لون النص (Text)" : "Page Text Color"}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={page.textColor || "#0B1F35"}
                          onChange={(e) =>
                            updateManagedPage(pageId, { textColor: e.target.value })
                          }
                          className="h-8 w-10 cursor-pointer rounded-lg border border-slate-200"
                        />
                        <button
                          type="button"
                          onClick={() => updateManagedPage(pageId, { textColor: "" })}
                          className="rounded-lg border border-slate-200 px-2 py-1 text-[10px] font-bold text-[#526C86] hover:bg-slate-100"
                        >
                          {isAr ? "داكن" : "Reset"}
                        </button>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Sections / Clauses CRUD */}
                <div className="space-y-3 rounded-2xl border border-slate-200 p-4">
                  <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#0B1F35]">
                    <List size={14} />
                    <span>
                      {isAr
                        ? `تعديل وترتيب البنود (${page.items.length})`
                        : `Edit & Reorder Sections (${page.items.length})`}
                    </span>
                  </p>

                  <div className="space-y-2.5">
                    {page.items.map((item: PageContentItem, idx: number) => {
                      const isEditing = editingItemId === item.id;
                      return (
                        <div
                          key={item.id}
                          className="rounded-xl border border-slate-200 bg-slate-50/70 p-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setEditingItemId(isEditing ? null : item.id)
                              }
                              className="flex-1 truncate text-start text-xs font-extrabold text-[#0B1F35]"
                            >
                              {String(idx + 1).padStart(2, "0")}.{" "}
                              {isAr ? item.titleAr : item.titleEn}
                            </button>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => moveManagedPageItem(pageId, item.id, "up")}
                                disabled={idx === 0}
                                className="rounded p-1 text-slate-600 hover:bg-slate-200 disabled:opacity-30"
                                aria-label="Move up"
                              >
                                <ArrowUp size={12} />
                              </button>
                              <button
                                type="button"
                                onClick={() => moveManagedPageItem(pageId, item.id, "down")}
                                disabled={idx === page.items.length - 1}
                                className="rounded p-1 text-slate-600 hover:bg-slate-200 disabled:opacity-30"
                                aria-label="Move down"
                              >
                                <ArrowDown size={12} />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setEditingItemId(isEditing ? null : item.id)
                                }
                                className="rounded p-1 text-[#0B1F35] hover:bg-slate-200"
                                aria-label="Edit"
                              >
                                <Pencil size={12} />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  removeManagedPageItem(pageId, item.id);
                                  notify(isAr ? "تم حذف البند" : "Section removed", "info");
                                }}
                                className="rounded p-1 text-rose-600 hover:bg-rose-50"
                                aria-label="Delete"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>

                          {isEditing ? (
                            <div className="mt-3 space-y-2 border-t border-slate-200 pt-3">
                              <input
                                type="text"
                                value={isAr ? item.tagAr : item.tagEn}
                                onChange={(e) =>
                                  updateManagedPageItem(
                                    pageId,
                                    item.id,
                                    isAr ? { tagAr: e.target.value } : { tagEn: e.target.value },
                                  )
                                }
                                placeholder={isAr ? "التصنيف / الوسم" : "Topic / Tag"}
                                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold outline-none"
                              />
                              <input
                                type="text"
                                value={isAr ? item.titleAr : item.titleEn}
                                onChange={(e) =>
                                  updateManagedPageItem(
                                    pageId,
                                    item.id,
                                    isAr
                                      ? { titleAr: e.target.value }
                                      : { titleEn: e.target.value },
                                  )
                                }
                                placeholder={isAr ? "العنوان" : "Title"}
                                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold outline-none"
                              />
                              <textarea
                                rows={3}
                                value={isAr ? item.bodyAr : item.bodyEn}
                                onChange={(e) =>
                                  updateManagedPageItem(
                                    pageId,
                                    item.id,
                                    isAr ? { bodyAr: e.target.value } : { bodyEn: e.target.value },
                                  )
                                }
                                placeholder={isAr ? "النص الكامل..." : "Full content..."}
                                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs outline-none"
                              />
                              <input
                                type="text"
                                value={(isAr ? item.highlightAr : item.highlightEn) || ""}
                                onChange={(e) =>
                                  updateManagedPageItem(
                                    pageId,
                                    item.id,
                                    isAr
                                      ? { highlightAr: e.target.value }
                                      : { highlightEn: e.target.value },
                                  )
                                }
                                placeholder={
                                  isAr ? "ملاحظة بارزة (اختياري)" : "Highlight callout (optional)"
                                }
                                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs outline-none"
                              />
                            </div>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>

                  {/* Add New Clause / Step / FAQ */}
                  <form
                    onSubmit={handleAddItem}
                    className="space-y-2 rounded-xl border border-dashed border-slate-300 bg-white p-3"
                  >
                    <p className="text-[11px] font-extrabold text-[#0B1F35]">
                      {isAr ? "+ إضافة بند جديد فوراً" : "+ Add New Section Live"}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        placeholder={isAr ? "التصنيف / الخطوة" : "Topic / Step"}
                        className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none"
                      />
                      <input
                        type="text"
                        value={newHighlight}
                        onChange={(e) => setNewHighlight(e.target.value)}
                        placeholder={isAr ? "ملاحظة بارزة (اختياري)" : "Highlight (opt)"}
                        className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none"
                      />
                    </div>
                    <input
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder={isAr ? "عنوان البند أو السؤال..." : "Section title or question..."}
                      className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold outline-none"
                    />
                    <textarea
                      rows={2}
                      value={newBody}
                      onChange={(e) => setNewBody(e.target.value)}
                      placeholder={isAr ? "نص البند أو الإجابة..." : "Section body or answer..."}
                      className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--souq-primary,#112E4D)] py-2 text-xs font-extrabold text-white transition hover:opacity-95"
                    >
                      <Plus size={13} />
                      <span>{isAr ? "إضافة وتحديث فوري" : "Add Section Live"}</span>
                    </button>
                  </form>
                </div>

                {/* Hero URL manual override */}
                <div className="space-y-2 rounded-2xl border border-slate-200 p-4">
                  <label className="flex items-center gap-1.5 text-xs font-extrabold text-[#0B1F35]">
                    <ImageIcon size={13} />
                    <span>{isAr ? "رابط صورة الهيرو المباشر" : "Hero Banner Image URL"}</span>
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={page.heroImage}
                    onChange={(e) => updateManagedPage(pageId, { heroImage: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none"
                  />
                </div>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
