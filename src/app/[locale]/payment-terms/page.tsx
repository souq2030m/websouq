import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { ManagedContentPage } from "@/components/ManagedContentPage";

export default async function PaymentTermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <ManagedContentPage pageId="paymentTerms" locale={raw as Locale} />;
}
