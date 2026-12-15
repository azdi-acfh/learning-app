export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const SPRING_SNAPPY = {
  type: "spring",
  stiffness: 280,
  damping: 30,
  mass: 0.9,
} as const;

export const SPRING_SMOOTH = {
  type: "spring",
  stiffness: 220,
  damping: 28,
  mass: 1,
} as const;

export const PAGE_TRANSITION = {
  duration: 0.34,
  ease: EASE_OUT_EXPO,
} as const;

export const PANEL_TRANSITION = {
  duration: 0.22,
  ease: EASE_OUT_EXPO,
} as const;
