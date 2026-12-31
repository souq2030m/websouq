"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  BarChart3,
  FileText,
  ImagePlus,
  Megaphone,
  MessageCircle,
  Package,
  Palette,
  Settings2,
  Share2,
  ShoppingCart,
  Truck,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import type { Locale } from "@/i18n/config";
import { onboardingUrl } from "@/lib/env";
import { easeOutExpo } from "@/lib/motion";
import { getDict } from "@/i18n/dictionary";
import { SectionIconView, useSectionConfig } from "@/lib/storeCustomizer";
import { CustomizableSection } from "./CustomizableSection";
import { HoverRevealImageCard, ModernSweepCard } from "./MotionPrimitives";
import { SectionDecor } from "./SectionDecor";

type Feature = { icon: LucideIcon; title: string; body: string; tag: string };

const TAB_MEDIA: Record<"ops" | "growth" | "design", string> = {
  ops: "/images/souq-onboarding.webp",
  growth: "/images/souq-gifts.webp",
  design: "/images/souq-ai-studio.webp",
};

export function DashboardFeatures({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const isAr = locale === "ar";
  const [tab, setTab] = useState<"ops" | "growth" | "design">("ops");
  const { section, motionStyle } = useSectionConfig("dashboardFeatures");
  const noMotion = motionStyle === "minimal";
  const title = section.customTitle || t.featTitle;
  const sub = section.customSubtitle || t.featSub;
  const installHref = onboardingUrl();

  const ops: Feature[] = [
    { icon: Package, title: t.featProducts, body: t.featProductsBody, tag: t.featTagOps },
    { icon: ShoppingCart, title: t.featOrders, body: t.featOrdersBody, tag: t.featTagOps },
    { icon: FileText, title: t.featInvoices, body: t.featInvoicesBody, tag: t.featTagOps },
    { icon: Users, title: t.featCustomers, body: t.featCustomersBody, tag: t.featTagOps },
    { icon: Wallet, title: t.featPayments, body: t.featPaymentsBody, tag: t.featTagOps },
    { icon: Truck, title: t.featShipping, body: t.featShippingBody, tag: t.featTagOps },
  ];

  const growth: Feature[] = [
    { icon: Megaphone, title: t.featMarketing, body: t.featMarketingBody, tag: t.featTagGrowth },
    { icon: MessageCircle, title: t.featWhatsapp, body: t.featWhatsappBody, tag: t.featTagGrowth },
    { icon: Share2, title: t.featSocial, body: t.featSocialBody, tag: t.featTagGrowth },
    { icon: BarChart3, title: t.featAnalytics, body: t.featAnalyticsBody, tag: t.featTagGrowth },
    { icon: Settings2, title: t.featSeo, body: t.featSeoBody, tag: t.featTagGrowth },
  ];

  const design: Feature[] = [
    { icon: Palette, title: t.featThemes, body: t.featThemesBody, tag: t.featTagDesign },
    { icon: ImagePlus, title: t.featAiMedia, body: t.featAiMediaBody, tag: t.featTagDesign },
    { icon: FileText, title: t.featPolicies, body: t.featPoliciesBody, tag: t.featTagDesign },
  ];

  const map = { ops, growth, design };
  const tabs = [
    { id: "ops" as const, label: t.featTabOps },
    { id: "growth" as const, label: t.featTabGrowth },
    { id: "design" as const, label: t.featTabDesign },
  ];
  const items = map[tab];
  const activeTabLabel = tabs.find((x) => x.id === tab)?.label ?? "";
  const tabIdx = tab === "ops" ? 0 : tab === "growth" ? 1 : 2;
  const heroTabImg =
    section.galleryImages?.[tabIdx] ||
    (tab === "ops" && section.image ? section.image : TAB_MEDIA[tab]);

  return (
    <CustomizableSection sectionId="dashboardFeatures" locale={locale}>
      <section
        className="souq-section relative"
        style={{ background: "var(--souq-mist)" }}
      >
        <SectionDecor tone="mist" />
        <div className="souq-container relative z-[1]">
          <div className="section-head mb-8 max-w-3xl">
            <p className="souq-eyebrow flex items-center gap-2">
              <SectionIconView name={section.icon} size={15} style={{ color: "var(--souq-gold)" }} />
              <span>{t.featEyebrow}</span>
            </p>
            <h2 className="souq-title !text-[clamp(1.75rem,3.6vw,2.65rem)]">{title}</h2>
            <p className="souq-lead">{sub}</p>
          </div>

          <div className="mb-8 inline-flex flex-wrap gap-1.5 rounded-2xl bg-white p-1.5 shadow-[0_14px_32px_-16px_rgba(17,46,77,0.16)]">
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-xl px-5 py-2.5 text-sm font-extrabold transition ${
                  tab === item.id
                    ? "bg-[var(--souq-primary)] text-white shadow-md"
                    : "text-[color:var(--souq-primary)] hover:bg-[var(--souq-mist)]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${tab}-${section.layout}`}
              initial={noMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={noMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: easeOutExpo }}
            >
              {section.layout === "layout1" ? (
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <HoverRevealImageCard
                      src={heroTabImg}
                      alt={activeTabLabel}
                      kicker={t.featEyebrow}
                      title={activeTabLabel}
                      body={sub}
                      actionLabel={isAr ? "ثبّت متجرك الآن" : "Install Store Now"}
                      href={installHref}
                      external
                      aspectClass="min-h-[360px] h-full"
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                    {items.map((item, i) => {
                      const Icon = item.icon;
                      return (
                        <ModernSweepCard
                          key={`${tab}-${item.title}`}
                          variant={i === 0 ? "navy" : "white"}
                          delay={0.04 * i}
                          disabled={noMotion}
                          className="p-6"
                        >
                          <div className="mb-4 flex items-center justify-between gap-3">
                            <span
                              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl"
                              style={{
                                background: i === 0 ? "rgba(124,200,206,0.2)" : "var(--souq-mist)",
                                color: i === 0 ? "var(--souq-accent-soft)" : "var(--souq-primary)",
                              }}
                            >
                              <Icon size={18} strokeWidth={2.1} />
                            </span>
                            <span
                              className="text-[11px] font-extrabold uppercase tracking-wider"
                              style={{ color: i === 0 ? "var(--souq-gold-soft)" : "var(--souq-gold)" }}
                            >
                              {item.tag}
                            </span>
                          </div>
                          <h3
                            className={`font-display text-lg font-extrabold ${
                              i === 0 ? "text-white" : "text-[color:var(--souq-primary)]"
                            }`}
                          >
                            {item.title}
                          </h3>
                          <p
                            className={`mt-1.5 text-sm leading-relaxed ${
                              i === 0 ? "text-white/80" : "text-[color:var(--souq-text-muted)]"
                            }`}
                          >
                            {item.body}
                          </p>
                        </ModernSweepCard>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div
                  className={
                    section.layout === "layout2"
                      ? "grid gap-5 md:grid-cols-2"
                      : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                  }
                >
                  {items.map((item, i) => {
                    const Icon = item.icon;
                    if (section.layout === "layout3") {
                      return (
                        <ModernSweepCard
                          key={`${tab}-${item.title}`}
                          variant="white"
                          delay={0.04 * i}
                          disabled={noMotion}
                          className="flex items-start gap-4 p-5"
                        >
                          <span
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
                            style={{ background: "var(--souq-primary)", color: "var(--souq-accent-soft)" }}
                          >
                            <Icon size={18} />
                          </span>
                          <div>
                            <h3 className="font-display text-base font-extrabold text-[color:var(--souq-primary)]">
                              {item.title}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-[color:var(--souq-text-muted)]">
                              {item.body}
                            </p>
                          </div>
                        </ModernSweepCard>
                      );
                    }

                    return (
                      <ModernSweepCard
                        key={`${tab}-${item.title}`}
                        variant={i === 0 ? "navy" : "white"}
                        delay={0.05 * i}
                        disabled={noMotion}
                        className="p-7"
                      >
                        <div className="mb-4 flex items-center justify-between gap-3">
                          <span
                            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl"
                            style={{
                              background: i === 0 ? "rgba(124,200,206,0.2)" : "var(--souq-mist)",
                              color: i === 0 ? "var(--souq-accent-soft)" : "var(--souq-primary)",
                            }}
                          >
                            <Icon size={19} strokeWidth={2.1} />
                          </span>
                          <span
                            className="text-xs font-extrabold uppercase tracking-wider"
                            style={{ color: i === 0 ? "var(--souq-gold-soft)" : "var(--souq-gold)" }}
                          >
                            {item.tag}
                          </span>
                        </div>
                        <h3
                          className={`font-display text-lg font-extrabold ${
                            i === 0 ? "text-white" : "text-[color:var(--souq-primary)]"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p
                          className={`mt-2 text-sm leading-relaxed ${
                            i === 0 ? "text-white/80" : "text-[color:var(--souq-text-muted)]"
                          }`}
                        >
                          {item.body}
                        </p>
                      </ModernSweepCard>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </CustomizableSection>
  );
}
