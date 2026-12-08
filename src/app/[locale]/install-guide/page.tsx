import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { InstallGuideBlogPage } from "@/components/InstallGuideBlogPage";

export default async function InstallGuidePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <InstallGuideBlogPage locale={raw as Locale} />;
}
