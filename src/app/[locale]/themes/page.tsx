import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { ThemesComingSoon } from "@/components/landing/ThemesComingSoon";

export default async function ThemesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <ThemesComingSoon locale={locale} page />;
}
