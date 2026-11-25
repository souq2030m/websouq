"use client";

import Image from "next/image";
import { motion } from "motion/react";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle: string;
};

export function PageHero({ eyebrow, title, subtitle }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-[color:var(--souq-border)]">
      <div className="hero-media" aria-hidden>
        <Image src="/images/hero-souq-office.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="hero-sheen" />
      </div>
      <div className="souq-container relative z-10 py-16 md:py-24">
        <motion.div
          className="page-hero-panel"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow ? <p className="souq-eyebrow">{eyebrow}</p> : null}
          <h1 className="souq-title !mt-2 max-w-3xl !text-[clamp(1.85rem,4vw,2.8rem)]">{title}</h1>
          <p className="souq-lead">{subtitle}</p>
        </motion.div>
      </div>
    </section>
  );
}
