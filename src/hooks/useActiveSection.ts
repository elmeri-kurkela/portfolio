import { useState } from 'react'
import { useViewportEvents } from './useViewportEvents'

const ACTIVE_LINE = 0.4

/**
 * Index of the last section whose top is above 40% of the viewport height,
 * or the last section at the end of the page.
 */
export function useActiveSection(ids: string[]): number {
  const [activeIndex, setActiveIndex] = useState(0)

  useViewportEvents(() => {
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

  return activeIndex
}
