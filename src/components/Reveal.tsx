"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Bi-directional CSS scroll reveal (GPU-friendly).
 * Animates in on scroll down AND scroll up; hides again when leaving viewport.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 16,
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
      el.classList.remove("from-above");
      return;
    }

    el.style.setProperty("--reveal-y-base", `${y}px`);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;

        if (entry.isIntersecting) {
          const fromAbove = entry.boundingClientRect.top < window.innerHeight * 0.18;
          el.classList.toggle("from-above", fromAbove);
          // Force reflow so direction class applies before reveal
          void el.offsetWidth;
          el.classList.add("is-revealed");
          return;
        }

        el.classList.remove("is-revealed");
        // Prepare next enter direction from where the block exited
        el.classList.toggle("from-above", entry.boundingClientRect.top < 0);
      },
      { threshold: 0.14, rootMargin: "0px 0px -5% 0px" },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [reduce, y]);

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
