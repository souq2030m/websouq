"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "motion/react";
import { ArrowUpRight, Link2, Mail, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { useRef } from "react";
import type { Locale } from "@/i18n/config";
import { scrollViewport } from "@/lib/motion";
import { getDict } from "@/i18n/dictionary";
import { onboardingUrl, siteConfig } from "@/lib/env";
import { socialLinks } from "@/lib/social";
import { SuccessLink } from "./SuccessLink";

export function ContactInfo({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, scrollViewport);
  const phoneTel = siteConfig.contactPhone.replace(/\s/g, "");

  const rows = [
    {
      icon: Mail,
      label: t.infoEmailLabel,
      value: siteConfig.leadEmail,
      href: `mailto:${siteConfig.leadEmail}`,
      tone: "teal" as const,
    },
    {
      icon: Phone,
      label: t.infoPhoneLabel,
      value: siteConfig.contactPhone,
      href: `tel:${phoneTel}`,
      tone: "teal" as const,
    },
    {
      icon: MessageCircle,
      label: t.infoWhatsappLabel,
      value: t.infoWhatsappValue,
      href: socialLinks.whatsapp,
      tone: "gold" as const,
    },
    {
      icon: Link2,
      label: t.infoOnboardLabel,
      value: t.infoOnboardValue,
      href: onboardingUrl(),
      tone: "deep" as const,
    },
  ];

  return (
    <section id="info" ref={ref} className="souq-section contact-section">
      <div className="souq-container">
        <div className="contact-shell">
          <motion.div
            className="contact-copy"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.65 }}
          >
            <p className="souq-eyebrow">{t.infoEyebrow}</p>
            <h2 className="souq-title !mt-2 !text-[clamp(1.7rem,3.4vw,2.45rem)]">{t.infoTitle}</h2>
            <p className="contact-lead">{t.infoBody}</p>

            <ul className="contact-channel-grid">
              {rows.map((row, i) => {
                const Icon = row.icon;
                return (
                  <motion.li
                    key={row.label}
                    initial={{ opacity: 0, y: 14 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                    transition={{ duration: 0.45, delay: 0.08 + i * 0.05 }}
                  >
                    <a
                      href={row.href}
                      target={row.href.startsWith("http") ? "_blank" : undefined}
                      rel={row.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className={`contact-channel contact-channel-${row.tone}`}
                    >
                      <span className="contact-channel-icon icon-badge !h-10 !w-10">
                        <Icon size={17} strokeWidth={2.15} />
                      </span>
                      <span className="contact-channel-text">
                        <span className="contact-channel-label">{row.label}</span>
                        <span className="contact-channel-value" dir={row.label === t.infoPhoneLabel ? "ltr" : undefined}>
                          {row.value}
                        </span>
                      </span>
                      <ArrowUpRight size={16} className="contact-channel-arrow" />
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <SuccessLink href={`/${locale}/contact`} className="btn btn-primary btn-shine" successLabel={t.clickSuccess}>
                {t.ctaRequestInvite}
              </SuccessLink>
              <Link href={onboardingUrl()} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                {t.infoRegisterCta}
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>

          <motion.aside
            className="contact-media"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.65, delay: 0.08 }}
          >
            <div className="contact-media-frame">
              <Image
                src="/images/office-contact.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover"
              />
              <div className="contact-media-veil" />
            </div>
            <div className="contact-media-caption">
              <span className="contact-caption-pill">
                <ShieldCheck size={14} />
                {t.brand}
              </span>
              <p className="contact-caption-title">{t.infoImageTitle}</p>
              <p className="contact-caption-body">{t.infoImageBody}</p>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
