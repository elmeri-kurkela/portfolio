import { useLayoutEffect } from 'react'

const SAVE_DELAY_MS = 150

function readHashId(): string {
  const hash = window.location.hash.slice(1)
  try {
    return decodeURIComponent(hash)
  } catch {
    // A malformed escape such as "#%" is not a usable id.
    return ''
  }
}

function readSavedScroll(): number | null {
  const saved: unknown = (window.history.state as { scrollY?: unknown } | null)
    ?.scrollY
  return typeof saved === 'number' ? saved : null
}

/** Traversing history puts back the saved position. A new link click has none. */
function restoreSavedScroll(): boolean {
  const saved = readSavedScroll()
  if (saved === null) return false
  window.scrollTo({ top: saved, behavior: 'instant' })
  return true
}

function restoreInitialScroll() {
  if (restoreSavedScroll()) return
  const id = readHashId()
  document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
}

function saveScroll() {
  window.history.replaceState(
    {
      ...(window.history.state as object | null),
      scrollY: Math.round(window.scrollY),
    },
    '',
  )
}

/**
 * The page renders after the browser has tried to restore the scroll position
 * or jump to a #fragment, and in a production build that attempt can miss.
 * So restoration is done here instead: the position is stored in the history
 * entry and put back at once, whatever the CSS scroll-behavior is.
 */
export function useScrollRestoration() {
  useLayoutEffect(() => {
    window.history.scrollRestoration = 'manual'
    restoreInitialScroll()
    saveScroll()

    let timer: number | undefined
    const saveSoon = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(saveScroll, SAVE_DELAY_MS)
    }

    window.addEventListener('scroll', saveSoon, { passive: true })
    window.addEventListener('pagehide', saveScroll)
    window.addEventListener('popstate', restoreSavedScroll)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', saveSoon)
      window.removeEventListener('pagehide', saveScroll)
      window.removeEventListener('popstate', restoreSavedScroll)
    }
  }, [])
}
