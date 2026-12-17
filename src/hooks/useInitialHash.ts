import { useLayoutEffect } from 'react'

function readHashId(): string {
  const hash = window.location.hash.slice(1)
  try {
    return decodeURIComponent(hash)
  } catch {
    // A malformed escape such as "#%" is not a usable id.
    return ''
  }
}

/**
 * The page renders after the browser has tried to jump to a #fragment,
 * so a link such as /#about would otherwise stay at the top.
 */
export function useInitialHash() {
  useLayoutEffect(() => {
    const id = readHashId()
    if (!id) return
    document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])
}
