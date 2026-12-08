import { notFound } from "next/navigation";
import ContactUsPage from "@/components/ContactUsPage";
import { isLocale, type Locale } from "@/i18n/config";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();

  return <ContactUsPage locale={raw as Locale} />;
}
