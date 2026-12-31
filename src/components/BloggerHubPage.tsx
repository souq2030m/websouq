"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  Archive,
  ArrowUpLeft,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  FolderOpen,
  LayoutGrid,
  Pencil,
  Plus,
  Rocket,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Tag,
  Trash2,
  Upload,
  User,
  X,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { onboardingUrl } from "@/lib/env";
import {
  CURATED_IMAGES,
  DEFAULT_MANAGED_PAGES,
  useStoreCustomizer,
  type EditableBlogPost,
  type PageLayoutVariant,
} from "@/lib/storeCustomizer";
import { InnerPageBanner } from "./InnerPageBanner";

function createBlankPost(isAr: boolean): EditableBlogPost {
  const today = new Date().toISOString().slice(0, 10);
  return {
    id: "",
    slug: "",
    titleAr: "",
    titleEn: "",
    excerptAr: "",
    excerptEn: "",
    contentAr: "",
    contentEn: "",
    takeawaysAr: [],
    takeawaysEn: [],
    categoryAr: isAr ? "أدلة المتاجر" : "Store Guides",
    categoryEn: "Store Guides",
    tagsAr: ["التجارة الإلكترونية", "سوق بوينت"],
    tagsEn: ["Saudi Commerce", "Souq Point"],
    authorAr: "فريق تحرير سوق بوينت",
    authorEn: "Souq Point Editorial",
    readTimeAr: "4 دقائق قراءة",
    readTimeEn: "4 min read",
    date: today,
    image: CURATED_IMAGES[0].src,
    featured: false,
  };
}

