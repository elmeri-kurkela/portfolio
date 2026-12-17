import { useLayoutEffect } from 'react'
import { prefersReducedMotion } from './motionPreference'

const REVEAL_LINE = 0.9

/**
 * Draws each [data-line] element once, when its top passes 90% of the
 * viewport height. Lines are hidden (html[data-plot-lines='armed']) only
 * after this runs, and never with reduced motion, so the page is complete
 * without it. See src/styles/plot-lines.css.
 */
export function usePlotLines() {
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return

    const root = document.documentElement
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const passed =
            entry.isIntersecting ||
            entry.boundingClientRect.top < window.innerHeight * REVEAL_LINE
          if (passed && entry.target instanceof HTMLElement) {
            entry.target.dataset.drawn = ''
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )

    root.dataset.plotLines = 'armed'
    document
      .querySelectorAll('[data-line]')
      .forEach((element) => observer.observe(element))

    return () => {
      observer.disconnect()
      delete root.dataset.plotLines
    }
  }, [])
}
