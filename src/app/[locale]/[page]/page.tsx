import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { ManagedContentPage } from "@/components/ManagedContentPage";

const PAGES = {
  "faq": "faqPage",
  "payment-terms": "paymentTerms",
  "privacy-policy": "privacyPolicy",
  "return-refund-policy": "returnRefund",
  "shipping-terms": "shippingTerms",
} as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(PAGES).map((page) => ({ page }));
}

export default async function ContentPage({ params }: { params: Promise<{ locale: Locale; page: string }> }) {
  const { locale, page } = await params;
  if (!Object.hasOwn(PAGES, page)) notFound();
  return <ManagedContentPage pageId={PAGES[page as keyof typeof PAGES]} locale={locale} />;
}
