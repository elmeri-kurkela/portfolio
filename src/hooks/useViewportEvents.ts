import { useEffectEvent, useLayoutEffect } from 'react'

export type ViewportCause = 'init' | 'scroll' | 'resize'

/**
 * Calls the handler once on mount, before the first paint, and on every scroll and resize.
 * The handler must only set state when something actually changed,
 * so scrolling does not re-render React on every frame.
 */
export function useViewportEvents(onChange: (cause: ViewportCause) => void) {
  const handle = useEffectEvent(onChange)

  useLayoutEffect(() => {
    const onScroll = () => handle('scroll')
    const onResize = () => handle('resize')

    handle('init')
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])
}
