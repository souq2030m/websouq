"use client";

import { Boxes, Languages, ShieldCheck, Sparkles, Wallet, Truck } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { FullBleedMedia, ModernSweepCard } from "@/components/MotionPrimitives";
import { Reveal } from "@/components/Reveal";
import { SectionIconView, useSectionConfig } from "@/lib/storeCustomizer";

export function BentoBuild({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const { section } = useSectionConfig("bentoBuild");
  const title = section.customTitle || t.bentoTitle;
  const body = section.customSubtitle || t.bentoBody;
  const featuredImg = section.image || "/images/souq-coffee.webp";

  const tiles = [
    { icon: ShieldCheck, title: t.bento1Title, body: t.bento1Body, className: "md:col-span-2 md:row-span-2", variant: "navy" as const },
    { icon: Languages, title: t.bento2Title, body: t.bento2Body, className: "", variant: "white" as const },
    { icon: Wallet, title: t.bento3Title, body: t.bento3Body, className: "", variant: "white" as const },
    { icon: Truck, title: t.bento4Title, body: t.bento4Body, className: "md:col-span-1", variant: "white" as const },
    { icon: Boxes, title: t.bento5Title, body: t.bento5Body, className: "md:col-span-1", variant: "white" as const },
    { icon: Sparkles, title: t.bento6Title, body: t.bento6Body, className: "md:col-span-2", variant: "mist" as const },
  ];

  return (
    <section className="souq-section" style={{ background: "var(--souq-mist)" }}>
      <div className="souq-container">
        <div className="mb-10 grid gap-8 lg:grid-cols-[1fr_0.45fr] lg:items-end">
          <Reveal className="max-w-2xl">
            <p className="souq-eyebrow flex items-center gap-2">
              <SectionIconView name={section.icon} size={15} style={{ color: "var(--souq-gold)" }} />
              <span>{t.bentoEyebrow}</span>
            </p>
            <h2 className="souq-title !text-[clamp(1.75rem,3.6vw,2.55rem)]">{title}</h2>
            <p className="souq-lead">{body}</p>
          </Reveal>
          <FullBleedMedia
            src={featuredImg}
            alt={title}
            aspectClass="hidden aspect-[16/10] rounded-[var(--radius-xl)] shadow-[0_24px_60px_-24px_rgba(17,46,77,0.28)] lg:block"
            direction="right"
            scrim="subtle"
          />
        </div>

        <div className="grid auto-rows-[minmax(150px,auto)] gap-5 md:grid-cols-4">
          {tiles.map((tile, i) => {
            const Icon = tile.icon;
            const isNavy = tile.variant === "navy";
            return (
              <ModernSweepCard
                key={tile.title}
                variant={tile.variant}
                delay={0.05 * i}
                className={`flex flex-col justify-between p-7 ${tile.className}`}
              >
                <span
                  className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl"
                  style={{
                    background: isNavy ? "rgba(124,200,206,0.18)" : "var(--souq-mist)",
                    color: isNavy ? "var(--souq-accent-soft)" : "var(--souq-primary)",
                  }}
                >
                  <Icon size={19} strokeWidth={2.1} />
                </span>
                <div>
                  <h3
                    className={`font-display text-lg font-extrabold ${
                      isNavy ? "text-white" : "text-[color:var(--souq-primary)]"
                    }`}
                  >
                    {tile.title}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isNavy ? "text-white/80" : "text-[color:var(--souq-text-muted)]"
                    }`}
                  >
                    {tile.body}
                  </p>
                </div>
              </ModernSweepCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
