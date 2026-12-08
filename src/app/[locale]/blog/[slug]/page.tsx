import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { BlogArticleClient } from "@/components/BlogArticleClient";

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  return <BlogArticleClient locale={raw as Locale} slug={slug} />;
}
