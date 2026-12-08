import type { Transition, UseInViewOptions } from "motion/react";

/** Shared modern motion tokens — silky spring physics & compositor-friendly curves. */
export const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const easeSmooth: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const springSmooth: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 26,
  mass: 0.9,
};

export const springBouncy: Transition = {
  type: "spring",
  stiffness: 340,
  damping: 24,
  mass: 0.85,
};

export const revealTransition = {
  duration: 0.58,
  ease: easeOutExpo,
};

/** Bi-directional scroll: re-animate on enter cleanly with generous margin. */
export const scrollViewport: UseInViewOptions = {
  once: false,
  amount: 0.14,
  margin: "-30px 0px -30px 0px",
};

export const stagger = (i: number, base = 0.055) => ({
  duration: 0.52,
  delay: base * i,
  ease: easeOutExpo,
});

/** Enter / leave targets for scroll-linked motion. */
export function scrollState(
  inView: boolean,
  reduce: boolean | null,
  y = 18,
): { opacity: number; y: number; scale?: number } {
  if (reduce) return { opacity: 1, y: 0, scale: 1 };
  return inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y, scale: 0.985 };
}
