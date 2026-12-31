"use client";

import { AnimatePresence, motion } from "motion/react";
import { Image as ImageIcon, Pencil, RotateCcw, Upload, X } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import {
  CURATED_IMAGES,
  DEFAULT_INNER_PAGES,
  useStoreCustomizer,
  type EditableInnerPageId,
} from "@/lib/storeCustomizer";
import { InnerPageBanner } from "./InnerPageBanner";

type Props = {
  locale?: Locale;
  pageId?: EditableInnerPageId;
  eyebrow?: string;
  title: string;
  subtitle: string;
  image?: string;
  breadcrumbLabel?: string;
  extraEditorControls?: ReactNode;
};

export function PageHero({
  locale = "ar",
  pageId,
  eyebrow,
  title,
  subtitle,
  image = "/images/souq-hero-flagship.webp",
  breadcrumbLabel,
  extraEditorControls,
}: Props) {
  const isAr = locale === "ar";
  const { config, adminMode, notify, updateInnerPage, resetInnerPage } = useStoreCustomizer();
  const [editorOpen, setEditorOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const pageCfg = pageId
    ? config.innerPages?.[pageId] ?? DEFAULT_INNER_PAGES[pageId]
    : null;

  const liveEyebrow = pageCfg ? (isAr ? pageCfg.eyebrowAr : pageCfg.eyebrowEn) : eyebrow;
  const liveTitle = pageCfg ? (isAr ? pageCfg.titleAr : pageCfg.titleEn) : title;
  const liveSubtitle = pageCfg ? (isAr ? pageCfg.subtitleAr : pageCfg.subtitleEn) : subtitle;
  const liveImage = pageCfg?.heroImage || image;

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!pageId) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateInnerPage(pageId, { heroImage: reader.result });
        notify(isAr ? "تم تحديث صورة الهيرو بنجاح" : "Hero banner image updated", "success");
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  return (
    <>
      <InnerPageBanner
        locale={locale}
        image={liveImage}
        breadcrumbLabel={breadcrumbLabel || liveTitle}
        eyebrow={liveEyebrow}
        title={liveTitle}
        subtitle={liveSubtitle}
        bottomSlot={
          adminMode && pageId ? (
            <div className="flex flex-wrap items-center justify-end">
              <button
                type="button"
                onClick={() => setEditorOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-extrabold text-[#0B1F35] shadow-md transition hover:bg-[color:var(--souq-accent-soft)]"
              >
                <Pencil size={13} />
                <span>
                  {isAr ? "تعديل نصوص وصور هذه الصفحة" : "Edit Page Text & Images"}
                </span>
              </button>
            </div>
          ) : null
        }
      />

      <AnimatePresence>
        {adminMode && pageId && pageCfg && editorOpen ? (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditorOpen(false)}
              className="fixed inset-0 z-50 bg-[#081526]/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: isAr ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: isAr ? "-100%" : "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 end-0 z-50 flex w-full max-w-md flex-col bg-white text-[#0B1F35] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <div>
                  <h3 className="text-sm font-black">
                    {isAr ? "تعديل الصفحة (النصوص والصور)" : "Edit Page (Text & Images)"}
                  </h3>
                  <p className="text-xs text-[#526B84]">
                    {isAr ? "جميع التغييرات تُطبق فوراً وبشكل مباشر." : "All edits apply live immediately."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  aria-label="Close"
                  className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-[#0B1F35]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 space-y-5 overflow-y-auto p-5">
                {/* Hero Eyebrow, Title, Subtitle */}
                <div className="space-y-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#354E68]">
                      {isAr ? "العنوان العلوي الصغير (Eyebrow)" : "Hero Eyebrow"}
                    </label>
                    <input
                      type="text"
                      value={isAr ? pageCfg.eyebrowAr : pageCfg.eyebrowEn}
                      onChange={(e) =>
                        updateInnerPage(
                          pageId,
                          isAr ? { eyebrowAr: e.target.value } : { eyebrowEn: e.target.value },
                        )
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#1D7893]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#354E68]">
                      {isAr ? "عنوان الهيرو الرئيسي" : "Hero Heading"}
                    </label>
                    <input
                      type="text"
                      value={isAr ? pageCfg.titleAr : pageCfg.titleEn}
                      onChange={(e) =>
                        updateInnerPage(
                          pageId,
                          isAr ? { titleAr: e.target.value } : { titleEn: e.target.value },
                        )
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#1D7893]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#354E68]">
                      {isAr ? "الوصف الفرعي للهيرو" : "Hero Subheading"}
                    </label>
                    <textarea
                      rows={3}
                      value={isAr ? pageCfg.subtitleAr : pageCfg.subtitleEn}
                      onChange={(e) =>
                        updateInnerPage(
                          pageId,
                          isAr ? { subtitleAr: e.target.value } : { subtitleEn: e.target.value },
                        )
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#1D7893]"
                    />
                  </div>
                </div>

                {/* Hero Banner Image */}
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold text-[#0B1F35]">
                    <ImageIcon size={13} />
                    <span>{isAr ? "صورة الهيرو بانر" : "Hero Banner Image"}</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={pageCfg.heroImage}
                      onChange={(e) => updateInnerPage(pageId, { heroImage: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#1D7893]"
                    />
                    <input
                      ref={fileRef}
                      type="file"
                      accept="image/*"
                      onChange={handleUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold hover:bg-slate-50"
                    >
                      <Upload size={13} />
                      <span>{isAr ? "رفع" : "Upload"}</span>
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {CURATED_IMAGES.slice(0, 8).map((img) => (
                      <button
                        key={img.id}
                        type="button"
                        onClick={() => updateInnerPage(pageId, { heroImage: img.src })}
                        className="rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-semibold text-[#263F59] hover:border-[#1D7893] hover:text-[#0B1F35]"
                      >
                        {isAr ? img.labelAr : img.labelEn}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Page Colors */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#354E68]">
                      {isAr ? "لون خلفية الصفحة" : "Page Background"}
                    </label>
                    <input
                      type="color"
                      value={pageCfg.bgColor || "#FFFFFF"}
                      onChange={(e) => updateInnerPage(pageId, { bgColor: e.target.value })}
                      className="h-10 w-full cursor-pointer rounded-xl border border-slate-300 bg-white p-1"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#354E68]">
                      {isAr ? "لون النص" : "Text Color"}
                    </label>
                    <input
                      type="color"
                      value={pageCfg.textColor || "#0B1F35"}
                      onChange={(e) => updateInnerPage(pageId, { textColor: e.target.value })}
                      className="h-10 w-full cursor-pointer rounded-xl border border-slate-300 bg-white p-1"
                    />
                  </div>
                </div>

                {/* Optional Page-Specific Content Controls */}
                {extraEditorControls ? (
                  <div className="space-y-4 border-t border-slate-200 pt-4">
                    {extraEditorControls}
                  </div>
                ) : null}
              </div>

              <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => {
                    resetInnerPage(pageId);
                    notify(isAr ? "تمت استعادة الإعدادات الافتراضية" : "Reset to defaults", "success");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold text-[#354E68] hover:bg-slate-50"
                >
                  <RotateCcw size={13} />
                  <span>{isAr ? "استعادة الافتراضي" : "Reset"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="rounded-xl bg-[#112E4D] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#19406B]"
                >
                  {isAr ? "تم" : "Done"}
                </button>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
