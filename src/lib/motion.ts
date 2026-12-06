import type { UseInViewOptions } from "motion/react";

/** Shared motion tokens — keep landing animations consistent. */
export const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const revealTransition = {
  duration: 0.55,
  ease: easeOutExpo,
};

/** Bi-directional scroll: re-animate on enter from both directions. */
export const scrollViewport: UseInViewOptions = {
  once: false,
  amount: 0.2,
  margin: "-40px 0px -40px 0px",
};

export const stagger = (i: number, base = 0.06) => ({
  duration: 0.5,
  delay: base * i,
  ease: easeOutExpo,
});

/** Enter / leave targets for scroll-linked motion (mobile-light y). */
export function scrollState(
  inView: boolean,
  reduce: boolean | null,
  y = 18,
): { opacity: number; y: number; scale?: number } {
  if (reduce) return { opacity: 1, y: 0, scale: 1 };
  return inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y, scale: 0.985 };
}
