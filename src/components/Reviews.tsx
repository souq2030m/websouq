"use client";

import { Quote, Star } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { Reveal } from "./Reveal";

export function Reviews({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const items = [
    { name: t.review1Name, text: t.review1Text },
    { name: t.review2Name, text: t.review2Text },
    { name: t.review3Name, text: t.review3Text },
  ];

  return (
    <section className="souq-section">
      <div className="souq-container">
        <Reveal>
          <div className="section-head max-w-2xl">
            <p className="souq-eyebrow">{t.brand}</p>
            <h2 className="souq-title !text-[clamp(1.7rem,3.5vw,2.4rem)]">{t.reviewsTitle}</h2>
          </div>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.08}>
              <blockquote className="review-card h-full">
                <span className="icon-badge-gold icon-badge mb-3">
                  <Quote size={18} />
                </span>
                <div className="mb-3 flex gap-1 text-[color:#9a7408]">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="leading-relaxed font-medium text-[color:var(--souq-deep)]">{item.text}</p>
                <footer className="mt-5 text-sm font-bold text-[color:#0f6f78]">{item.name}</footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