export function BloggerHubPage({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;
  const installHref = onboardingUrl();

  const {
    config,
    adminMode,
    notify,
    updateManagedPage,
    resetManagedPage,
    upsertBlogPost,
    deleteBlogPost,
    resetBlogPosts,
  } = useStoreCustomizer();

  const page = config.managedPages?.blogPage ?? DEFAULT_MANAGED_PAGES.blogPage;
  const posts = config.blogPosts;

  const [search, setSearch] = useState("");
  const [selectedLabel, setSelectedLabel] = useState("all");
  const [selectedArchive, setSelectedArchive] = useState("all");
  const [heroEditorOpen, setHeroEditorOpen] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);
  const [draft, setDraft] = useState<EditableBlogPost>(() => createBlankPost(isAr));
  const [tagsRaw, setTagsRaw] = useState("");
  const [takeawaysRaw, setTakeawaysRaw] = useState("");
  const postImgFileRef = useRef<HTMLInputElement>(null);
  const heroImgFileRef = useRef<HTMLInputElement>(null);

  // Compute Blogger-style Labels (Categories + Tag counts)
  const labelCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of posts) {
      const cat = (isAr ? p.categoryAr : p.categoryEn).trim();
      if (cat) map.set(cat, (map.get(cat) ?? 0) + 1);
    }
    return Array.from(map.entries());
  }, [posts, isAr]);

  // Compute Blogger-style Monthly Archive (YYYY-MM)
  const archiveCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of posts) {
      const ym = (p.date || "2026-01").slice(0, 7);
      map.set(ym, (map.get(ym) ?? 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((p) => {
      const cat = (isAr ? p.categoryAr : p.categoryEn).trim();
      const ym = (p.date || "").slice(0, 7);
      if (selectedLabel !== "all" && cat !== selectedLabel) return false;
      if (selectedArchive !== "all" && ym !== selectedArchive) return false;
      if (!q) return true;
      const title = (isAr ? p.titleAr : p.titleEn).toLowerCase();
      const excerpt = (isAr ? p.excerptAr : p.excerptEn).toLowerCase();
      const body = (isAr ? p.contentAr : p.contentEn).toLowerCase();
      const tagStr = (isAr ? p.tagsAr : p.tagsEn).join(" ").toLowerCase();
      return (
        title.includes(q) ||
        excerpt.includes(q) ||
        body.includes(q) ||
        cat.toLowerCase().includes(q) ||
        tagStr.includes(q)
      );
    });
  }, [posts, search, selectedLabel, selectedArchive, isAr]);

  const featuredPost = filteredPosts.find((p) => p.featured) ?? filteredPosts[0];
  const recentPosts = posts.slice(0, 4);

  const openNewComposer = () => {
    const blank = createBlankPost(isAr);
    setDraft(blank);
    setTagsRaw((isAr ? blank.tagsAr : blank.tagsEn).join(", "));
    setTakeawaysRaw("");
    setComposerOpen(true);
  };

  const openEditComposer = (post: EditableBlogPost) => {
    setDraft({ ...post });
    setTagsRaw((isAr ? post.tagsAr : post.tagsEn).join(", "));
    setTakeawaysRaw((isAr ? post.takeawaysAr : post.takeawaysEn).join("\n"));
    setComposerOpen(true);
  };

  const handleSavePost = (e: React.FormEvent) => {
    e.preventDefault();
    const titleText = (isAr ? draft.titleAr : draft.titleEn).trim();
    if (!titleText) {
      notify(isAr ? "أدخل عنوان المقال أولاً" : "Enter article title first", "alert");
      return;
    }
    const parsedTags = tagsRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const parsedTakeaways = takeawaysRaw
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: EditableBlogPost = {
      ...draft,
      id: draft.id || `post_${Date.now()}`,
      slug:
        draft.slug.trim() ||
        (draft.titleEn || draft.titleAr)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "") ||
        `post-${Date.now()}`,
      titleAr: draft.titleAr.trim() || draft.titleEn.trim(),
      titleEn: draft.titleEn.trim() || draft.titleAr.trim(),
      excerptAr:
        draft.excerptAr.trim() ||
        draft.excerptEn.trim() ||
        (draft.contentAr || draft.contentEn).slice(0, 140),
      excerptEn:
        draft.excerptEn.trim() ||
        draft.excerptAr.trim() ||
        (draft.contentEn || draft.contentAr).slice(0, 140),
      contentAr: draft.contentAr.trim() || draft.contentEn.trim(),
      contentEn: draft.contentEn.trim() || draft.contentAr.trim(),
      categoryAr: draft.categoryAr.trim() || draft.categoryEn.trim() || "أدلة المتاجر",
      categoryEn: draft.categoryEn.trim() || draft.categoryAr.trim() || "Store Guides",
      tagsAr: parsedTags.length > 0 ? parsedTags : draft.tagsAr,
      tagsEn: parsedTags.length > 0 ? parsedTags : draft.tagsEn,
      takeawaysAr: parsedTakeaways.length > 0 ? parsedTakeaways : draft.takeawaysAr,
      takeawaysEn: parsedTakeaways.length > 0 ? parsedTakeaways : draft.takeawaysEn,
    };

    upsertBlogPost(payload);
    setComposerOpen(false);
    notify(
      draft.id
        ? isAr
          ? "تم تحديث المقال فوراً"
          : "Post updated live"
        : isAr
          ? "تم نشر المقال الجديد في المدونة"
          : "New blog post published live",
      "success",
    );
  };

  const handleImageFile = (
    e: React.ChangeEvent<HTMLInputElement>,
    onDone: (dataUrl: string) => void,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") onDone(reader.result);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const layoutOptions: Array<{ id: PageLayoutVariant; ar: string; en: string }> = [
    { id: "layout1", ar: "01 · بلوجر كلاسيك + شريط جانبي", en: "01 · Classic Blogspot" },
    { id: "layout2", ar: "02 · شبكة مجلة", en: "02 · Magazine Grid" },
    { id: "layout3", ar: "03 · قراءة سريعة", en: "03 · Minimal Reader" },
  ];

  const formatArchiveMonth = (ym: string) => {
    const [y, m] = ym.split("-");
    const monthsAr = [
      "يناير",
      "فبراير",
      "مارس",
      "أبريل",
      "مايو",
      "يونيو",
      "يوليو",
      "أغسطس",
      "سبتمبر",
      "أكتوبر",
      "نوفمبر",
      "ديسمبر",
    ];
    const monthsEn = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const idx = Math.max(0, Math.min(11, Number(m) - 1));
    return `${isAr ? monthsAr[idx] : monthsEn[idx]} ${y}`;
  };

  return (
    <div
      className="min-h-screen transition-colors duration-200"
      style={{
        backgroundColor:
          page.bgColor || (config.pageBgColor || config.pageBgImage ? "transparent" : "#FFFFFF"),
        color: page.textColor || "#0B1F35",
      }}
    >
      {/* Editorial Blog Hero Banner with Heading & Subheading Overlay */}
      <InnerPageBanner
        locale={locale}
        image={page.heroImage || "/images/banners/banner-blog-editorial.webp"}
        breadcrumbLabel={isAr ? "المدونة" : "Blog"}
        eyebrow={isAr ? page.eyebrowAr : page.eyebrowEn}
        eyebrowIcon={<BookOpen size={15} />}
        title={isAr ? page.titleAr : page.titleEn}
        subtitle={isAr ? page.subtitleAr : page.subtitleEn}
        meta={
          <div className="flex flex-wrap items-center gap-3 tabular-nums">
            <span>
              {posts.length} {isAr ? "مقال منشور" : "published posts"}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {labelCounts.length} {isAr ? "تصنيف رئيسي" : "topics"}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {isAr ? "تحديث مستمر" : "Updated"} {page.updatedDate}
            </span>
          </div>
        }
        rightSlot={
          <div className="relative">
            <Search
              size={16}
              className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-white/70"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isAr ? "ابحث في مقالات المدونة..." : "Search blog posts & labels..."}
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
                  <span>{isAr ? "نمط المدونة:" : "Blog Design:"}</span>
                </span>
                {layoutOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      updateManagedPage("blogPage", { layout: opt.id });
                      notify(isAr ? `تم تفعيل ${opt.ar}` : `Switched to ${opt.en}`, "success");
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

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={openNewComposer}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[color:var(--souq-gold)] px-4 py-2 text-xs font-extrabold text-[#0B1F35] transition hover:brightness-105"
                >
                  <Plus size={14} />
                  <span>{isAr ? "نشر مقال جديد" : "New Blog Post"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setHeroEditorOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-extrabold text-[#0B1F35] transition hover:bg-slate-100"
                >
                  <Pencil size={13} />
                  <span>{isAr ? "تعديل الهيرو" : "Edit Hero"}</span>
                </button>
              </div>
            </div>
          ) : null
        }
      />

      {/* Interactive Labels Bar (All / Categories) */}
      <div className="border-b border-slate-200 bg-white">
        <div className="souq-container flex flex-wrap items-center justify-between gap-3 py-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSelectedLabel("all");
                setSelectedArchive("all");
              }}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition ${
                selectedLabel === "all" && selectedArchive === "all"
                  ? "bg-[var(--souq-primary,#112E4D)] text-white"
                  : "bg-slate-100 text-[#263F59] hover:bg-slate-200"
              }`}
            >
              {isAr ? `جميع المقالات (${posts.length})` : `All Posts (${posts.length})`}
            </button>
            {labelCounts.map(([label, count]) => (
              <button
                key={label}
                type="button"
                onClick={() => setSelectedLabel(label)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition ${
                  selectedLabel === label
                    ? "bg-[var(--souq-primary,#112E4D)] text-white"
                    : "bg-slate-100 text-[#263F59] hover:bg-slate-200"
                }`}
              >
                {label} ({count})
              </button>
            ))}
          </div>

          {selectedArchive !== "all" ? (
            <button
              type="button"
              onClick={() => setSelectedArchive("all")}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 hover:underline"
            >
              <X size={13} />
              <span>
                {isAr ? "أرشيف:" : "Archive:"} {formatArchiveMonth(selectedArchive)}
              </span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Main Content Area (3 Blogspot Designs) */}
      <main className="bg-white py-12 md:py-16">
        <div className="souq-container">
          {filteredPosts.length === 0 ? (
            <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-slate-50/70 p-10 text-center">
              <p className="font-display text-lg font-extrabold text-[#0B1F35]">
                {isAr ? "لا توجد مقالات تطابق خيارات الفلترة" : "No blog posts match your filter"}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedLabel("all");
                  setSelectedArchive("all");
                }}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[var(--souq-primary,#112E4D)] px-4 py-2 text-xs font-bold text-white"
              >
                <RotateCcw size={13} />
                <span>{isAr ? "عرض كل المقالات" : "Show All Posts"}</span>
              </button>
            </div>
          ) : page.layout === "layout2" ? (
            /* DESIGN 02: Editorial Magazine Grid (Featured + 3-Col Grid) */
            <div className="space-y-10">
              {featuredPost ? (
                <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white lg:grid-cols-[1.15fr_1fr] lg:items-stretch">
                  <Link
                    href={`/${locale}/blog/${featuredPost.slug}`}
                    className="relative block min-h-[280px] overflow-hidden"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={featuredPost.image}
                      alt={isAr ? featuredPost.titleAr : featuredPost.titleEn}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-col justify-between p-7 sm:p-9">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#526C86]">
                        <span className="text-[color:var(--souq-gold)]">
                          {isAr ? featuredPost.categoryAr : featuredPost.categoryEn}
                        </span>
                        <span aria-hidden>·</span>
                        <span>{featuredPost.date}</span>
                        <span aria-hidden>·</span>
                        <span>{isAr ? featuredPost.readTimeAr : featuredPost.readTimeEn}</span>
                      </div>
                      <Link href={`/${locale}/blog/${featuredPost.slug}`}>
                        <h2 className="font-display mt-3 text-2xl font-black leading-snug text-[#0B1F35] hover:text-[color:var(--souq-mid)] sm:text-3xl">
                          {isAr ? featuredPost.titleAr : featuredPost.titleEn}
                        </h2>
                      </Link>
                      <p className="mt-3 text-[15px] leading-relaxed text-[#263F59]">
                        {isAr ? featuredPost.excerptAr : featuredPost.excerptEn}
                      </p>
                    </div>
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#526C86]">
                        <User size={13} />
                        <span>{isAr ? featuredPost.authorAr : featuredPost.authorEn}</span>
                      </span>
                      <div className="flex items-center gap-2">
                        {adminMode ? (
                          <button
                            type="button"
                            onClick={() => openEditComposer(featuredPost)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-[#0B1F35] hover:bg-slate-100"
                          >
                            <Pencil size={12} />
                            <span>{isAr ? "تعديل" : "Edit"}</span>
                          </button>
                        ) : null}
                        <Link
                          href={`/${locale}/blog/${featuredPost.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--souq-primary,#112E4D)] px-4 py-2 text-xs font-extrabold text-white"
                        >
                          <span>{isAr ? "اقرأ المقال كاملاً" : "Read Full Post"}</span>
                          <ArrowIcon size={14} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ) : null}

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredPosts
                  .filter((p) => p.id !== featuredPost?.id)
                  .map((post) => (
                    <article
                      key={post.id}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-[color:var(--souq-primary)]/40"
                    >
                      <Link
                        href={`/${locale}/blog/${post.slug}`}
                        className="block h-52 overflow-hidden bg-slate-100"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={post.image}
                          alt={isAr ? post.titleAr : post.titleEn}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#526C86]">
                            <span className="text-[color:var(--souq-gold)]">
                              {isAr ? post.categoryAr : post.categoryEn}
                            </span>
                            <span aria-hidden>·</span>
                            <span>{post.date}</span>
                            <span aria-hidden>·</span>
                            <span>{isAr ? post.readTimeAr : post.readTimeEn}</span>
                          </div>
                          <Link href={`/${locale}/blog/${post.slug}`}>
                            <h3 className="font-display mt-2.5 text-lg font-black leading-snug text-[#0B1F35] group-hover:text-[color:var(--souq-mid)]">
                              {isAr ? post.titleAr : post.titleEn}
                            </h3>
                          </Link>
                          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#263F59]">
                            {isAr ? post.excerptAr : post.excerptEn}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                          <Link
                            href={`/${locale}/blog/${post.slug}`}
                            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0B1F35] hover:text-[color:var(--souq-gold)]"
                          >
                            <span>{isAr ? "متابعة القراءة" : "Continue Reading"}</span>
                            <ArrowIcon size={13} />
                          </Link>
                          {adminMode ? (
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => openEditComposer(post)}
                                className="rounded p-1.5 text-[#0B1F35] hover:bg-slate-100"
                                aria-label="Edit post"
                              >
                                <Pencil size={13} />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  deleteBlogPost(post.id);
                                  notify(isAr ? "تم حذف المقال" : "Post deleted", "info");
                                }}
                                className="rounded p-1.5 text-rose-600 hover:bg-rose-50"
                                aria-label="Delete post"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </article>
                  ))}
              </div>
            </div>
          ) : page.layout === "layout3" ? (
            /* DESIGN 03: Minimalist Blogger Broadsheet Stream */
            <div className="mx-auto max-w-4xl divide-y divide-slate-200 border-y border-slate-200">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="grid gap-6 py-8 sm:grid-cols-[220px_1fr] sm:items-center"
                >
                  <Link
                    href={`/${locale}/blog/${post.slug}`}
                    className="block h-44 overflow-hidden rounded-2xl bg-slate-100"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.image}
                      alt={isAr ? post.titleAr : post.titleEn}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  </Link>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#526C86]">
                      <span className="text-[color:var(--souq-gold)]">
                        {isAr ? post.categoryAr : post.categoryEn}
                      </span>
                      <span aria-hidden>·</span>
                      <span>{post.date}</span>
                      <span aria-hidden>·</span>
                      <span>{isAr ? post.readTimeAr : post.readTimeEn}</span>
                      <span aria-hidden>·</span>
                      <span>{isAr ? post.authorAr : post.authorEn}</span>
                    </div>
                    <Link href={`/${locale}/blog/${post.slug}`}>
                      <h2 className="font-display mt-2 text-xl font-black leading-snug text-[#0B1F35] hover:text-[color:var(--souq-mid)] sm:text-2xl">
                        {isAr ? post.titleAr : post.titleEn}
                      </h2>
                    </Link>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#263F59]">
                      {isAr ? post.excerptAr : post.excerptEn}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <Link
                        href={`/${locale}/blog/${post.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0B1F35] hover:text-[color:var(--souq-gold)]"
                      >
                        <span>{isAr ? "اقرأ المقال كاملاً" : "Read Full Article"}</span>
                        <ArrowIcon size={14} />
                      </Link>
                      {adminMode ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditComposer(post)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-bold text-[#0B1F35] hover:bg-slate-100"
                          >
                            <Pencil size={11} />
                            <span>{isAr ? "تعديل" : "Edit"}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              deleteBlogPost(post.id);
                              notify(isAr ? "تم حذف المقال" : "Post deleted", "info");
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1 text-xs font-bold text-rose-700 hover:bg-rose-50"
                          >
                            <Trash2 size={11} />
                            <span>{isAr ? "حذف" : "Delete"}</span>
                          </button>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            /* DESIGN 01 (DEFAULT): Authentic Google Blogger / Blogspot Feed + Sidebar */
            <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
              {/* Classic Blogspot Article Stream */}
              <div className="space-y-10">
                {filteredPosts.map((post) => {
                  const bodyParagraphs = (isAr ? post.contentAr : post.contentEn)
                    .split(/\n+/)
                    .filter((l) => l.trim().length > 0);
                  const postTags = isAr ? post.tagsAr : post.tagsEn;

                  return (
                    <article
                      key={post.id}
                      className="overflow-hidden rounded-3xl border border-slate-200 bg-white"
                    >
                      <Link
                        href={`/${locale}/blog/${post.slug}`}
                        className="block h-64 overflow-hidden bg-slate-100 sm:h-80"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={post.image}
                          alt={isAr ? post.titleAr : post.titleEn}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition duration-500 hover:scale-105"
                        />
                      </Link>

                      <div className="p-6 sm:p-8">
                        {/* Unboxed Blogspot Post Metadata */}
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold text-[#526C86]">
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedLabel(isAr ? post.categoryAr : post.categoryEn)
                              }
                              className="text-[color:var(--souq-gold)] hover:underline"
                            >
                              {isAr ? post.categoryAr : post.categoryEn}
                            </button>
                            <span aria-hidden>·</span>
                            <span className="inline-flex items-center gap-1">
                              <User size={12} />
                              {isAr ? post.authorAr : post.authorEn}
                            </span>
                            <span aria-hidden>·</span>
                            <span className="inline-flex items-center gap-1 tabular-nums">
                              <Calendar size={12} />
                              {post.date}
                            </span>
                            <span aria-hidden>·</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock size={12} />
                              {isAr ? post.readTimeAr : post.readTimeEn}
                            </span>
                          </div>

                          {adminMode ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => openEditComposer(post)}
                                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-[#0B1F35] hover:bg-slate-100"
                              >
                                <Pencil size={11} />
                                <span>{isAr ? "تعديل" : "Edit"}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  deleteBlogPost(post.id);
                                  notify(isAr ? "تم حذف المقال" : "Post deleted", "info");
                                }}
                                className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1 text-[11px] font-bold text-rose-700 hover:bg-rose-50"
                              >
                                <Trash2 size={11} />
                                <span>{isAr ? "حذف" : "Delete"}</span>
                              </button>
                            </div>
                          ) : null}
                        </div>

                        <Link href={`/${locale}/blog/${post.slug}`}>
                          <h2 className="font-display mt-3 text-2xl font-black leading-snug text-[#0B1F35] transition hover:text-[color:var(--souq-mid)] sm:text-[1.75rem]">
                            {isAr ? post.titleAr : post.titleEn}
                          </h2>
                        </Link>

                        <p className="mt-3 text-[15.5px] font-semibold leading-relaxed text-[#0B1F35]">
                          {isAr ? post.excerptAr : post.excerptEn}
                        </p>

                        {bodyParagraphs[0] ? (
                          <p className="mt-3 line-clamp-3 text-[15px] leading-[1.8] text-[#263F59]">
                            {bodyParagraphs[0]}
                          </p>
                        ) : null}

                        {/* Footer row: Unboxed Labels + Read More CTA */}
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#526C86]">
                            <Tag size={13} className="text-[color:var(--souq-gold)]" />
                            {postTags.slice(0, 4).map((tag, i) => (
                              <span key={`${post.id}-tag-${i}`}>
                                {i > 0 ? "· " : ""}
                                {tag}
                              </span>
                            ))}
                          </div>

                          <Link
                            href={`/${locale}/blog/${post.slug}`}
                            className="inline-flex items-center gap-2 rounded-xl bg-[var(--souq-primary,#112E4D)] px-5 py-2.5 text-xs font-extrabold text-white transition hover:opacity-95"
                          >
                            <span>{isAr ? "اقرأ المقال كاملاً" : "Read Full Post"}</span>
                            <ArrowIcon size={14} />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Authentic Google Blogger / Blogspot Sidebar */}
              <aside className="space-y-6 lg:sticky lg:top-28">
                {/* Widget 1: Search This Blog */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="font-display text-sm font-black text-[#0B1F35]">
                    {isAr ? "البحث في المدونة" : "Search This Blog"}
                  </h3>
                  <div className="relative mt-3">
                    <Search
                      size={14}
                      className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder={isAr ? "كلمة مفتاحية..." : "Search keywords..."}
                      className="w-full rounded-xl border border-slate-200 py-2 pe-3 ps-9 text-xs font-medium text-[#0B1F35] outline-none focus:border-[color:var(--souq-primary)]"
                    />
                  </div>
                </div>

                {/* Widget 2: Labels / Categories */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="font-display flex items-center gap-2 text-sm font-black text-[#0B1F35]">
                    <FolderOpen size={15} style={{ color: "var(--souq-gold)" }} />
                    <span>{isAr ? "التصنيفات (Labels)" : "Labels"}</span>
                  </h3>
                  <ul className="mt-3 divide-y divide-slate-100">
                    <li>
                      <button
                        type="button"
                        onClick={() => setSelectedLabel("all")}
                        className={`flex w-full items-center justify-between py-2 text-xs font-bold transition ${
                          selectedLabel === "all"
                            ? "text-[color:var(--souq-primary)]"
                            : "text-[#263F59] hover:text-[#0B1F35]"
                        }`}
                      >
                        <span>{isAr ? "كل المقالات" : "All Posts"}</span>
                        <span className="font-mono text-[11px] text-[#526C86] tabular-nums">
                          ({posts.length})
                        </span>
                      </button>
                    </li>
                    {labelCounts.map(([label, count]) => (
                      <li key={label}>
                        <button
                          type="button"
                          onClick={() => setSelectedLabel(label)}
                          className={`flex w-full items-center justify-between py-2 text-xs font-bold transition ${
                            selectedLabel === label
                              ? "text-[color:var(--souq-gold)]"
                              : "text-[#263F59] hover:text-[#0B1F35]"
                          }`}
                        >
                          <span>{label}</span>
                          <span className="font-mono text-[11px] text-[#526C86] tabular-nums">
                            ({count})
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Widget 3: Blog Archive */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="font-display flex items-center gap-2 text-sm font-black text-[#0B1F35]">
                    <Archive size={15} style={{ color: "var(--souq-gold)" }} />
                    <span>{isAr ? "أرشيف المدونة" : "Blog Archive"}</span>
                  </h3>
                  <ul className="mt-3 divide-y divide-slate-100">
                    {archiveCounts.map(([ym, count]) => (
                      <li key={ym}>
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedArchive(selectedArchive === ym ? "all" : ym)
                          }
                          className={`flex w-full items-center justify-between py-2 text-xs font-bold transition ${
                            selectedArchive === ym
                              ? "text-[color:var(--souq-gold)]"
                              : "text-[#263F59] hover:text-[#0B1F35]"
                          }`}
                        >
                          <span>{formatArchiveMonth(ym)}</span>
                          <span className="font-mono text-[11px] text-[#526C86] tabular-nums">
                            ({count})
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Widget 4: Popular / Recent Posts */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="font-display text-sm font-black text-[#0B1F35]">
                    {isAr ? "أحدث المشاركات" : "Recent Posts"}
                  </h3>
                  <div className="mt-3.5 space-y-3.5">
                    {recentPosts.map((rp) => (
                      <Link
                        key={rp.id}
                        href={`/${locale}/blog/${rp.slug}`}
                        className="group flex items-start gap-3"
                      >
                        <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={rp.image}
                            alt={isAr ? rp.titleAr : rp.titleEn}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition group-hover:scale-105"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="line-clamp-2 text-xs font-extrabold leading-snug text-[#0B1F35] group-hover:text-[color:var(--souq-mid)]">
                            {isAr ? rp.titleAr : rp.titleEn}
                          </p>
                          <p className="mt-1 text-[11px] font-semibold text-[#526C86] tabular-nums">
                            {rp.date}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Widget 5: Store Launch Card */}
                <div className="rounded-2xl bg-[var(--souq-primary,#112E4D)] p-6 text-white">
                  <h3 className="font-display text-base font-black text-white">
                    {isAr ? page.ctaTitleAr : page.ctaTitleEn}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/80">
                    {isAr ? page.ctaBodyAr : page.ctaBodyEn}
                  </p>
                  <a
                    href={installHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold btn-shine mt-4 inline-flex w-full items-center justify-center gap-2 text-xs"
                  >
                    <Rocket size={14} />
                    <span>{isAr ? "أطلق متجرك الآن" : "Launch Your Store"}</span>
                  </a>
                </div>
              </aside>
            </div>
          )}
        </div>
      </main>

      {/* SuperAdmin Modal: Publish / Edit Blog Post */}
      <AnimatePresence>
        {adminMode && composerOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[220] flex items-center justify-center overflow-y-auto bg-[#081526]/75 p-3 sm:p-5 backdrop-blur-xs"
            onClick={() => setComposerOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white text-[#0B1F35] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                <div>
                  <p className="text-[11px] font-extrabold text-[color:var(--souq-gold)]">
                    {isAr ? "محرر مقالات المدونة" : "Blogspot Post Editor"}
                  </p>
                  <h3 className="font-display text-lg font-black text-[#0B1F35]">
                    {draft.id
                      ? isAr
                        ? "تعديل المقال"
                        : "Edit Blog Post"
                      : isAr
                        ? "كتابة ونشر مقال جديد"
                        : "Write & Publish New Post"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setComposerOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-[#0B1F35]"
                  aria-label="Close"
                >
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleSavePost} className="flex-1 space-y-4 overflow-y-auto p-6">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#526C86]">
                      {isAr ? "عنوان المقال (عربي)" : "Title (Arabic)"}
                    </label>
                    <input
                      type="text"
                      value={draft.titleAr}
                      onChange={(e) => setDraft({ ...draft, titleAr: e.target.value })}
                      placeholder="مثال: دليل نجاح متجرك في رمضان"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold outline-none focus:border-[color:var(--souq-primary)]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#526C86]">
                      {isAr ? "عنوان المقال (إنجليزي)" : "Title (English)"}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={draft.titleEn}
                      onChange={(e) => setDraft({ ...draft, titleEn: e.target.value })}
                      placeholder="e.g., Seasonal Sales Playbook"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold outline-none focus:border-[color:var(--souq-primary)]"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#526C86]">
                      {isAr ? "التصنيف (Label)" : "Category / Label"}
                    </label>
                    <input
                      type="text"
                      value={isAr ? draft.categoryAr : draft.categoryEn}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          ...(isAr
                            ? { categoryAr: e.target.value }
                            : { categoryEn: e.target.value }),
                        })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#526C86]">
                      {isAr ? "الكاتب" : "Author"}
                    </label>
                    <input
                      type="text"
                      value={isAr ? draft.authorAr : draft.authorEn}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          ...(isAr
                            ? { authorAr: e.target.value }
                            : { authorEn: e.target.value }),
                        })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#526C86]">
                      {isAr ? "تاريخ النشر" : "Publish Date"}
                    </label>
                    <input
                      type="date"
                      value={draft.date}
                      onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#526C86]">
                    {isAr ? "المقتطف المختصر (Excerpt)" : "Short Excerpt"}
                  </label>
                  <textarea
                    rows={2}
                    value={isAr ? draft.excerptAr : draft.excerptEn}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        ...(isAr
                          ? { excerptAr: e.target.value }
                          : { excerptEn: e.target.value }),
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#526C86]">
                    {isAr
                      ? "محتوى المقال الكامل (سطر جديد لكل فقرة)"
                      : "Full Article Content (new line per paragraph)"}
                  </label>
                  <textarea
                    rows={6}
                    value={isAr ? draft.contentAr : draft.contentEn}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        ...(isAr
                          ? { contentAr: e.target.value }
                          : { contentEn: e.target.value }),
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs leading-relaxed outline-none"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#526C86]">
                      {isAr ? "الوسوم (افصل بفاصلة ,)" : "Tags (comma-separated)"}
                    </label>
                    <input
                      type="text"
                      value={tagsRaw}
                      onChange={(e) => setTagsRaw(e.target.value)}
                      placeholder="مدى, شحن, SEO"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#526C86]">
                      {isAr ? "رابط المقال (Slug)" : "URL Slug"}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={draft.slug}
                      onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                      placeholder="my-article-slug"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#526C86]">
                    {isAr
                      ? "أهم النقاط العملية (سطر لكل نقطة)"
                      : "Key Takeaways (one per line)"}
                  </label>
                  <textarea
                    rows={2}
                    value={takeawaysRaw}
                    onChange={(e) => setTakeawaysRaw(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none"
                  />
                </div>

                {/* Cover Image Picker & Uploader */}
                <div className="space-y-2 rounded-2xl border border-slate-200 p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-[#0B1F35]">
                      {isAr ? "صورة غلاف المقال" : "Cover Image"}
                    </span>
                    <button
                      type="button"
                      onClick={() => postImgFileRef.current?.click()}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-[#0B1F35] hover:bg-slate-200"
                    >
                      <Upload size={12} />
                      <span>{isAr ? "رفع صورة" : "Upload"}</span>
                    </button>
                    <input
                      ref={postImgFileRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageFile(e, (url) => setDraft({ ...draft, image: url }))
                      }
                    />
                  </div>

                  <div className="grid grid-cols-6 gap-1.5">
                    {CURATED_IMAGES.map((img) => (
                      <button
                        key={img.id}
                        type="button"
                        onClick={() => setDraft({ ...draft, image: img.src })}
                        className={`aspect-square overflow-hidden rounded-lg border-2 ${
                          draft.image === img.src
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
                  <input
                    type="text"
                    dir="ltr"
                    value={draft.image}
                    onChange={(e) => setDraft({ ...draft, image: e.target.value })}
                    placeholder="https://... or /images/..."
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 border-t border-slate-200 pt-4">
                  <button
                    type="button"
                    onClick={() => setComposerOpen(false)}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-[#0B1F35]"
                  >
                    {isAr ? "إلغاء" : "Cancel"}
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-[var(--souq-primary,#112E4D)] px-5 py-2 text-xs font-extrabold text-white"
                  >
                    {draft.id
                      ? isAr
                        ? "حفظ التعديلات فوراً"
                        : "Save Changes Live"
                      : isAr
                        ? "نشر المقال الآن"
                        : "Publish Post Now"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* SuperAdmin Drawer: Edit Blog Page Hero & Design */}
      <AnimatePresence>
        {adminMode && heroEditorOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99] flex justify-end bg-[#081526]/65 backdrop-blur-xs"
            onClick={() => setHeroEditorOpen(false)}
          >
            <motion.aside
              initial={{ x: isAr ? -400 : 400 }}
              animate={{ x: 0 }}
              exit={{ x: isAr ? -400 : 400 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col bg-white text-[#0B1F35] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <h3 className="font-display text-base font-black">
                  {isAr ? "تعديل هيرو وتصميم المدونة" : "Edit Blog Hero & Design"}
                </h3>
                <button
                  type="button"
                  onClick={() => setHeroEditorOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100"
                >
                  <X size={15} />
                </button>
              </div>
              <div className="flex-1 space-y-4 overflow-y-auto p-5">
                <div className="space-y-2">
                  <p className="flex items-center gap-1.5 text-xs font-extrabold">
                    <LayoutGrid size={14} />
                    <span>{isAr ? "تصميم المدونة" : "Blog Layout"}</span>
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {layoutOptions.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateManagedPage("blogPage", { layout: opt.id })}
                        className={`rounded-xl px-3 py-2 text-start text-xs font-extrabold ${
                          page.layout === opt.id
                            ? "bg-[var(--souq-primary,#112E4D)] text-white"
                            : "bg-slate-100 text-[#0B1F35]"
                        }`}
                      >
                        {isAr ? opt.ar : opt.en}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#526C86]">
                    {isAr ? "عنوان الهيرو" : "Hero Title"}
                  </label>
                  <input
                    type="text"
                    value={isAr ? page.titleAr : page.titleEn}
                    onChange={(e) =>
                      updateManagedPage(
                        "blogPage",
                        isAr ? { titleAr: e.target.value } : { titleEn: e.target.value },
                      )
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#526C86]">
                    {isAr ? "وصف الهيرو" : "Hero Subtitle"}
                  </label>
                  <textarea
                    rows={3}
                    value={isAr ? page.subtitleAr : page.subtitleEn}
                    onChange={(e) =>
                      updateManagedPage(
                        "blogPage",
                        isAr ? { subtitleAr: e.target.value } : { subtitleEn: e.target.value },
                      )
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#526C86]">
                      {isAr ? "صورة بانر المدونة" : "Blog Banner Image"}
                    </span>
                    <button
                      type="button"
                      onClick={() => heroImgFileRef.current?.click()}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold"
                    >
                      <Upload size={12} />
                      <span>{isAr ? "رفع" : "Upload"}</span>
                    </button>
                    <input
                      ref={heroImgFileRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageFile(e, (url) =>
                          updateManagedPage("blogPage", { heroImage: url }),
                        )
                      }
                    />
                  </div>
                  <div className="grid grid-cols-6 gap-1.5">
                    {CURATED_IMAGES.map((img) => (
                      <button
                        key={img.id}
                        type="button"
                        onClick={() => updateManagedPage("blogPage", { heroImage: img.src })}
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
                </div>

                {/* Blog Page Background & Text Color */}
                <div className="grid grid-cols-2 gap-2 border-t border-slate-200 pt-3">
                  <label className="space-y-1">
                    <span className="block text-[11px] font-bold text-[#526C86]">
                      {isAr ? "لون خلفية المدونة (BG)" : "Blog Background"}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="color"
                        value={page.bgColor || "#FFFFFF"}
                        onChange={(e) =>
                          updateManagedPage("blogPage", { bgColor: e.target.value })
                        }
                        className="h-8 w-10 cursor-pointer rounded-lg border border-slate-200"
                      />
                      <button
                        type="button"
                        onClick={() => updateManagedPage("blogPage", { bgColor: "" })}
                        className="rounded-lg border border-slate-200 px-2 py-1 text-[10px] font-bold text-[#526C86]"
                      >
                        {isAr ? "أبيض" : "Reset"}
                      </button>
                    </div>
                  </label>
                  <label className="space-y-1">
                    <span className="block text-[11px] font-bold text-[#526C86]">
                      {isAr ? "لون النص (Text)" : "Blog Text Color"}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="color"
                        value={page.textColor || "#0B1F35"}
                        onChange={(e) =>
                          updateManagedPage("blogPage", { textColor: e.target.value })
                        }
                        className="h-8 w-10 cursor-pointer rounded-lg border border-slate-200"
                      />
                      <button
                        type="button"
                        onClick={() => updateManagedPage("blogPage", { textColor: "" })}
                        className="rounded-lg border border-slate-200 px-2 py-1 text-[10px] font-bold text-[#526C86]"
                      >
                        {isAr ? "داكن" : "Reset"}
                      </button>
                    </div>
                  </label>
                </div>

                <div className="flex flex-wrap gap-2 border-t border-slate-200 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      resetManagedPage("blogPage");
                      notify(isAr ? "تمت استعادة إعدادات المدونة" : "Blog hero reset", "info");
                    }}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-[#0B1F35]"
                  >
                    {isAr ? "استعادة الهيرو" : "Reset Hero"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetBlogPosts();
                      notify(isAr ? "تمت استعادة المقالات الافتراضية" : "Default posts restored", "info");
                    }}
                    className="rounded-xl border border-rose-200 px-3 py-2 text-xs font-bold text-rose-700"
                  >
                    {isAr ? "استعادة جميع المقالات" : "Reset All Posts"}
                  </button>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
