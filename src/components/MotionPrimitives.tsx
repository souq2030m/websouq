"use client";

import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { easeOutExpo } from "@/lib/motion";

export type SweepDirection = "up" | "down" | "left" | "right";

/**
 * Bidirectional GPU scroll-reveal wrapper (animates smoothly on BOTH scroll down & scroll up).
 * Never hides images behind clip-path — uses subtle translateY + opacity with quick settling.
 */
export function SweepReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.48,
  disabled = false,
  className = "",
  style,
}: {
  children: ReactNode;
  direction?: SweepDirection;
  delay?: number;
  duration?: number;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const reduce = useReducedMotion();
  if (reduce || disabled) {
    return (
      <div className={`sp-sweep-enter ${className}`} style={style}>
        {children}
      </div>
    );
  }

  const initialOffset =
    direction === "up"
      ? { y: 24, x: 0 }
      : direction === "down"
        ? { y: -24, x: 0 }
        : direction === "left"
          ? { x: 24, y: 0 }
          : { x: -24, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0.18, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ duration, delay: Math.min(delay, 0.22), ease: easeOutExpo }}
      className={`sp-sweep-enter ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function FullBleedMedia({
  src,
  alt,
  className = "",
  aspectClass = "aspect-[16/10] min-h-[240px]",
  scrim = "bottom",
  children,
}: {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  direction?: SweepDirection;
  delay?: number;
  disabled?: boolean;
  priority?: boolean;
  scrim?: "none" | "bottom" | "subtle" | "full";
  children?: ReactNode;
}) {
  return (
    <div
      className={`sp-media-stage group relative w-full overflow-hidden ${aspectClass} ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="eager"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {scrim === "bottom" ? (
        <div
          aria-hidden
          className="sp-media-scrim pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,31,53,0.03) 34%, rgba(11,31,53,0.74) 100%)",
          }}
        />
      ) : null}
      {scrim === "subtle" ? (
        <div
          aria-hidden
          className="sp-media-scrim pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,31,53,0.04) 0%, rgba(11,31,53,0.34) 100%)",
          }}
        />
      ) : null}
      {scrim === "full" ? (
        <div
          aria-hidden
          className="sp-media-scrim pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(160deg, rgba(11,31,53,0.44) 0%, rgba(11,31,53,0.76) 100%)",
          }}
        />
      ) : null}
      {children ? (
        <div className="absolute inset-0 z-[3] h-full w-full">{children}</div>
      ) : null}
    </div>
  );
}

export function ModernSweepCard({
  children,
  variant = "white",
  delay = 0,
  disabled = false,
  className = "",
  style,
}: {
  children: ReactNode;
  variant?: "white" | "navy" | "mist";
  delay?: number;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const reduce = useReducedMotion();
  const variantClass =
    variant === "navy"
      ? "sp-sweep-card sp-sweep-card-navy"
      : variant === "mist"
        ? "sp-sweep-card sp-sweep-card-mist"
        : "sp-sweep-card";

  if (reduce || disabled) {
    return (
      <div className={`${variantClass} ${className}`} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0.2, y: 22, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(delay, 0.18), ease: easeOutExpo }}
      className={`${variantClass} ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/**
 * Full-bleed editorial image card with bidirectional scroll motion & ZERO-OVERLAP hover content reveal.
 * Uses a real flex column inside the card so top badges and revealed bottom copy never collide.
 */
export function HoverRevealImageCard({
  src,
  alt,
  kicker,
  title,
  body,
  actionLabel,
  badge,
  aspectClass = "min-h-[300px]",
  className = "",
  href,
  external = false,
  onClick,
}: {
  src: string;
  alt: string;
  kicker?: string;
  title: string;
  body: string;
  actionLabel?: string;
  badge?: ReactNode;
  aspectClass?: string;
  className?: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
}) {
  const reduce = useReducedMotion();

  const inner = (
    <motion.div
      initial={reduce ? false : { opacity: 0.2, y: 22, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ duration: 0.48, ease: easeOutExpo }}
      onClick={onClick}
      className={`sp-hover-card group relative flex w-full min-h-[280px] flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] ${aspectClass} ${
        onClick ? "cursor-pointer" : ""
      } ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="eager"
        decoding="async"
        className="sp-hover-card-img absolute inset-0 h-full w-full object-cover"
      />
      <div className="sp-hover-card-scrim pointer-events-none absolute inset-0 z-[1]" aria-hidden />
      <div className="sp-hover-card-sheen pointer-events-none absolute inset-0 z-[2]" aria-hidden />

      {/* Top slot in normal flex flow — NEVER overlaps bottom content on hover */}
      <div className="relative z-[4] flex items-start justify-between gap-2 p-5 pb-2">
        {badge ? badge : <span className="h-2 w-2" aria-hidden />}
      </div>

      {/* Bottom content slot in normal flex flow — grows smoothly inside available space */}
      <div className="sp-hover-card-content relative z-[4] mt-auto p-5 pt-3 text-white sm:p-6 sm:pt-3">
        {kicker ? (
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[color:var(--souq-gold-soft)] drop-shadow-sm">
            {kicker}
          </p>
        ) : null}
        <h3 className="font-display mt-1 text-lg font-black leading-snug text-white drop-shadow-sm sm:text-xl">
          {title}
        </h3>
        <div className="sp-hover-card-reveal">
          <div className="overflow-hidden">
            <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-white/90 sm:text-sm">
              {body}
            </p>
            {actionLabel ? (
              <span className="mt-3 inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[color:var(--souq-accent-soft)]">
                <span>{actionLabel}</span>
                <span className="h-[2px] w-6 rounded-full bg-[var(--souq-gold)] transition-all duration-300 group-hover:w-10" />
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </motion.div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="block h-full no-underline"
      >
        {inner}
      </a>
    );
  }
  return inner;
}
