const query = '(prefers-reduced-motion: reduce)'

/** Read on demand, so a change in the setting never causes a re-render. */
export function prefersReducedMotion(): boolean {
  return window.matchMedia(query).matches
}
