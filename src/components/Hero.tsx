"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Headphones, Play, Rocket, ShieldCheck, Gauge, Zap } from "lucide-react";
import { useMemo } from "react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";
import { easeOutExpo, stagger } from "@/lib/motion";
import { SuccessLink } from "./landing/SuccessLink";
import { WordRotator } from "./landing/WordRotator";
import { SalePings } from "./landing/SalePings";

export function Hero({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const isAr = locale === "ar";
  const reduce = useReducedMotion();

  const rotateWords = useMemo(
    () => [t.heroRotate1, t.heroRotate2, t.heroRotate3, t.heroRotate4],
    [t.heroRotate1, t.heroRotate2, t.heroRotate3, t.heroRotate4],
  );

  const pings = useMemo(
    () => [
      { city: t.pingCity1, product: t.pingProduct1, amount: t.pingAmount1 },
      { city: t.pingCity2, product: t.pingProduct2, amount: t.pingAmount2 },
      { city: t.pingCity3, product: t.pingProduct3, amount: t.pingAmount3 },
    ],
    [
      t.pingCity1,
      t.pingProduct1,
      t.pingAmount1,
      t.pingCity2,
      t.pingProduct2,
      t.pingAmount2,
      t.pingCity3,
      t.pingProduct3,
      t.pingAmount3,
    ],
  );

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
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: easeOutExpo }}
        >
          <motion.p
            className="hero-agency-badge"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease: easeOutExpo }}
          >
            {t.heroBadge}
          </motion.p>

          <h1 className="hero-agency-title">
            <motion.span
              className={isAr ? "brand-wordmark-ar" : "brand-wordmark-en"}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: easeOutExpo }}
            >
              {isAr ? "سوق" : "SOUQ"}
            </motion.span>
            <motion.span
              className="hero-agency-headline"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: easeOutExpo }}
            >
              {t.heroTitle}
            </motion.span>
          </h1>

          <motion.p
            className="hero-agency-hook"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: easeOutExpo }}
          >
            {t.heroHookBefore}{" "}
            <WordRotator words={rotateWords} className="hero-agency-rotate" />
            {t.heroHookAfter ? ` ${t.heroHookAfter}` : null}
          </motion.p>

          <motion.p
            className="hero-agency-lead"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: easeOutExpo }}
          >
            {t.heroSub}
          </motion.p>

          <ul className="hero-agency-feats">
            {feats.map(({ icon: Icon, label }, i) => (
              <motion.li
                key={label}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={stagger(i, 0.07)}
              >
                <span className="hero-agency-feat-icon" aria-hidden>
                  <Icon size={16} />
                </span>
                <span>{label}</span>
              </motion.li>
            ))}
          </ul>

          <motion.div
            className="btn-row mt-7"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36, ease: easeOutExpo }}
          >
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
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-agency-visual order-1 lg:order-2"
          initial={
            reduce
              ? false
              : { opacity: 0, y: 22, scale: 0.96, clipPath: "inset(14% 10% 14% 10% round 28px)" }
          }
          animate={{ opacity: 1, y: 0, scale: 1, clipPath: "inset(0% 0% 0% 0% round 28px)" }}
          transition={{ duration: 0.85, delay: reduce ? 0 : 0.1, ease: easeOutExpo }}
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
            <SalePings items={pings} label={t.salePingLabel} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
