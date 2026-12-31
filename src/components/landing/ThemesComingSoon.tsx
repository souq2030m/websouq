import type { Locale } from "@/i18n/config";

/** Placeholder for the themes page and home section until the Owner adds themes. */
export function ThemesComingSoon({ locale, page = false }: { locale: Locale; page?: boolean }) {
  const Heading = page ? "h1" : "h2";
  return (
    <section
      id="categories"
      className={`flex items-center justify-center bg-white px-6 text-center ${page ? "min-h-[70vh] pt-28" : "py-24"}`}
    >
      <Heading className="font-display text-3xl font-bold text-[#0B1F35]">
        {locale === "ar" ? "قريباً" : "Coming Soon"}
      </Heading>
    </section>
  );
}
