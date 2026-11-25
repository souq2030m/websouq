"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Headphones, Play, Rocket, ShieldCheck, Gauge, Zap } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { SuccessLink } from "./landing/SuccessLink";

export function Hero({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const isAr = locale === "ar";
  const reduce = useReducedMotion();

  const feats = [
    { icon: Zap, label: t.heroFeatSpeed },
    { icon: ShieldCheck, label: t.heroFeatSecure },
    { icon: Gauge, label: t.heroFeatManage },
    { icon: Headphones, label: t.heroFeatSupport },
  ] as const;

  return (
    <section className="hero-agency relative overflow-hidden">
      <div className="hero-agency-bg" aria-hidden />

      <div className="souq-container relative z-10 grid items-center gap-8 py-10 md:gap-10 md:py-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 lg:py-16">
        <motion.div
          className="hero-agency-copy order-2 lg:order-1"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
        >
          <p className="hero-agency-badge">{t.heroBadge}</p>

          <h1 className="hero-agency-title">
            <span className={isAr ? "brand-wordmark-ar" : "brand-wordmark-en"}>
              {isAr ? "سوق" : "SOUQ"}
            </span>
            <span className="hero-agency-headline">{t.heroTitle}</span>
          </h1>

          <p className="hero-agency-lead">{t.heroSub}</p>

          <ul className="hero-agency-feats">
            {feats.map(({ icon: Icon, label }) => (
              <li key={label}>
                <span className="hero-agency-feat-icon" aria-hidden>
                  <Icon size={16} />
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ul>

          <div className="btn-row mt-7">
            <SuccessLink
              href={`/${locale}/contact`}
              className="btn btn-dark btn-shine"
              successLabel={t.clickSuccess}
            >
              <Rocket size={17} />
              {t.ctaStartFree}
            </SuccessLink>
            <SuccessLink
              href={`/${locale}/projects`}
              className="btn btn-ghost"
              successLabel={t.clickSuccess}
            >
              <Play size={16} />
              {t.ctaWatchDemo}
            </SuccessLink>
          </div>
        </motion.div>

        <motion.div
          className="hero-agency-visual order-1 lg:order-2"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: reduce ? 0 : 0.05, ease: "easeOut" }}
        >
          <div className="hero-agency-visual-frame">
            <Image
              src="/images/hero-souq-dashboard.jpg"
              alt={t.heroTitle}
              width={1280}
              height={720}
              priority
              sizes="(max-width: 1024px) 92vw, 560px"
              quality={72}
              className="hero-agency-visual-img"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
