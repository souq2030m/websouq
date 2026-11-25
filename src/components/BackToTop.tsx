"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";

export function BackToTop({ locale }: { locale: Locale }) {
  const [show, setShow] = useState(false);
  const label = locale === "ar" ? "العودة للأعلى" : "Back to top";

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      className="float-btn float-btn-top"
      aria-label={label}
      title={label}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <ArrowUp size={18} strokeWidth={2.4} />
    </button>
  );
}
