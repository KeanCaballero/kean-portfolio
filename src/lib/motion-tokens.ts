export const motionTokens = {
  duration: {
    instant: 0.08,
    fast: 0.18,
    exit: 0.2,
    normal: 0.35,
    slow: 0.62,
    crawl: 0.95,
  },
  easing: {
    smooth: [0.22, 1, 0.36, 1] as const,
    sharp: [0.23, 1, 0.32, 1] as const,
    inOut: [0.77, 0, 0.175, 1] as const,
    bounce: [0.34, 1.56, 0.64, 1] as const,
    linear: [0, 0, 1, 1] as const,
  },
  distance: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 48,
  },
  scale: {
    subtle: 0.98,
    press: 0.96,
    pop: 1.03,
  },
  stagger: {
    tight: 0.05,
    default: 0.075,
    relaxed: 0.095,
  },
} as const;

export const springs = {
  snappy: { type: "spring" as const, stiffness: 320, damping: 30 },
  gentle: { type: "spring" as const, stiffness: 120, damping: 16 },
  bouncy: { type: "spring" as const, stiffness: 400, damping: 14 },
  instant: { type: "spring" as const, stiffness: 600, damping: 35 },
  release: { type: "spring" as const, stiffness: 200, damping: 20, restDelta: 0.001 },
  cursor: { type: "spring" as const, stiffness: 280, damping: 28, mass: 0.45 },
} as const;
