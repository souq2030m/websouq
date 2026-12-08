"use client";

import { useEffect, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Globe } from "lucide-react";
import { dirFor, type Locale } from "@/i18n/config";

function buildLocaleHref(pathname: string, targetLocale: Locale): string {
  const segments = pathname.split("/");
  if (segments.length > 1 && (segments[1] === "ar" || segments[1] === "en")) {
    segments[1] = targetLocale;
    return segments.join("/") || `/${targetLocale}`;
  }
  return `/${targetLocale}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

export function LanguageSwitcher({
  locale,
  variant = "topbar",
}: {
  locale: Locale;
  variant?: "topbar" | "header";
}) {
  const pathname = usePathname() || `/${locale}`;
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [optimisticLocale, setOptimisticLocale] = useState<Locale | null>(null);

  const activeLocale = optimisticLocale ?? locale;
  const arHref = buildLocaleHref(pathname, "ar");
  const enHref = buildLocaleHref(pathname, "en");
  const oppositeHref = locale === "ar" ? enHref : arHref;

  // Aggressively prefetch the opposite locale route immediately on mount & every route change
  // so clicking AR <-> EN switches instantaneously from client cache!
  useEffect(() => {
    router.prefetch(oppositeHref);
  }, [router, oppositeHref]);

  // Clear optimistic override once real locale prop settles
  useEffect(() => {
    if (optimisticLocale && optimisticLocale === locale) {
      const t = window.setTimeout(() => setOptimisticLocale(null), 0);
      return () => window.clearTimeout(t);
    }
  }, [locale, optimisticLocale]);

  // Apply lang & RTL/LTR direction immediately when activeLocale changes (including optimistic click)
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("lang", activeLocale);
    root.setAttribute("dir", dirFor(activeLocale));
  }, [activeLocale]);

  const switchTo = (target: Locale) => {
    const resolvedTarget: Locale =
      target === activeLocale ? (activeLocale === "ar" ? "en" : "ar") : target;
    if (resolvedTarget === locale && !optimisticLocale) return;
    const nextHref = resolvedTarget === "ar" ? arHref : enHref;
    setOptimisticLocale(resolvedTarget);
    startTransition(() => {
      router.push(nextHref, { scroll: false });
    });
  };

  const isHeader = variant === "header";

  return (
    <div
      dir="ltr"
      role="group"
      aria-label={locale === "ar" ? "تبديل اللغة" : "Switch language"}
      onMouseEnter={() => router.prefetch(oppositeHref)}
      onTouchStart={() => router.prefetch(oppositeHref)}
      className={`relative inline-flex items-center rounded-full p-0.5 select-none transition-opacity ${
        isPending ? "opacity-90" : "opacity-100"
      } ${
        isHeader
          ? "bg-[#EFF4F8] border border-[#0B1F35]/12 shadow-xs"
          : "bg-white/12 border border-white/20 backdrop-blur-md"
      }`}
    >
      <span
        className={`flex items-center justify-center pl-2 pr-1 ${
          isHeader ? "text-[#0B1F35]/70" : "text-white/75"
        }`}
        aria-hidden
      >
        <Globe size={13} />
      </span>

      {(
        [
          { id: "ar" as const, label: "عربي" },
          { id: "en" as const, label: "EN" },
        ] as const
      ).map((opt) => {
        const isActive = activeLocale === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => switchTo(opt.id)}
            aria-pressed={isActive}
            className={`relative z-10 inline-flex items-center justify-center rounded-full px-2.5 py-1 text-[11px] font-black leading-none tracking-wide transition-colors cursor-pointer whitespace-nowrap ${
              isActive
                ? isHeader
                  ? "text-white"
                  : "text-[#0B1F35]"
                : isHeader
                  ? "text-[#263F59] hover:text-[#0B1F35]"
                  : "text-white/80 hover:text-white"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={`lang-pill-${variant}`}
                transition={{ type: "spring", stiffness: 520, damping: 34, mass: 0.7 }}
                className={`absolute inset-0 -z-10 rounded-full shadow-sm ${
                  isHeader ? "bg-[#0B1F35]" : "bg-[var(--souq-gold,#C5A86E)]"
                }`}
              />
            )}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
