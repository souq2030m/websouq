"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  ArrowUpRight,
  Bell,
  CheckCircle2,
  Info,
  MessageCircle,
  Wand2,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import { onboardingUrl } from "@/lib/env";
import { easeOutExpo } from "@/lib/motion";
import { useStoreCustomizer } from "@/lib/storeCustomizer";
import { LiveInlineTextEditor } from "./LiveInlineTextEditor";

function DrawerLoadingShell() {
  return (
    <aside
      data-customizer-ui="true"
      className="fixed inset-y-3 end-3 z-[105] flex w-[calc(100vw-24px)] max-w-[420px] flex-col overflow-hidden rounded-[26px] bg-[#F5F8FA] p-4 shadow-[0_28px_80px_-16px_rgba(11,31,53,0.45)] ring-1 ring-[#112E4D]/10"
      aria-busy="true"
      aria-label="Loading customizer"
    >
      <div className="mb-3 h-10 w-2/3 animate-pulse rounded-xl bg-[#E2ECF2]" />
      <div className="mb-3 h-9 animate-pulse rounded-xl bg-[#E2ECF2]" />
      <div className="flex-1 space-y-3">
        <div className="h-24 animate-pulse rounded-2xl bg-[#E8EEF2]" />
        <div className="h-40 animate-pulse rounded-2xl bg-[#E8EEF2]" />
        <div className="h-32 animate-pulse rounded-2xl bg-[#E8EEF2]" />
      </div>
    </aside>
  );
}

// Heavy drawer — prefetched for SuperAdmin so click opens instantly
const StoreCustomizerDrawer = dynamic(
  () => import("./StoreCustomizerDrawer").then((m) => m.StoreCustomizerDrawer),
  { ssr: false, loading: () => <DrawerLoadingShell /> },
);

