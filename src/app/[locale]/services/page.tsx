import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { ServicesPageClient } from "@/components/ServicesPageClient";

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <ServicesPageClient locale={raw as Locale} />;
}
