import type { Variants } from "framer-motion";

export const ease = {
  out: [0.16, 1, 0.3, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
};

/** Seconds. Keep UI motion within 150-600 ms. */
export const duration = { fast: 0.15, base: 0.3, slow: 0.6 };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: ease.out },
  },
};
