import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { ThemesCatalogClient } from "@/components/ThemesCatalogClient";

export default async function ThemesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <ThemesCatalogClient locale={raw as Locale} />;
}
