import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { AboutPageClient } from "@/components/AboutPageClient";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <AboutPageClient locale={raw as Locale} />;
}
