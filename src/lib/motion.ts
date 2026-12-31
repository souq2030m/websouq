import type { Transition, UseInViewOptions } from "motion/react";

/** Shared modern motion tokens — silky spring physics & compositor-friendly curves. */
export const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const springSmooth: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 26,
  mass: 0.9,
};

/** Bi-directional scroll: re-animate on enter cleanly with generous margin. */
export const scrollViewport: UseInViewOptions = {
  once: false,
  amount: 0.14,
  margin: "-30px 0px -30px 0px",
};
