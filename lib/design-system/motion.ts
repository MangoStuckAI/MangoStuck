import type { Variants, Transition } from "framer-motion";

export const easing = {
  smooth: [0.22, 1, 0.36, 1] as const,
  enter: [0.16, 1, 0.3, 1] as const,
  exit: [0.7, 0, 0.84, 0] as const,
};

export const duration = {
  fast: 0.2,
  base: 0.4,
  slow: 0.7,
  slower: 1.1,
};

export const transitions = {
  base: {
    duration: duration.base,
    ease: easing.smooth,
  } satisfies Transition,
  slow: {
    duration: duration.slow,
    ease: easing.enter,
  } satisfies Transition,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: easing.enter },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: duration.slow, ease: easing.enter },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: duration.base, ease: easing.smooth },
  },
};

export const staggerContainer = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

export const viewport = { once: true, margin: "-80px" };
