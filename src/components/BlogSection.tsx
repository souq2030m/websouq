"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpLeft,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Check,
  Clock,
  ExternalLink,
  Plus,
  Rocket,
  Trash2,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/i18n/config";
import { BUILTIN_BLOG_ARTICLES, type BlogArticle } from "@/lib/catalogData";
import { onboardingUrl } from "@/lib/env";
import { easeOutExpo } from "@/lib/motion";
import {
  CURATED_IMAGES,
  SectionIconView,
  useSectionConfig,
  useStoreCustomizer,
} from "@/lib/storeCustomizer";
import { CustomizableSection } from "./CustomizableSection";
import { ModernSweepCard } from "./MotionPrimitives";
import { SectionDecor } from "./SectionDecor";

type DisplayPost = BlogArticle & { isCustom?: boolean };

export function BlogSection({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const reduce = useReducedMotion();
  const { config, adminMode, upsertBlogPost, deleteBlogPost } = useStoreCustomizer();
  const { section, motionStyle } = useSectionConfig("blog");
  const noMotion = Boolean(reduce) || motionStyle === "minimal";
  const installHref = onboardingUrl();
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;

  const [activePost, setActivePost] = useState<DisplayPost | null>(null);
  const [writeOpen, setWriteOpen] = useState(false);

  const [titleInput, setTitleInput] = useState("");
  const [catInput, setCatInput] = useState("");
  const [excerptInput, setExcerptInput] = useState("");
  const [bodyInput, setBodyInput] = useState("");
  const [imageInput, setImageInput] = useState<string>(CURATED_IMAGES[1].src);

  const posts: DisplayPost[] = useMemo(() => {
    const liveMapped: DisplayPost[] = config.blogPosts.map((p) => ({
      id: p.id,
      slug: p.slug,
      titleAr: p.titleAr,
      titleEn: p.titleEn,
      excerptAr: p.excerptAr,
      excerptEn: p.excerptEn,
      contentAr: p.contentAr.split(/\n+/).filter((l) => l.trim().length > 0),
      contentEn: p.contentEn.split(/\n+/).filter((l) => l.trim().length > 0),
      takeawaysAr: p.takeawaysAr,
      takeawaysEn: p.takeawaysEn,
      categoryAr: p.categoryAr,
      categoryEn: p.categoryEn,
      readTimeAr: p.readTimeAr,
      readTimeEn: p.readTimeEn,
      date: p.date,
      image: p.image,
      isCustom: adminMode,
    }));
    return liveMapped.length > 0 ? liveMapped : BUILTIN_BLOG_ARTICLES;
  }, [config.blogPosts, adminMode]);

  const title =
    section.customTitle ||
    (isAr ? "المدونة وأدلة نمو التجارة الإلكترونية" : "Blog & Saudi Commerce Insights");
  const subtitle =
    section.customSubtitle ||
    (isAr
      ? "اضغط على أي مقال لقراءته بالكامل فوراً، أو أضف مقالك الجديد للمدونة بالوقت الفعلي."
      : "Click any article to open the full interactive reader immediately—or publish your own post live.");

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = titleInput.trim();
    if (!cleanTitle) return;
    const today = new Date().toISOString().slice(0, 10);
    const bodyText =
      bodyInput.trim() ||
      (isAr
        ? "مقال جديد مضاف مباشرة من أداة النشر الحية في سوق بوينت.\nيمكنك تعديل محتوى المتجر ونشر مقالات تعليمية لجذب عملائك ورفع ترتيب متجرك في محركات البحث."
        : "Published live inside Souq Point.\nShare playbooks, product launches, and merchant guides to grow organic storefront traffic.");
    const slug = `post-${Date.now()}`;
    upsertBlogPost({
      id: slug,
      slug,
      titleAr: cleanTitle,
      titleEn: cleanTitle,
      excerptAr: excerptInput.trim() || bodyText.slice(0, 110),
      excerptEn: excerptInput.trim() || bodyText.slice(0, 110),
      contentAr: bodyText,
      contentEn: bodyText,
      takeawaysAr: [
        "ابدأ بتخصيص ألوان وهوية متجرك فوراً بدون برمجة.",
        "فعّل بوابات الدفع السعودية والشحن لرفع معدل التحويل.",
      ],
      takeawaysEn: [
        "Customize colors, gradients, and layouts visually with zero code.",
        "Enable instant Saudi payments and shipping to maximize conversion.",
      ],
      categoryAr: catInput.trim() || (isAr ? "أدلة المتاجر" : "Store Guide"),
      categoryEn: catInput.trim() || "Store Guide",
      tagsAr: [catInput.trim() || "أدلة المتاجر", "سوق بوينت"],
      tagsEn: [catInput.trim() || "Store Guide", "Souq Point"],
      authorAr: "فريق تحرير سوق بوينت",
      authorEn: "Souq Point Editorial",
      readTimeAr: "3 دقائق قراءة",
      readTimeEn: "3 min read",
      date: today,
      image: imageInput,
    });
    setTitleInput("");
    setCatInput("");
    setExcerptInput("");
    setBodyInput("");
    setWriteOpen(false);
  };

  return (
    <CustomizableSection sectionId="blog" locale={locale}>
      <section
        id="blog"
        className="souq-section relative"
        style={{ background: "var(--souq-surface)" }}
      >
        <SectionDecor tone="gold" />
        <div className="souq-container relative z-[1]">
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="section-head max-w-2xl">
              <p className="souq-eyebrow flex items-center gap-2">
                <SectionIconView
                  name={section.icon}
                  size={15}
                  style={{ color: "var(--souq-gold)" }}
                />
                <span>{isAr ? "المدونة والمعرفة" : "INSIGHTS & PLAYBOOKS"}</span>
              </p>
              <h2 className="souq-title">{title}</h2>
              <p className="souq-lead">{subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
              <Link
                href={`/${locale}/blog`}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-xs font-extrabold text-[#0B1F35] transition hover:border-[color:var(--souq-primary)] hover:bg-slate-50"
              >
                <BookOpen size={15} />
                <span>{isAr ? "تصفّح كامل المدونة" : "Open Full Blog Hub"}</span>
                <ArrowIcon size={14} />
              </Link>
              {adminMode ? (
                <button
                  type="button"
                  onClick={() => setWriteOpen(true)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[color:var(--souq-primary)] px-5 py-3 text-xs font-extrabold text-white shadow-[0_14px_34px_-14px_rgba(17,46,77,0.35)] transition hover:-translate-y-0.5 hover:bg-[color:var(--souq-gold)] hover:text-[color:var(--souq-primary)]"
                >
                  <Plus size={15} />
                  <span>{isAr ? "إضافة مقال جديد" : "Add Blog Post"}</span>
                </button>
              ) : null}
            </div>
          </div>

          {section.layout === "layout3" ? (
            /* Layout 3: Horizontal Editorial Rows */
            <div className="space-y-5">
              {posts.map((post, idx) => (
                <ModernSweepCard
                  key={post.id}
                  variant={idx === 0 ? "navy" : "white"}
                  delay={idx * 0.05}
                  disabled={noMotion}
                  className="group relative grid cursor-pointer items-center gap-6 p-5 md:grid-cols-[260px_1fr]"
                >
                  {post.isCustom && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteBlogPost(post.id);
                      }}
                      aria-label={isAr ? "حذف المقال" : "Delete Post"}
                      className="absolute end-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-rose-500/90 text-white"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="h-44 w-full overflow-hidden rounded-2xl text-start"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.image}
                      alt={isAr ? post.titleAr : post.titleEn}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="text-start"
                  >
                    <div className="mb-2 flex flex-wrap items-center gap-3 text-xs font-bold">
                      <span
                        style={{
                          color:
                            idx === 0 ? "var(--souq-gold-soft)" : "var(--souq-gold)",
                        }}
                      >
                        {isAr ? post.categoryAr : post.categoryEn}
                      </span>
                      <span className={idx === 0 ? "text-white/60" : "text-[color:var(--souq-text-muted)]"}>
                        {isAr ? post.readTimeAr : post.readTimeEn}
                      </span>
                      <span className={idx === 0 ? "text-white/60" : "text-[color:var(--souq-text-muted)]"}>
                        {post.date}
                      </span>
                    </div>
                    <h3
                      className={`font-display text-xl font-black leading-snug ${
                        idx === 0 ? "text-white" : "text-[color:var(--souq-primary)]"
                      }`}
                    >
                      {isAr ? post.titleAr : post.titleEn}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        idx === 0 ? "text-white/80" : "text-[color:var(--souq-text-muted)]"
                      }`}
                    >
                      {isAr ? post.excerptAr : post.excerptEn}
                    </p>
                    <span
                      className={`mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold ${
                        idx === 0 ? "text-[color:var(--souq-accent-soft)]" : "text-[color:var(--souq-primary)]"
                      }`}
                    >
                      <BookOpen size={14} />
                      <span>{isAr ? "اقرأ المقال كاملاً" : "Read Full Article"}</span>
                      <ArrowIcon size={14} />
                    </span>
                  </button>
                </ModernSweepCard>
              ))}
            </div>
          ) : section.layout === "layout2" ? (
            /* Layout 2: Featured Hero Post + Side Grid */
            <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
              {posts[0] && (
                <ModernSweepCard
                  variant="navy"
                  delay={0}
                  disabled={noMotion}
                  className="group relative flex min-h-[440px] flex-col justify-end overflow-hidden p-0"
                >
                  <button
                    type="button"
                    onClick={() => setActivePost(posts[0])}
                    className="relative flex h-full min-h-[440px] w-full flex-col justify-end p-8 text-start"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={posts[0].image}
                      alt={isAr ? posts[0].titleAr : posts[0].titleEn}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(11,31,53,0.18) 0%, rgba(11,31,53,0.9) 100%)",
                      }}
                    />
                    <div className="relative z-[1]">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[color:var(--souq-gold-soft)]">
                        {isAr ? posts[0].categoryAr : posts[0].categoryEn} ·{" "}
                        {isAr ? posts[0].readTimeAr : posts[0].readTimeEn}
                      </span>
                      <h3 className="font-display mt-2 text-2xl font-black leading-snug text-white">
                        {isAr ? posts[0].titleAr : posts[0].titleEn}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-white/80">
                        {isAr ? posts[0].excerptAr : posts[0].excerptEn}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[color:var(--souq-gold)] px-4 py-2 text-xs font-extrabold text-[color:var(--souq-primary)]">
                        <span>{isAr ? "افتح المقال" : "Open Article"}</span>
                        <ArrowIcon size={14} />
                      </span>
                    </div>
                  </button>
                </ModernSweepCard>
              )}

              <div className="flex flex-col gap-4">
                {posts.slice(1).map((post, idx) => (
                  <ModernSweepCard
                    key={post.id}
                    variant="white"
                    delay={(idx + 1) * 0.05}
                    disabled={noMotion}
                    className="group relative p-4"
                  >
                    {post.isCustom && (
                      <button
                        type="button"
                        onClick={() => deleteBlogPost(post.id)}
                        aria-label="Delete"
                        className="absolute end-3 top-3 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-rose-500/90 text-white"
                      >
                        <Trash2 size={12} />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="grid w-full items-center gap-4 text-start sm:grid-cols-[120px_1fr]"
                    >
                      <div className="h-24 overflow-hidden rounded-xl">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={post.image}
                          alt={isAr ? post.titleAr : post.titleEn}
                          loading="eager"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div>
                        <span className="text-[11px] font-extrabold text-[color:var(--souq-gold)]">
                          {isAr ? post.categoryAr : post.categoryEn} ·{" "}
                          {isAr ? post.readTimeAr : post.readTimeEn}
                        </span>
                        <h3 className="font-display mt-1 text-base font-black leading-snug text-[color:var(--souq-primary)]">
                          {isAr ? post.titleAr : post.titleEn}
                        </h3>
                      </div>
                    </button>
                  </ModernSweepCard>
                ))}
              </div>
            </div>
          ) : (
            /* Layout 1 (Default): Clickable Hover-Reveal Image Blog Cards */
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {posts.map((post, idx) => (
                <ModernSweepCard
                  key={post.id}
                  variant="white"
                  delay={idx * 0.05}
                  disabled={noMotion}
                  className="group relative flex flex-col overflow-hidden p-0"
                >
                  {post.isCustom && (
                    <button
                      type="button"
                      onClick={() => deleteBlogPost(post.id)}
                      aria-label={isAr ? "حذف" : "Delete"}
                      className="absolute end-3 top-3 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-rose-500/95 text-white shadow-md"
                    >
                      <Trash2 size={12} />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="flex h-full flex-col text-start"
                  >
                    <div className="relative h-52 w-full overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.image}
                        alt={isAr ? post.titleAr : post.titleEn}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-108"
                      />
                      <div
                        className="absolute inset-0 opacity-75 transition-opacity duration-300 group-hover:opacity-90"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(11,31,53,0.05) 35%, rgba(11,31,53,0.82) 100%)",
                        }}
                      />
                      <span className="absolute bottom-3 start-4 rounded-xl bg-[color:var(--souq-gold)] px-2.5 py-1 text-[11px] font-extrabold text-[color:var(--souq-primary)]">
                        {isAr ? post.categoryAr : post.categoryEn}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="mb-2 flex items-center gap-3 text-[11px] font-bold text-[color:var(--souq-text-muted)]">
                          <span className="inline-flex items-center gap-1">
                            <Clock size={12} />
                            {isAr ? post.readTimeAr : post.readTimeEn}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar size={12} />
                            {post.date}
                          </span>
                        </div>

                        <h3 className="font-display text-base font-black leading-snug text-[color:var(--souq-primary)] transition-colors group-hover:text-[color:var(--souq-mid)]">
                          {isAr ? post.titleAr : post.titleEn}
                        </h3>
                        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[color:var(--souq-text-muted)]">
                          {isAr ? post.excerptAr : post.excerptEn}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between pt-2 text-xs font-extrabold text-[color:var(--souq-primary)]">
                        <span className="inline-flex items-center gap-1.5">
                          <BookOpen size={14} style={{ color: "var(--souq-gold)" }} />
                          <span>{isAr ? "اضغط لقراءة المقال" : "Read Article"}</span>
                        </span>
                        <ArrowIcon
                          size={15}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </div>
                    </div>
                  </button>
                </ModernSweepCard>
              ))}
            </div>
          )}
        </div>

        {/* Interactive Full Article Reader Modal & Publisher Modal (Portaled above navbar & mobile-scrollable) */}
        {typeof document !== "undefined"
          ? createPortal(
              <>
                <AnimatePresence>
                  {activePost && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      role="dialog"
                      aria-modal="true"
                      className="fixed inset-0 z-[220] flex items-center justify-center overflow-y-auto bg-[#081526]/75 p-3 sm:p-5 backdrop-blur-md"
                      onClick={() => setActivePost(null)}
                    >
                      <motion.article
                        initial={{ opacity: 0, scale: 0.94, y: 24 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.34, ease: easeOutExpo }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative my-auto max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white text-[color:var(--souq-primary)] shadow-[0_36px_110px_-24px_rgba(8,21,38,0.75)]"
                      >
                <div className="relative h-64 w-full overflow-hidden sm:h-72">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activePost.image}
                    alt={isAr ? activePost.titleAr : activePost.titleEn}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(11,31,53,0.2) 0%, rgba(11,31,53,0.92) 100%)",
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setActivePost(null)}
                    aria-label="Close reader"
                    className="absolute end-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[color:var(--souq-primary)] shadow-lg transition hover:bg-white"
                  >
                    <X size={18} />
                  </button>

                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <div className="mb-2 flex flex-wrap items-center gap-3 text-xs font-extrabold text-[color:var(--souq-gold-soft)]">
                      <span>{isAr ? activePost.categoryAr : activePost.categoryEn}</span>
                      <span>·</span>
                      <span>{isAr ? activePost.readTimeAr : activePost.readTimeEn}</span>
                      <span>·</span>
                      <span>{activePost.date}</span>
                    </div>
                    <h3 className="font-display text-2xl font-black leading-tight text-white sm:text-3xl">
                      {isAr ? activePost.titleAr : activePost.titleEn}
                    </h3>
                  </div>
                </div>

                <div className="space-y-5 p-6 sm:p-8">
                  <p className="rounded-2xl bg-[var(--souq-mist)] p-4 text-sm font-bold leading-relaxed text-[color:var(--souq-primary)]">
                    {isAr ? activePost.excerptAr : activePost.excerptEn}
                  </p>

                  <div className="space-y-4 text-sm leading-8 text-[color:var(--souq-text)] sm:text-base">
                    {(isAr ? activePost.contentAr : activePost.contentEn).map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>

                  {(isAr ? activePost.takeawaysAr : activePost.takeawaysEn).length > 0 && (
                    <div className="rounded-2xl bg-[color:var(--souq-primary)] p-5 text-white">
                      <p className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[color:var(--souq-gold-soft)]">
                        {isAr ? "أهم النقاط العملية" : "KEY TAKEAWAYS"}
                      </p>
                      <ul className="space-y-2.5">
                        {(isAr ? activePost.takeawaysAr : activePost.takeawaysEn).map(
                          (item, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-xs font-semibold text-white/90 sm:text-sm">
                              <Check
                                size={15}
                                className="mt-0.5 shrink-0"
                                style={{ color: "var(--souq-accent-soft)" }}
                              />
                              <span>{item}</span>
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <Link
                      href={`/${locale}/blog/${activePost.slug}`}
                      onClick={() => setActivePost(null)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--souq-mist)] px-4 py-2.5 text-xs font-extrabold text-[color:var(--souq-primary)] transition hover:bg-[color:var(--souq-accent-soft)]/35"
                    >
                      <ExternalLink size={14} />
                      <span>{isAr ? "فتح في صفحة مستقلة" : "Open Full Page View"}</span>
                    </Link>

                    <div className="flex items-center gap-2">
                      <a
                        href={installHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-gold"
                      >
                        <Rocket size={14} />
                        <span>{isAr ? "ابدأ متجرك الآن" : "Install Your Store"}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Runtime "+ Add Blog Post" Modal */}
        <AnimatePresence>
          {writeOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              role="dialog"
              aria-modal="true"
              className="fixed inset-0 z-[220] flex items-center justify-center overflow-y-auto bg-[#081526]/75 p-3 sm:p-5 backdrop-blur-sm"
              onClick={() => setWriteOpen(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 16 }}
                transition={{ duration: 0.3, ease: easeOutExpo }}
                onClick={(e) => e.stopPropagation()}
                className="my-auto max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-5 sm:p-6 text-[color:var(--souq-primary)] shadow-[0_32px_90px_-20px_rgba(8,21,38,0.65)]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[color:var(--souq-gold)]">
                      {isAr ? "النشر الفوري" : "RUNTIME BLOG PUBLISHER"}
                    </p>
                    <h3 className="font-display text-xl font-black">
                      {isAr ? "إضافة مقال جديد للمدونة" : "Publish New Blog Article"}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setWriteOpen(false)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--souq-mist)]"
                    aria-label="Close"
                  >
                    <X size={16} />
                  </button>
                </div>

                <form onSubmit={handlePublish} className="space-y-4">
                  <div>
                    <label className="mb-1 block text-xs font-extrabold">
                      {isAr ? "عنوان المقال" : "Article Headline"}
                    </label>
                    <input
                      type="text"
                      required
                      value={titleInput}
                      onChange={(e) => setTitleInput(e.target.value)}
                      placeholder={
                        isAr ? "مثال: ٥ أسرار لرفع مبيعات موسم رمضان" : "e.g., 5 Playbooks to Double Seasonal Sales"
                      }
                      className="w-full rounded-xl bg-[var(--souq-mist)] px-3.5 py-2.5 text-sm font-semibold outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs font-extrabold">
                        {isAr ? "التصنيف" : "Category"}
                      </label>
                      <input
                        type="text"
                        value={catInput}
                        onChange={(e) => setCatInput(e.target.value)}
                        placeholder={isAr ? "التسويق والنمو" : "Marketing"}
                        className="w-full rounded-xl bg-[var(--souq-mist)] px-3 py-2.5 text-xs font-bold outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-extrabold">
                        {isAr ? "مقتطف قصير" : "Short Excerpt"}
                      </label>
                      <input
                        type="text"
                        value={excerptInput}
                        onChange={(e) => setExcerptInput(e.target.value)}
                        placeholder={isAr ? "ملخص سريع للمقال..." : "Quick summary..."}
                        className="w-full rounded-xl bg-[var(--souq-mist)] px-3 py-2.5 text-xs font-semibold outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-extrabold">
                      {isAr ? "نص المقال الكامل (سطر جديد لكل فقرة)" : "Full Article Content (new line per paragraph)"}
                    </label>
                    <textarea
                      rows={4}
                      value={bodyInput}
                      onChange={(e) => setBodyInput(e.target.value)}
                      placeholder={
                        isAr ? "اكتب تفاصيل المقال هنا..." : "Write your full article paragraphs here..."
                      }
                      className="w-full rounded-xl bg-[var(--souq-mist)] px-3.5 py-2.5 text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-extrabold">
                      {isAr ? "صورة المقال" : "Cover Image"}
                    </label>
                    <div className="grid grid-cols-6 gap-2">
                      {CURATED_IMAGES.map((img) => (
                        <button
                          key={img.id}
                          type="button"
                          onClick={() => setImageInput(img.src)}
                          className={`h-11 overflow-hidden rounded-xl transition ${
                            imageInput === img.src
                              ? "ring-2 ring-[color:var(--souq-gold)] ring-offset-1"
                              : "opacity-75 hover:opacity-100"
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
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setWriteOpen(false)}
                      className="rounded-xl bg-[var(--souq-mist)] px-4 py-2.5 text-xs font-extrabold"
                    >
                      {isAr ? "إلغاء" : "Cancel"}
                    </button>
                    <button type="submit" className="btn btn-gold">
                      <Plus size={14} />
                      <span>{isAr ? "نشر المقال الآن" : "Publish Now"}</span>
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
              </>,
              document.body,
            )
          : null}
      </section>
    </CustomizableSection>
  );
}
