export const animationDurations = {
  fast: 150,
  normal: 300,
  slow: 500,
} as const;

export const animationTimings = {
  easeInOut: 'ease-in-out',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  linear: 'linear',
} as const;

export const springConfigs = {
  gentle: {
    damping: 20,
    stiffness: 90,
  },
  snappy: {
    damping: 15,
    stiffness: 150,
  },
  bouncy: {
    damping: 10,
    stiffness: 100,
  },
} as const;
