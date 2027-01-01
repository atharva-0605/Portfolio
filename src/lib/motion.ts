import type { Transition, Variants } from "framer-motion";

/**
 * Shared motion tokens for Framer Motion & GSAP consistency.
 */
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_SPRING: Transition = {
  type: "spring",
  stiffness: 340,
  damping: 28,
  mass: 0.7,
};

export const MOTION_DURATION = {
  fast: 0.2,
  base: 0.45,
  slow: 0.75,
  preloader: 1.5,
} as const;

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

export const fadeUpItemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.base,
      ease: MOTION_EASE,
    },
  },
};

export const clipRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    clipPath: "inset(12% 0% 0% 0% round 1rem)",
  },
  visible: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0% round 1rem)",
    transition: {
      duration: MOTION_DURATION.slow,
      ease: MOTION_EASE,
    },
  },
};

export const mobileMenuVariants: Variants = {
  closed: {
    opacity: 0,
    y: -12,
    transition: { duration: 0.18, ease: MOTION_EASE },
  },
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: MOTION_EASE },
  },
};
