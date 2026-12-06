"use client";

import { motion, useInView } from "motion/react";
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
import { useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { scrollViewport } from "@/lib/motion";
import { getDict } from "@/i18n/dictionary";
import { SectionDecor } from "./SectionDecor";

type Feature = { icon: LucideIcon; title: string; body: string; tag: string };

export function DashboardFeatures({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, scrollViewport);
  const [tab, setTab] = useState<"ops" | "growth" | "design">("ops");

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

  return (
    <section ref={ref} className="souq-section relative" style={{ background: "var(--bg-section-alt)" }}>
      <SectionDecor tone="mist" />
      <div className="souq-container relative z-[1]">
        <div className="section-head mb-8 max-w-3xl">
          <p className="souq-eyebrow">{t.featEyebrow}</p>
          <h2 className="souq-title !text-[clamp(1.7rem,3.5vw,2.5rem)]">{t.featTitle}</h2>
          <p className="souq-lead">{t.featSub}</p>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`feat-tab ${tab === item.id ? "is-active" : ""}`}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={`${tab}-${item.title}`}
                className="feat-card"
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 16, scale: 0.985 }}
                transition={{ duration: 0.55, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="icon-badge">
                    <Icon size={18} strokeWidth={2.15} />
                  </span>
                  <span className="feat-tag">{item.tag}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[color:var(--souq-deep)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--souq-text-muted)]">{item.body}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
