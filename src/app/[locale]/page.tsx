import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { HomeSectionsRenderer } from "@/components/HomeSectionsRenderer";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return <HomeSectionsRenderer locale={locale} />;
}
