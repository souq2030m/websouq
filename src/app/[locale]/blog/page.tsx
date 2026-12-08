import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { BloggerHubPage } from "@/components/BloggerHubPage";

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <BloggerHubPage locale={raw as Locale} />;
}
