export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function applyMotionPreference(reduced: boolean): void {
  document.documentElement.dataset.reducedMotion = reduced ? "true" : "false";
}
