"use client";

import { Lock, Sparkles, Server, AlertTriangle } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";

const ADDONS = [
  { id: "agent", price: 99, key: "addonAgent" as const },
  { id: "images", price: 149, key: "addonImages" as const },
  { id: "video", price: 199, key: "addonVideo" as const },
  { id: "social", price: 149, key: "addonSocial" as const },
  { id: "whatsapp", price: 99, key: "addonWhatsapp" as const },
  { id: "calling", price: 199, key: "addonCalling" as const },
];

/** Marketing: price-first AI / automation / hosting (locked until Master unlock). */
export function MarketplaceExtras({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const isAr = locale === "ar";
  const currency = isAr ? "ر.س" : "SAR";

  return (
    <section className="souq-section relative" style={{ background: "var(--bg)" }}>
      <div className="souq-container relative z-[1]">
        <div className="section-head section-head-center mx-auto mb-10 max-w-2xl">
          <p className="souq-eyebrow justify-center">{t.addonsEyebrow}</p>
          <h2 className="souq-title">{t.addonsTitle}</h2>
          <p className="mx-auto souq-lead">{t.addonsSub}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ADDONS.map((a) => (
            <article
              key={a.id}
              className="rounded-2xl border border-[color:var(--souq-border)] bg-[color:var(--souq-card)] p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-[color:var(--souq-mid)]">
                  <Sparkles size={16} />
                  <Lock size={14} />
                </div>
                <p className="font-display text-xl font-bold text-[color:var(--souq-deep)]">
                  {a.price}{" "}
                  <span className="text-sm font-semibold text-[color:var(--souq-mid)]">{currency}</span>
                  <span className="text-xs text-[color:var(--souq-text-muted)]"> {t.pricePeriod}</span>
                </p>
              </div>
              <h3 className="mt-3 font-display text-base font-bold text-[color:var(--souq-deep)]">
                {t[a.key]}
              </h3>
              <p className="mt-2 text-xs font-bold text-amber-700">{t.addonsLockedNote}</p>
              <p className="mt-1 text-[11px] text-[color:var(--souq-text-muted)]">{t.addonsPeriodNote}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-[color:var(--souq-border)] bg-[color:var(--souq-card)] p-5 flex gap-3">
            <Server className="shrink-0 text-[color:var(--souq-mid)]" size={22} />
            <div>
              <h3 className="font-display text-base font-bold text-[color:var(--souq-deep)]">
                {t.hostingTitle}
              </h3>
              <p className="mt-2 text-sm text-[color:var(--souq-text-muted)]">{t.hostingBody}</p>
            </div>
          </article>
          <article className="rounded-2xl border border-[color:var(--souq-border)] bg-[color:var(--souq-card)] p-5 flex gap-3">
            <AlertTriangle className="shrink-0 text-amber-600" size={22} />
            <div>
              <h3 className="font-display text-base font-bold text-[color:var(--souq-deep)]">
                {t.inactivityTitle}
              </h3>
              <p className="mt-2 text-sm text-[color:var(--souq-text-muted)]">{t.inactivityBody}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
