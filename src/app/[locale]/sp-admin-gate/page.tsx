import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { SuperAdminGateClient } from "@/components/SuperAdminGateClient";

export default async function SuperAdminGatePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <SuperAdminGateClient locale={raw as Locale} />;
}
