import { useEffect, useRef, useState } from 'react'
import { useViewportEvents } from './useViewportEvents'

const ACTIVE_LINE = 0.4
/** Keys that scroll the page. Tab and typing do not end a link's choice. */
const SCROLL_KEYS = new Set([
  ' ',
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
])

/**
 * Index of the last section whose top is above 40% of the viewport height,
 * or the last section at the end of the page.
 *
 * After a link to a section is followed, that section stays current, even
 * when the page ends before it can reach the line, until the visitor scrolls.
 */
export function useActiveSection(ids: string[]): number {
  const [activeIndex, setActiveIndex] = useState(0)
  const chosen = useRef<number | null>(null)

  useViewportEvents(() => {
    if (chosen.current !== null) {
      setActiveIndex(chosen.current)
      return
    }
    let next = 0
    ids.forEach((id, index) => {
      const section = document.getElementById(id)
      if (
        section &&
        section.getBoundingClientRect().top < window.innerHeight * ACTIVE_LINE
      ) {
        next = index
      }
    })
    const atEnd =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2
    setActiveIndex(atEnd ? ids.length - 1 : next)
  })

  useEffect(() => {
    const choose = (event: MouseEvent) => {
      const link = (event.target as Element).closest('a[href^="#"]')
      const index = link ? ids.indexOf(link.getAttribute('href')!.slice(1)) : -1
      if (index === -1) return
      chosen.current = index
      setActiveIndex(index)
    }
    const release = () => {
      chosen.current = null
    }
    const releaseOnScrollKey = (event: KeyboardEvent) => {
      if (SCROLL_KEYS.has(event.key)) release()
    }
    // A press on the scrollbar targets the root element.
    const releaseOnScrollbar = (event: PointerEvent) => {
      if (event.target === document.documentElement) release()
    }

    document.addEventListener('click', choose)
    window.addEventListener('wheel', release, { passive: true })
    window.addEventListener('touchstart', release, { passive: true })
    window.addEventListener('keydown', releaseOnScrollKey)
    window.addEventListener('pointerdown', releaseOnScrollbar)
    return () => {
      document.removeEventListener('click', choose)
      window.removeEventListener('wheel', release)
      window.removeEventListener('touchstart', release)
      window.removeEventListener('keydown', releaseOnScrollKey)
      window.removeEventListener('pointerdown', releaseOnScrollbar)
    }
  }, [ids])

  return activeIndex
}
