"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Ultra-fast GPU-composited scroll reveal (zero synchronous reflow, zero scroll jank).
 * Reveals cleanly once as the section approaches the viewport and disconnects immediately.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 14,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reduce || typeof IntersectionObserver === "undefined") {
      el.classList.add("is-revealed");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add("is-revealed");
            io.unobserve(el);
          }
        }
      },
      { threshold: 0.04, rootMargin: "90px 0px -2% 0px" },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  const style = {
    "--reveal-delay": `${delay}s`,
    "--reveal-y-base": `${y}px`,
  } as CSSProperties;

  return (
    <div ref={ref} className={`reveal-on-scroll ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}
