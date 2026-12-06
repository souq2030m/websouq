"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";

export function BackToTop({ locale }: { locale: Locale }) {
  const [show, setShow] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);
  const label = locale === "ar" ? "العودة للأعلى" : "Back to top";

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const doc = document.documentElement;
      const remaining = doc.scrollHeight - (y + window.innerHeight);
      setShow(y > 420);
      setNearFooter(remaining < 220);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      className={`float-btn float-btn-top ${nearFooter ? "is-lifted" : ""}`}
      aria-label={label}
      title={label}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <ArrowUp size={18} strokeWidth={2.4} />
    </button>
  );
}
