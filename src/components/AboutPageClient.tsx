"use client";

import Image from "next/image";
import { Building2, Image as ImageIcon, LayoutDashboard, ShoppingBag, Store, Upload } from "lucide-react";
import { useRef } from "react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import {
  CURATED_IMAGES,
  DEFAULT_INNER_PAGES,
  useStoreCustomizer,
} from "@/lib/storeCustomizer";
import { PageHero } from "./PageHero";
import { Reveal } from "./Reveal";
import { Partners } from "./Partners";
import { OfferBanner } from "./OfferBanner";
import { SuccessLink } from "./landing/SuccessLink";

const PILLAR_ICONS = [LayoutDashboard, Store, ShoppingBag];

export function AboutPageClient({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const t = getDict(locale);
  const { config, notify, updateInnerPage } = useStoreCustomizer();
  const storyFileRef = useRef<HTMLInputElement>(null);

  const about = config.innerPages?.about ?? DEFAULT_INNER_PAGES.about;
  const defaults = DEFAULT_INNER_PAGES.about;

  const storyImg = about.storyImage || defaults.storyImage || "/images/souq-hero-flagship.webp";
  const isExternalStory = storyImg.startsWith("data:") || storyImg.startsWith("http");

  const missionTitle = isAr
    ? about.missionTitleAr || defaults.missionTitleAr || t.aboutMissionTitle
    : about.missionTitleEn || defaults.missionTitleEn || t.aboutMissionTitle;
  const missionBody = isAr
    ? about.missionBodyAr || defaults.missionBodyAr || t.aboutMissionBody
    : about.missionBodyEn || defaults.missionBodyEn || t.aboutMissionBody;
  const valuesTitle = isAr
    ? about.valuesTitleAr || defaults.valuesTitleAr || t.aboutValuesTitle
    : about.valuesTitleEn || defaults.valuesTitleEn || t.aboutValuesTitle;
  const values = isAr
    ? about.valuesAr?.length
      ? about.valuesAr
      : defaults.valuesAr ?? []
    : about.valuesEn?.length
      ? about.valuesEn
      : defaults.valuesEn ?? [];
  const modelTitle = isAr
    ? about.modelTitleAr || defaults.modelTitleAr || t.aboutModelTitle
    : about.modelTitleEn || defaults.modelTitleEn || t.aboutModelTitle;
  const pillars = about.pillars?.length ? about.pillars : defaults.pillars ?? [];

  const handleStoryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateInnerPage("about", { storyImage: reader.result });
        notify(isAr ? "تم تحديث صورة القصة" : "Story photo updated", "success");
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  return (
    <div
      className="transition-colors duration-200"
      style={{
        backgroundColor:
          about.bgColor || (config.pageBgColor || config.pageBgImage ? "transparent" : "#FFFFFF"),
        color: about.textColor || "#0B1F35",
      }}
    >
      <PageHero
        locale={locale}
        pageId="about"
        title={t.aboutPageTitle}
        subtitle={t.aboutPageSub}
        eyebrow={t.brand}
        image={about.heroImage}
        breadcrumbLabel={isAr ? about.titleAr : about.titleEn}
        extraEditorControls={
          <>
            <h4 className="text-xs font-black uppercase tracking-wider text-[#1D7893]">
              {isAr ? "صورة ومحتوى صفحة من نحن" : "About Page Story & Pillars"}
            </h4>

            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#354E68]">
                <ImageIcon size={13} />
                <span>{isAr ? "صورة قسم الرسالة" : "Story Feature Photo"}</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={storyImg}
                  onChange={(e) => updateInnerPage("about", { storyImage: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#1D7893]"
                />
                <input
                  ref={storyFileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleStoryUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => storyFileRef.current?.click()}
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold hover:bg-slate-50"
                >
                  <Upload size={13} />
                  <span>{isAr ? "رفع" : "Upload"}</span>
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {CURATED_IMAGES.slice(0, 6).map((img) => (
                  <button
                    key={`story-${img.id}`}
                    type="button"
                    onClick={() => updateInnerPage("about", { storyImage: img.src })}
                    className="rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-semibold text-[#263F59] hover:border-[#1D7893]"
                  >
                    {isAr ? img.labelAr : img.labelEn}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#354E68]">
                {isAr ? "عنوان الرسالة" : "Mission Title"}
              </label>
              <input
                type="text"
                value={missionTitle}
                onChange={(e) =>
                  updateInnerPage(
                    "about",
                    isAr ? { missionTitleAr: e.target.value } : { missionTitleEn: e.target.value },
                  )
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#1D7893]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#354E68]">
                {isAr ? "نص الرسالة" : "Mission Description"}
              </label>
              <textarea
                rows={3}
                value={missionBody}
                onChange={(e) =>
                  updateInnerPage(
                    "about",
                    isAr ? { missionBodyAr: e.target.value } : { missionBodyEn: e.target.value },
                  )
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#1D7893]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#354E68]">
                {isAr ? "عنوان القيم الأساسية" : "Core Values Heading"}
              </label>
              <input
                type="text"
                value={valuesTitle}
                onChange={(e) =>
                  updateInnerPage(
                    "about",
                    isAr ? { valuesTitleAr: e.target.value } : { valuesTitleEn: e.target.value },
                  )
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#1D7893]"
              />
              <div className="mt-2 space-y-2">
                {values.map((val, idx) => (
                  <input
                    key={idx}
                    type="text"
                    value={val}
                    onChange={(e) => {
                      const next = [...values];
                      next[idx] = e.target.value;
                      updateInnerPage(
                        "about",
                        isAr ? { valuesAr: next } : { valuesEn: next },
                      );
                    }}
                    className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs outline-none focus:border-[#1D7893]"
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#354E68]">
                {isAr ? "عنوان قسم المنظومة (3 ركائز)" : "Platform Pillars Heading"}
              </label>
              <input
                type="text"
                value={modelTitle}
                onChange={(e) =>
                  updateInnerPage(
                    "about",
                    isAr ? { modelTitleAr: e.target.value } : { modelTitleEn: e.target.value },
                  )
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#1D7893]"
              />
              <div className="mt-2 space-y-3">
                {pillars.map((p, idx) => (
                  <div key={idx} className="space-y-1.5 rounded-xl border border-slate-200 p-3">
                    <input
                      type="text"
                      value={isAr ? p.titleAr : p.titleEn}
                      onChange={(e) => {
                        const next = pillars.map((item, i) =>
                          i === idx
                            ? isAr
                              ? { ...item, titleAr: e.target.value }
                              : { ...item, titleEn: e.target.value }
                            : item,
                        );
                        updateInnerPage("about", { pillars: next });
                      }}
                      className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-bold outline-none focus:border-[#1D7893]"
                    />
                    <textarea
                      rows={2}
                      value={isAr ? p.bodyAr : p.bodyEn}
                      onChange={(e) => {
                        const next = pillars.map((item, i) =>
                          i === idx
                            ? isAr
                              ? { ...item, bodyAr: e.target.value }
                              : { ...item, bodyEn: e.target.value }
                            : item,
                        );
                        updateInnerPage("about", { pillars: next });
                      }}
                      className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-[#1D7893]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </>
        }
      />

      <OfferBanner locale={locale} />

      <section className="souq-section">
        <div className="souq-container grid items-center gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="sp-media-stage relative overflow-hidden rounded-[var(--radius-xl)] shadow-[0_30px_80px_-24px_rgba(17,46,77,0.28)]">
              {isExternalStory ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={storyImg}
                  alt={missionTitle}
                  referrerPolicy="no-referrer"
                  className="h-full min-h-[340px] w-full object-cover"
                />
              ) : (
                <Image
                  src={storyImg}
                  alt={missionTitle}
                  width={900}
                  height={700}
                  referrerPolicy="no-referrer"
                  className="h-full min-h-[340px] w-full object-cover"
                />
              )}
              <div className="absolute inset-x-0 bottom-0 z-[3] bg-gradient-to-t from-[rgba(17,46,77,0.9)] to-transparent p-7 text-white">
                <p className="font-display text-2xl font-black">{t.brand}</p>
                <p className="mt-1 text-sm text-white/80">{t.footerTagline}</p>
              </div>
            </div>
          </Reveal>
          <div className="space-y-5">
            <Reveal delay={0.08}>
              <div className="sp-sweep-card p-7">
                <span
                  className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl"
                  style={{ background: "var(--souq-primary)", color: "var(--souq-accent-soft)" }}
                >
                  <Building2 size={20} strokeWidth={2.15} />
                </span>
                <h2 className="font-display text-2xl font-black text-[color:var(--souq-primary)]">
                  {missionTitle}
                </h2>
                <p className="mt-3 font-medium leading-relaxed text-[color:var(--souq-text-muted)]">
                  {missionBody}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="sp-sweep-card sp-sweep-card-mist p-7">
                <h2 className="font-display text-2xl font-black text-[color:var(--souq-primary)]">
                  {valuesTitle}
                </h2>
                <ul className="mt-4 space-y-3">
                  {values.map((v, idx) => (
                    <li key={idx} className="flex gap-3 text-[color:var(--souq-primary)]">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[color:var(--souq-gold)]" />
                      <span>{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="souq-section" style={{ background: "var(--souq-mist)" }}>
        <div className="souq-container">
          <Reveal>
            <h2 className="souq-title !text-[clamp(1.7rem,3.5vw,2.4rem)]">{modelTitle}</h2>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {pillars.map((pillar, i) => {
              const Icon = PILLAR_ICONS[i] ?? Store;
              const title = isAr ? pillar.titleAr : pillar.titleEn;
              const body = isAr ? pillar.bodyAr : pillar.bodyEn;
              return (
                <Reveal key={i} delay={i * 0.08}>
                  <article className="sp-sweep-card h-full p-7">
                    <span className="font-display text-xs font-black text-[color:var(--souq-gold)]">
                      0{i + 1}
                    </span>
                    <span
                      className="mb-4 mt-3 flex h-11 w-11 items-center justify-center rounded-2xl"
                      style={{ background: "var(--souq-mist)", color: "var(--souq-primary)" }}
                    >
                      <Icon size={20} strokeWidth={2.15} />
                    </span>
                    <h3 className="font-display text-xl font-black text-[color:var(--souq-primary)]">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--souq-text-muted)]">
                      {body}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <SuccessLink
              href={`/${locale}/contact`}
              className="btn btn-primary btn-shine"
              successLabel={t.clickSuccess}
            >
              {t.ctaRequestInvite}
            </SuccessLink>
          </div>
        </div>
      </section>

      <Partners locale={locale} />
    </div>
  );
}
