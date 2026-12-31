"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Check, Clock, Rocket } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { BUILTIN_BLOG_ARTICLES, type BlogArticle } from "@/lib/catalogData";
import { onboardingUrl } from "@/lib/env";
import { useStoreCustomizer } from "@/lib/storeCustomizer";
import { InnerPageBanner } from "./InnerPageBanner";

export function BlogArticleClient({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  const isAr = locale === "ar";
  const { config } = useStoreCustomizer();
  const installHref = onboardingUrl();
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const editableFound = config.blogPosts.find((p) => p.slug === slug);
  const builtIn = BUILTIN_BLOG_ARTICLES.find((a) => a.slug === slug);
  const customFound = config.customBlogPosts.find((p) => p.slug === slug);

  const article: (BlogArticle & { authorAr?: string; authorEn?: string }) | null = editableFound
    ? {
        id: editableFound.id,
        slug: editableFound.slug,
        titleAr: editableFound.titleAr,
        titleEn: editableFound.titleEn,
        excerptAr: editableFound.excerptAr,
        excerptEn: editableFound.excerptEn,
        contentAr: editableFound.contentAr.split(/\n+/).filter((l) => l.trim().length > 0),
        contentEn: editableFound.contentEn.split(/\n+/).filter((l) => l.trim().length > 0),
        takeawaysAr: editableFound.takeawaysAr,
        takeawaysEn: editableFound.takeawaysEn,
        categoryAr: editableFound.categoryAr,
        categoryEn: editableFound.categoryEn,
        readTimeAr: editableFound.readTimeAr,
        readTimeEn: editableFound.readTimeEn,
        date: editableFound.date,
        image: editableFound.image,
        authorAr: editableFound.authorAr,
        authorEn: editableFound.authorEn,
      }
    : builtIn
      ? builtIn
      : customFound
        ? {
            id: customFound.id,
            slug: customFound.slug,
            titleAr: customFound.titleAr,
            titleEn: customFound.titleEn,
            excerptAr: customFound.excerptAr,
            excerptEn: customFound.excerptEn,
            contentAr: customFound.contentAr.split("\n").filter((l) => l.trim().length > 0),
            contentEn: customFound.contentEn.split("\n").filter((l) => l.trim().length > 0),
            takeawaysAr: [
              "ابدأ بتخصيص ألوان وهوية متجرك فوراً بدون برمجة.",
              "فعّل بوابات الدفع السعودية والشحن لرفع معدل التحويل.",
            ],
            takeawaysEn: [
              "Customize colors, gradients, and layouts visually with zero code.",
              "Enable instant Saudi payments and shipping to maximize conversion.",
            ],
            categoryAr: customFound.categoryAr,
            categoryEn: customFound.categoryEn,
            readTimeAr: customFound.readTimeAr,
            readTimeEn: customFound.readTimeEn,
            date: customFound.date,
            image: customFound.image,
          }
        : null;

  if (!article) {
    return (
      <section className="souq-section bg-white">
        <div className="souq-container max-w-2xl text-center">
          <h1 className="font-display text-3xl font-black text-[#0B1F35]">
            {isAr ? "المقال غير متوفر" : "Article Not Found"}
          </h1>
          <Link href={`/${locale}/blog`} className="btn btn-dark mt-6">
            <BackArrow size={15} />
            <span>{isAr ? "العودة إلى المدونة" : "Back to Blog"}</span>
          </Link>
        </div>
      </section>
    );
  }

  const others = config.blogPosts.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <article className="min-h-screen bg-white text-[#0B1F35]">
      <InnerPageBanner
        locale={locale}
        image={article.image || "/images/banners/banner-blog-editorial.webp"}
        breadcrumbParent={{
          label: isAr ? "المدونة" : "Blog",
          href: `/${locale}/blog`,
        }}
        breadcrumbLabel={isAr ? article.categoryAr : article.categoryEn}
        eyebrow={isAr ? article.categoryAr : article.categoryEn}
        title={isAr ? article.titleAr : article.titleEn}
        subtitle={isAr ? article.excerptAr : article.excerptEn}
        meta={
          <>
            {article.authorAr || article.authorEn ? (
              <span className="text-white/90">
                {isAr ? article.authorAr : article.authorEn}
              </span>
            ) : null}
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} />
              {isAr ? article.readTimeAr : article.readTimeEn}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Calendar size={13} />
              {article.date}
            </span>
          </>
        }
      />

      <div className="souq-container max-w-4xl py-12">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 sm:p-10">
          <div className="mb-8 overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.image}
              alt={isAr ? article.titleAr : article.titleEn}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-72 w-full object-cover sm:h-96"
            />
          </div>

          <div className="space-y-5 text-base leading-8 text-[#263F59]">
            {(isAr ? article.contentAr : article.contentEn).map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-[color:var(--souq-primary)] p-6 text-white">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[color:var(--souq-gold-soft)]">
              {isAr ? "ملخص تنفيذي لمتجرك" : "KEY TAKEAWAYS"}
            </p>
            <ul className="space-y-3">
              {(isAr ? article.takeawaysAr : article.takeawaysEn).map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm font-semibold text-white/90">
                  <Check
                    size={16}
                    className="mt-0.5 shrink-0"
                    style={{ color: "var(--souq-accent-soft)" }}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <Link href={`/${locale}/themes`} className="btn btn-dark">
              <span>{isAr ? "تصفّح ثيمات المتاجر" : "Explore Store Themes"}</span>
            </Link>
            <a
              href={installHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold btn-shine"
            >
              <Rocket size={15} />
              <span>{isAr ? "تثبيت متجرك الآن" : "Install Your Store Now"}</span>
            </a>
          </div>
        </div>

        {/* Related Articles */}
        <div className="mt-12">
          <h2 className="font-display mb-5 text-xl font-black text-[color:var(--souq-primary)]">
            {isAr ? "مقالات أخرى مقترحة" : "More Insights"}
          </h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/${locale}/blog/${other.slug}`}
                className="group overflow-hidden rounded-2xl bg-white shadow-[0_14px_34px_-16px_rgba(17,46,77,0.14)] transition hover:-translate-y-1"
              >
                <div className="h-36 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={other.image}
                    alt={isAr ? other.titleAr : other.titleEn}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[11px] font-extrabold text-[color:var(--souq-gold)]">
                    {isAr ? other.categoryAr : other.categoryEn}
                  </span>
                  <h3 className="font-display mt-1 line-clamp-2 text-sm font-black text-[color:var(--souq-primary)]">
                    {isAr ? other.titleAr : other.titleEn}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