export function StoreCustomizerStudio({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const {
    config,
    adminMode,
    customizerBtnVisible,
    toast,
    dismissToast,
    popupPreviewOpen,
    setPopupPreviewOpen,
    drawerOpen,
    setDrawerOpen,
  } = useStoreCustomizer();

  const [visitorPopupDismissed, setVisitorPopupDismissed] = useState(false);
  const [drawerMounted, setDrawerMounted] = useState(false);

  // Prefetch drawer chunk as soon as SuperAdmin is confirmed (idle + hover)
  useEffect(() => {
    if (!adminMode) return;
    let cancelled = false;
    const warm = () => {
      if (cancelled) return;
      void import("./StoreCustomizerDrawer");
    };
    const t = window.setTimeout(warm, 350);
    const ric =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(warm, { timeout: 900 })
        : undefined;
    return () => {
      cancelled = true;
      window.clearTimeout(t);
      if (ric != null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(ric);
      }
    };
  }, [adminMode]);

  useEffect(() => {
    if (drawerOpen) setDrawerMounted(true);
  }, [drawerOpen]);

  const installHref = onboardingUrl();
  const waClean = (config.system.whatsappNumber || "966500000000").replace(/[^0-9]/g, "");
  const showSitePopup =
    popupPreviewOpen || (config.system.popupEnabled && !visitorPopupDismissed);

  function closeSitePopup() {
    setPopupPreviewOpen(false);
    setVisitorPopupDismissed(true);
    try {
      window.sessionStorage.setItem("souq_site_popup_dismissed", "1");
    } catch {
      // ignore
    }
  }

  function openCustomizer() {
    void import("./StoreCustomizerDrawer");
    setDrawerMounted(true);
    setDrawerOpen(true);
  }

  return (
    <>
      {/* 1. LIVE FLOATING WHATSAPP SMALL CIRCLE BUTTON */}
      {config.system.whatsappFloatVisible && waClean ? (
        <a
          href={`https://wa.me/${waClean}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={isAr ? "تواصل عبر واتساب" : "Chat on WhatsApp"}
          title={isAr ? "واتساب" : "WhatsApp"}
          className="fixed bottom-5 start-5 z-[65] inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_-8px_rgba(37,211,102,0.7)] ring-2 ring-white/25 transition hover:scale-105 hover:brightness-105"
          style={{ color: "#FFFFFF" }}
        >
          <MessageCircle size={22} />
        </a>
      ) : null}

      {/* 2. LIVE ANIMATED TOAST POPUP */}
      <AnimatePresence>
        {toast ? (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.94 }}
            transition={{ duration: 0.28, ease: easeOutExpo }}
            role="status"
            aria-live="polite"
            className="fixed inset-x-0 top-4 z-[130] mx-auto flex w-fit max-w-[92vw] items-center gap-2.5 rounded-2xl px-4 py-2.5 text-xs font-bold text-white shadow-2xl backdrop-blur-md"
            style={{
              background:
                toast.type === "success"
                  ? "#0F5132"
                  : toast.type === "alert"
                    ? "#9B1C1C"
                    : "#112E4D",
            }}
          >
            {toast.type === "success" ? (
              <CheckCircle2 size={16} className="shrink-0 text-[#6EE7B7]" />
            ) : toast.type === "alert" ? (
              <AlertTriangle size={16} className="shrink-0 text-[#FCA5A5]" />
            ) : (
              <Info size={16} className="shrink-0 text-[#7CC8CE]" />
            )}
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={dismissToast}
              aria-label={isAr ? "إغلاق" : "Dismiss"}
              className="ms-1 rounded-full p-0.5 text-white/75 transition hover:bg-white/15 hover:text-white"
            >
              <X size={13} />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* 3. LIVE SITE ANNOUNCEMENT POPUP MODAL */}
      <AnimatePresence>
        {showSitePopup ? (
          <motion.div
            key="souq-site-popup-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#081628]/70 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ duration: 0.34, ease: easeOutExpo }}
              className="relative w-full max-w-md overflow-hidden rounded-3xl p-7 text-center text-white shadow-2xl"
              style={{ background: config.system.popupBgColor || "#112E4D" }}
            >
              <button
                type="button"
                onClick={closeSitePopup}
                aria-label={isAr ? "إغلاق" : "Close popup"}
                className="absolute end-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              >
                <X size={16} />
              </button>

              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-[#DFC388]">
                <Bell size={22} />
              </span>

              <h3 className="font-display mt-4 text-2xl font-black leading-snug text-white">
                {isAr ? config.system.popupTitleAr : config.system.popupTitleEn}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                {isAr ? config.system.popupBodyAr : config.system.popupBodyEn}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={installHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeSitePopup}
                  className="inline-flex items-center gap-2 rounded-full bg-[#DFC388] px-6 py-3 text-xs font-black uppercase tracking-wider text-[#0B1F35] shadow-lg transition hover:brightness-105"
                  style={{ color: "#0B1F35" }}
                >
                  <span>{isAr ? config.system.popupCtaAr : config.system.popupCtaEn}</span>
                  <ArrowUpRight size={15} />
                </a>
                <button
                  type="button"
                  onClick={closeSitePopup}
                  className="rounded-full bg-white/12 px-5 py-3 text-xs font-bold text-white transition hover:bg-white/22"
                >
                  {isAr ? "لاحقاً" : "Maybe Later"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* 4. SUPERADMIN-ONLY FLOATING TRIGGER + PREFETCHED PRO DRAWER */}
      <LiveInlineTextEditor locale={locale} />
      {adminMode && customizerBtnVisible && !drawerOpen ? (
        <div
          data-customizer-ui="true"
          className="customizer-fab-dock flex flex-col items-start gap-2"
        >
          <span
            data-inline-editor-ui="true"
            className="pointer-events-auto hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0B1F35]/92 px-3 py-1.5 text-[10.5px] font-extrabold text-[#DFC388] shadow-lg ring-1 ring-[#DFC388]/40 sm:inline-flex"
          >
            <span>
              {isAr
                ? "انقر مرتين على أي نص لتعديله فوراً"
                : "Double-click any text to edit live"}
            </span>
          </span>
          <button
            type="button"
            onMouseEnter={() => void import("./StoreCustomizerDrawer")}
            onFocus={() => void import("./StoreCustomizerDrawer")}
            onTouchStart={() => void import("./StoreCustomizerDrawer")}
            onClick={openCustomizer}
            className="customizer-fab pointer-events-auto inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-black shadow-2xl transition hover:scale-[1.03]"
          >
            <Wand2 size={15} className="text-[#DFC388]" />
            <span>{isAr ? "تخصيص المتجر" : "Customize Store"}</span>
          </button>
        </div>
      ) : null}

      {/* Keep mounted after first open so reopen is instant */}
      {adminMode && drawerMounted ? <StoreCustomizerDrawer locale={locale} /> : null}
    </>
  );
}
