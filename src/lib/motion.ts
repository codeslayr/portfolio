import type { Transition, Variants } from "framer-motion";

export const crispEase: Transition = {
  duration: 0.38,
  ease: [0.22, 1, 0.36, 1],
};

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: crispEase,
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};
