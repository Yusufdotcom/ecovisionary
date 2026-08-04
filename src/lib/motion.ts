import type { Transition, Variants } from "framer-motion";

export const easeOut = [0.22, 1, 0.36, 1] as const;

export const revealTransition: Transition = {
  duration: 0.5,
  ease: easeOut,
};

export const staggerTransition = {
  staggerChildren: 0.08,
  delayChildren: 0.05,
};

/** Fade + slight upward slide for scroll/load reveals */
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: revealTransition,
  },
};

export const fadeUpReduced: Variants = {
  hidden: { opacity: 1, y: 0 },
  visible: { opacity: 1, y: 0, transition: { duration: 0 } },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: staggerTransition,
  },
};

export function getFadeUpVariants(reduced: boolean | null): Variants {
  return reduced ? fadeUpReduced : fadeUpVariants;
}
