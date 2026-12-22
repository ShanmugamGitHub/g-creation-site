export const MOTION_DURATIONS = {
  microMs: 180,
  uiMs: 240,
  panelMs: 300,
  visualMs: 480,
  revealMs: 500,
} as const;

export const MOTION_EASINGS = {
  editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
  ui: "cubic-bezier(0.16, 1, 0.3, 1)",
} as const;

export const REVEAL_CONFIG = {
  threshold: 0.12,
  rootMargin: "0px 0px -40px 0px",
  distancePx: 16,
} as const;

export const HERO_DEPTH_CONFIG = {
  maxTiltDeg: 2.5,
  maxScrollShiftPx: 24,
  maxScrollScaleDelta: 0.025,
  lerpFactor: 0.08,
  scrollLerpFactor: 0.14,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
