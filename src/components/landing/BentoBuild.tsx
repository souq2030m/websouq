"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { Boxes, Languages, ShieldCheck, Sparkles, Wallet, Truck } from "lucide-react";
import { useRef } from "react";
import type { Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionary";

export function BentoBuild({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  const tiles = [
    { icon: ShieldCheck, title: t.bento1Title, body: t.bento1Body, className: "md:col-span-2 md:row-span-2" },
    { icon: Languages, title: t.bento2Title, body: t.bento2Body, className: "" },
    { icon: Wallet, title: t.bento3Title, body: t.bento3Body, className: "" },
    { icon: Truck, title: t.bento4Title, body: t.bento4Body, className: "md:col-span-1" },
    { icon: Boxes, title: t.bento5Title, body: t.bento5Body, className: "md:col-span-1" },
    { icon: Sparkles, title: t.bento6Title, body: t.bento6Body, className: "md:col-span-2" },
  ];

  return (
    <section ref={ref} className="souq-section" style={{ background: "var(--bg-section-alt)" }}>
      <div className="souq-container">
        <div className="mb-8 grid gap-8 lg:grid-cols-[1fr_0.42fr] lg:items-end">
          <div className="max-w-2xl">
            <p className="souq-eyebrow">{t.bentoEyebrow}</p>
            <h2 className="souq-title !text-[clamp(1.7rem,3.5vw,2.4rem)]">{t.bentoTitle}</h2>
            <p className="souq-lead">{t.bentoBody}</p>
          </div>
          <motion.div
            className="relative hidden aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] border border-[color:var(--souq-border)] lg:block"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.75 }}
          >
            <Image src="/images/project-coffee.jpg" alt="" fill sizes="320px" className="object-cover" />
          </motion.div>
        </div>

        <div className="grid auto-rows-[minmax(140px,auto)] gap-4 md:grid-cols-4">
          {tiles.map((tile, i) => {
            const Icon = tile.icon;
            return (
              <motion.article
                key={tile.title}
                className={`bento-tile ${tile.className}`}
                initial={{ opacity: 0, y: 32, scale: 0.97 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : undefined}
                transition={{ duration: 0.6, delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
              >
                <span className="icon-badge mb-3">
                  <Icon size={18} strokeWidth={2.15} />
                </span>
                <h3 className="font-display text-lg font-bold text-[color:var(--souq-deep)]">{tile.title}</h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[color:rgba(6,42,50,0.84)]">{tile.body}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}