"use client";

export function canUseFinePointer() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: fine)").matches;
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function canUseMotionFX() {
  return canUseFinePointer() && !prefersReducedMotion();
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}
