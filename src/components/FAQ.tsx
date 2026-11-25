import { ChevronDown } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";

export function FAQ({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const items = [
    { q: t.faq1q, a: t.faq1a },
    { q: t.faq2q, a: t.faq2a },
    { q: t.faq3q, a: t.faq3a },
    { q: t.faq4q, a: t.faq4a },
    { q: t.faq5q, a: t.faq5a },
    { q: t.faq6q, a: t.faq6a },
  ];

  return (
    <section id="faq" className="souq-section" style={{ background: "var(--bg-section-alt)" }}>
      <div className="souq-container max-w-3xl">
        <p className="souq-eyebrow">{t.faqTitle}</p>
        <h2 className="souq-title !mt-2 !text-[clamp(1.6rem,3.2vw,2.2rem)]">{t.faqTitle}</h2>
        <div className="faq-shell mt-6">
          {items.map((item) => (
            <details key={item.q} className="faq-item group">
              <summary>
                <span>{item.q}</span>
                <span className="icon-badge !h-8 !w-8 !rounded-full">
                  <ChevronDown
                    size={16}
                    className="transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-180"
                  />
                </span>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
