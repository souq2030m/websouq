"use client";

import {
  BellRing,
  LayoutDashboard,
  MessageCircle,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Truck,
  WalletCards,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { DEFAULT_INNER_PAGES, useStoreCustomizer } from "@/lib/storeCustomizer";
import { DashboardFeatures } from "./DashboardFeatures";
import { PageHero } from "./PageHero";
import { Reveal } from "./Reveal";
import { OfferBanner } from "./OfferBanner";
import { SuccessLink } from "./landing/SuccessLink";

const ICONS = [
  LayoutDashboard,
  ShoppingBag,
  Palette,
  WalletCards,
  Truck,
  MessageCircle,
  ShieldCheck,
  BellRing,
];

export function ServicesPageClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const t = getDict(locale);
  const { config, updateInnerPage } = useStoreCustomizer();

  const srv = config.innerPages?.services ?? DEFAULT_INNER_PAGES.services;
  const cards = srv.serviceCards?.length
    ? srv.serviceCards
    : DEFAULT_INNER_PAGES.services.serviceCards ?? [];

  return (
    <div
      className="transition-colors duration-200"
      style={{
        backgroundColor:
          srv.bgColor || (config.pageBgColor || config.pageBgImage ? "transparent" : "#FFFFFF"),
        color: srv.textColor || "#0B1F35",
      }}
    >
      <PageHero
        locale={locale}
        pageId="services"
        title={t.servicesPageTitle}
        subtitle={t.servicesPageSub}
        eyebrow={t.brand}
        image={srv.heroImage}
        breadcrumbLabel={isAr ? srv.titleAr : srv.titleEn}
        extraEditorControls={
          <>
            <h4 className="text-xs font-black uppercase tracking-wider text-[#1D7893]">
              {isAr ? "بطاقات الخدمات (8 بطاقات)" : "Service Cards (8 Cards)"}
            </h4>
            <div className="space-y-3">
              {cards.map((card, idx) => (
                <div key={card.id} className="space-y-1.5 rounded-xl border border-slate-200 p-3">
                  <div className="text-[11px] font-black text-[#1D7893]">0{idx + 1}</div>
                  <input
                    type="text"
                    value={isAr ? card.titleAr : card.titleEn}
                    onChange={(e) => {
                      const next = cards.map((item, i) =>
                        i === idx
                          ? isAr
                            ? { ...item, titleAr: e.target.value }
                            : { ...item, titleEn: e.target.value }
                          : item,
                      );
                      updateInnerPage("services", { serviceCards: next });
                    }}
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-bold outline-none focus:border-[#1D7893]"
                  />
                  <textarea
                    rows={2}
                    value={isAr ? card.bodyAr : card.bodyEn}
                    onChange={(e) => {
                      const next = cards.map((item, i) =>
                        i === idx
                          ? isAr
                            ? { ...item, bodyAr: e.target.value }
                            : { ...item, bodyEn: e.target.value }
                          : item,
                      );
                      updateInnerPage("services", { serviceCards: next });
                    }}
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-[#1D7893]"
                  />
                </div>
              ))}
            </div>
          </>
        }
      />

      <OfferBanner locale={locale} />
      <DashboardFeatures locale={locale} />

      <section className="souq-section">
        <div className="souq-container grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cards.map((item, i) => {
            const Icon = ICONS[i] ?? ShoppingBag;
            const title = isAr ? item.titleAr : item.titleEn;
            const body = isAr ? item.bodyAr : item.bodyEn;
            return (
              <Reveal key={item.id} delay={i * 0.05}>
                <article className="service-grid-card h-full">
                  <span className="service-index">0{i + 1}</span>
                  <span className="icon-badge mb-4">
                    <Icon size={20} strokeWidth={2.15} />
                  </span>
                  <h2 className="font-display text-xl font-bold text-[color:var(--souq-deep)]">
                    {title}
                  </h2>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[color:rgba(6,42,50,0.84)]">
                    {body}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
        <div className="souq-container mt-12 text-center">
          <SuccessLink
            href={`/${locale}/contact`}
            className="btn btn-primary btn-shine"
            successLabel={t.clickSuccess}
          >
            {t.ctaRequestInvite}
          </SuccessLink>
        </div>
      </section>
    </div>
  );
}
