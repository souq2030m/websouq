"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { InnerPageSkeleton } from "./InnerPageSkeleton";

const INNER_ROUTE_SLUGS = [
  "pricing",
  "themes",
  "blog",
  "contact",
  "faq",
  "install-guide",
  "payment-terms",
  "shipping-terms",
  "privacy-policy",
  "return-refund-policy",
  "about",
  "services",
];

/**
 * Full-speed route transition + instant skeleton fallback + idle prefetching for all inner pages.
 */
export function RouteTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [navigating, setNavigating] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const skelDelayRef = useRef<number | null>(null);
  const prefetchedLocaleRef = useRef<string | null>(null);

  // Idle-prefetch all inner pages for the active locale so every click opens instantaneously
  useEffect(() => {
    const seg = pathname?.split("/")[1];
    const activeLocale = seg === "en" ? "en" : "ar";
    if (prefetchedLocaleRef.current === activeLocale) return;
    prefetchedLocaleRef.current = activeLocale;

    const timer = window.setTimeout(() => {
      for (const slug of INNER_ROUTE_SLUGS) {
        router.prefetch(`/${activeLocale}/${slug}`);
      }
    }, 650);

    return () => window.clearTimeout(timer);
  }, [pathname, router]);

  // Instant visual feedback + fast skeleton if route takes >110ms
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }
      if (anchor.target === "_blank") return;
      try {
        const url = new URL(href, window.location.origin);
        if (url.origin === window.location.origin && url.pathname !== window.location.pathname) {
          setNavigating(true);
          if (skelDelayRef.current !== null) window.clearTimeout(skelDelayRef.current);
          skelDelayRef.current = window.setTimeout(() => {
            setShowSkeleton(true);
          }, 110);
        }
      } catch {
        // ignore invalid href
      }
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      if (skelDelayRef.current !== null) window.clearTimeout(skelDelayRef.current);
    };
  }, []);

  // Clear indicator & skeleton immediately as soon as new route commits
  useEffect(() => {
    if (skelDelayRef.current !== null) {
      window.clearTimeout(skelDelayRef.current);
      skelDelayRef.current = null;
    }
    const timer = window.setTimeout(() => {
      setNavigating(false);
      setShowSkeleton(false);
    }, 40);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {/* Top Instant Gold-Aqua Progress Bar */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-0 z-[120] h-[3px] overflow-hidden transition-opacity duration-150 ${
          navigating ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className="h-full w-full origin-left animate-pulse"
          style={{
            background:
              "linear-gradient(90deg, var(--souq-gold, #C5A86E) 0%, var(--souq-accent-soft, #7CC8CE) 55%, var(--souq-primary, #112E4D) 100%)",
          }}
        />
      </div>

      {showSkeleton ? (
        <InnerPageSkeleton />
      ) : (
        <motion.div
          key={pathname}
          initial={{ opacity: 0.85 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      )}
    </>
  );
}
