"use client";

import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import type { Locale } from "@/i18n/config";
import { scrollViewport } from "@/lib/motion";
import { getDict } from "@/i18n/dictionary";
import { siteConfig } from "@/lib/env";
import { SuccessLink } from "./landing/SuccessLink";

type Props = {
  locale: Locale;
  showHeader?: boolean;
  limit?: number;
};

export function ProjectPortfolio({ locale, showHeader = true, limit }: Props) {
  const t = getDict(locale);
  const isAr = locale === "ar";
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, scrollViewport);

  const projects = [
    {
      img: "/images/project-gifts.jpg",
      name: isAr ? t.project1NameAr : t.project1Name,
      cat: t.project1Cat,
      body: t.project1Body,
      href: siteConfig.liveStores.flowers,
      tag: t.portfolioLive,
    },
    {
      img: "/images/project-coffee.jpg",
      name: isAr ? t.project2NameAr : t.project2Name,
      cat: t.project2Cat,
      body: t.project2Body,
      href: siteConfig.liveStores.coffee,
      tag: t.portfolioLive,
    },
    {
      img: "/images/project-auto.jpg",
      name: isAr ? t.project3NameAr : t.project3Name,
      cat: t.project3Cat,
      body: t.project3Body,
      href: siteConfig.liveStores.auto,
      tag: t.portfolioLive,
    },
  ].slice(0, limit ?? 3);

  return (
    <section ref={ref} className="souq-section portfolio-section">
      <div className="souq-container">
        {showHeader ? (
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="section-head max-w-2xl">
              <p className="souq-eyebrow">{t.portfolioEyebrow}</p>
              <h2 className="souq-title !text-[clamp(1.7rem,3.5vw,2.45rem)]">{t.portfolioTitle}</h2>
              <p className="souq-lead">{t.portfolioSub}</p>
            </div>
            <SuccessLink href={`/${locale}/projects`} className="btn btn-ghost" successLabel={t.clickSuccess}>
              {t.projectsPreviewCta}
              <ArrowUpRight size={16} />
            </SuccessLink>
          </div>
        ) : null}

        <div className="portfolio-grid">
          {projects.map((p, i) => (
            <motion.a
              key={p.href}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`portfolio-card ${i === 0 ? "portfolio-card-featured" : ""}`}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.6, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="portfolio-media">
                <Image src={p.img} alt={p.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                <div className="portfolio-veil" />
                <span className="portfolio-live">{p.tag}</span>
              </div>
              <div className="portfolio-body">
                <p className="portfolio-cat">{p.cat}</p>
                <h3 className="portfolio-name">{p.name}</h3>
                <p className="portfolio-desc">{p.body}</p>
                <span className="portfolio-link">
                  {t.projectVisit}
                  <ExternalLink size={14} />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
