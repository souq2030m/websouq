import { copy, type Locale } from "@/i18n/config";

/** The public site stays blank until the Owner builds the new one. */
export default async function ComingSoon({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return (
    <main>
      <h1>{copy[locale].soon}</h1>
    </main>
  );
}
