"use client";

import Link from "next/link";
import { ArrowUpRight, Link2, Mail, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { onboardingUrl, siteConfig } from "@/lib/env";
import { socialLinks } from "@/lib/social";
import { FullBleedMedia, ModernSweepCard } from "@/components/MotionPrimitives";
import { Reveal } from "@/components/Reveal";
import { SectionIconView, useSectionConfig } from "@/lib/storeCustomizer";
import { SuccessLink } from "./SuccessLink";

export function ContactInfo({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const { section } = useSectionConfig("contactInfo");
  const title = section.customTitle || t.infoTitle;
  const body = section.customSubtitle || t.infoBody;
  const heroImg = section.image || "/images/souq-onboarding.webp";
  const phoneTel = siteConfig.contactPhone.replace(/\s/g, "");

  const rows = [
    {
      icon: Mail,
      label: t.infoEmailLabel,
      value: siteConfig.leadEmail,
      href: `mailto:${siteConfig.leadEmail}`,
    },
    {
      icon: Phone,
      label: t.infoPhoneLabel,
      value: siteConfig.contactPhone,
      href: `tel:${phoneTel}`,
    },
    {
      icon: MessageCircle,
      label: t.infoWhatsappLabel,
      value: t.infoWhatsappValue,
      href: socialLinks.whatsapp,
    },
    {
      icon: Link2,
      label: t.infoOnboardLabel,
      value: t.infoOnboardValue,
      href: onboardingUrl(),
    },
  ];

  return (
    <section id="info" className="souq-section" style={{ background: "var(--souq-mist)" }}>
      <div className="souq-container">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <Reveal>
              <p className="souq-eyebrow flex items-center gap-2">
                <SectionIconView name={section.icon} size={15} style={{ color: "var(--souq-gold)" }} />
                <span>{t.infoEyebrow}</span>
              </p>
              <h2 className="souq-title !mt-2 !text-[clamp(1.75rem,3.5vw,2.55rem)]">{title}</h2>
              <p className="souq-lead">{body}</p>
            </Reveal>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {rows.map((row, i) => {
                const Icon = row.icon;
                return (
                  <ModernSweepCard
                    key={row.label}
                    variant={i === 3 ? "navy" : "white"}
                    delay={0.05 * i}
                    className="p-0"
                  >
                    <a
                      href={row.href}
                      target={row.href.startsWith("http") ? "_blank" : undefined}
                      rel={row.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-center justify-between gap-3 p-5 no-underline"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
                          style={{
                            background: i === 3 ? "rgba(124,200,206,0.2)" : i === 2 ? "color-mix(in oklab, var(--souq-gold) 18%, white)" : "var(--souq-mist)",
                            color: i === 3 ? "var(--souq-accent-soft)" : i === 2 ? "var(--souq-gold)" : "var(--souq-primary)",
                          }}
                        >
                          <Icon size={18} strokeWidth={2.1} />
                        </span>
                        <div className="min-w-0">
                          <span
                            className={`block text-xs font-bold ${
                              i === 3 ? "text-white/70" : "text-[color:var(--souq-text-muted)]"
                            }`}
                          >
                            {row.label}
                          </span>
                          <span
                            className={`mt-0.5 block truncate font-display text-sm font-extrabold ${
                              i === 3 ? "text-white" : "text-[color:var(--souq-primary)]"
                            }`}
                            dir={row.label === t.infoPhoneLabel ? "ltr" : undefined}
                          >
                            {row.value}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight
                        size={16}
                        className="shrink-0"
                        style={{ color: i === 3 ? "var(--souq-gold-soft)" : "var(--souq-gold)" }}
                      />
                    </a>
                  </ModernSweepCard>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <SuccessLink href={`/${locale}/contact`} className="btn btn-dark btn-shine" successLabel={t.clickSuccess}>
                {t.ctaRequestInvite}
              </SuccessLink>
              <Link href={onboardingUrl()} className="btn btn-gold" target="_blank" rel="noopener noreferrer">
                {t.infoRegisterCta}
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <FullBleedMedia
              src={heroImg}
              alt={t.infoImageTitle}
              aspectClass="h-full min-h-[380px] rounded-[var(--radius-xl)] shadow-[0_32px_80px_-24px_rgba(17,46,77,0.3)]"
              direction="up"
              scrim="bottom"
            >
              <div className="flex h-full flex-col justify-end p-7 text-white">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#112E4D]/82 px-3.5 py-1.5 text-xs font-extrabold text-[color:var(--souq-gold-soft)] backdrop-blur-md">
                  <ShieldCheck size={14} />
                  {t.brand}
                </span>
                <p className="mt-3 font-display text-2xl font-black text-white">{t.infoImageTitle}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/80">{t.infoImageBody}</p>
              </div>
            </FullBleedMedia>
          </div>
        </div>
      </div>
    </section>
  );
}
