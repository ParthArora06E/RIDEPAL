import type { Variants, Transition } from 'framer-motion';

export const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const TRANSITION_EDITORIAL: Transition = {
  duration: 0.85,
  ease: EASE_EDITORIAL,
};

export const TRANSITION_FAST: Transition = {
  duration: 0.4,
  ease: EASE_EDITORIAL,
};

export const fadeUpVariant: Variants = {
  hidden: {
    opacity: 0,
    y: 32,
  },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: custom * 0.08,
      ease: EASE_EDITORIAL,
    },
  }),
};

export const maskRevealVariant: Variants = {
  hidden: {
    y: '110%',
    opacity: 0,
  },
  visible: (custom = 0) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.9,
      delay: custom * 0.06,
      ease: EASE_EDITORIAL,
    },
  }),
};

export const scaleRevealVariant: Variants = {
  hidden: {
    scale: 1.08,
    opacity: 0,
  },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 1.1,
      ease: EASE_EDITORIAL,
    },
  },
};

export const staggerContainerVariant: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
