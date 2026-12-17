import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from 'react'
import { animate } from 'motion'
import { prefersReducedMotion } from './motionPreference'
import { useViewportEvents, type ViewportCause } from './useViewportEvents'

type Bezier = [number, number, number, number]
type Animation = ReturnType<typeof animate>

interface Glide {
  animation: Animation
  element: HTMLElement
}

const EASE_OUT: Bezier = [0.3, 0.8, 0.3, 1]
const EASE_IN_OUT: Bezier = [0.5, 0, 0.2, 1]

const DOCK_OFFSET = 16
const DESKTOP_RAIL_MIN_WIDTH = 1024
const FADE_SECONDS = 0.3
/** Input that can start a scroll. A restored scroll position comes without any. */
const SCROLL_INPUT_EVENTS = ['wheel', 'touchstart', 'keydown', 'pointerdown']

interface StatusDockOptions {
  enabled: boolean
  /** The status in the fact list. */
  heroRef: RefObject<HTMLElement | null>
  /** The status link in the rail. */
  dockedRef: RefObject<HTMLElement | null>
  /** The top bar, used for the trigger below 1024px. */
  barRef: RefObject<HTMLElement | null>
  /** Receives focus if the docked link has it when it hides. */
  focusFallbackRef: RefObject<HTMLElement | null>
}

/**
 * Tracks whether the status has scrolled past the top and, when it changes
 * because of scrolling by the visitor, glides the incoming copy from the outgoing one:
 * down first, then across (and back across first, then up).
 * Both copies always keep their space, so measuring either is safe.
 */
export function useStatusDock({
  enabled,
  heroRef,
  dockedRef,
  barRef,
  focusFallbackRef,
}: StatusDockOptions): boolean {
  const [docked, setDocked] = useState(false)
  const cause = useRef<ViewportCause>('init')
  const shown = useRef(false)
  const visitorInput = useRef(false)
  const running = useRef<Glide | null>(null)

  useViewportEvents((viewportCause) => {
    const hero = heroRef.current
    if (!enabled || !hero) return
    const barBottom =
      window.innerWidth < DESKTOP_RAIL_MIN_WIDTH
        ? (barRef.current?.getBoundingClientRect().bottom ?? 0)
        : 0
    cause.current = viewportCause
    setDocked(hero.getBoundingClientRect().top < barBottom + DOCK_OFFSET)
  })

  useLayoutEffect(() => {
    if (shown.current === docked) return
    shown.current = docked

    const incoming = docked ? dockedRef.current : heroRef.current
    const outgoing = docked ? heroRef.current : dockedRef.current
    // Measured before cancelling, so an interrupted glide continues from
    // where the status visibly is and not from its resting place.
    const from = outgoing?.getBoundingClientRect()

    stopGlide(running)

    if (!docked && document.activeElement === dockedRef.current) {
      focusFallbackRef.current?.focus({ preventScroll: true })
    }

    if (
      !incoming ||
      !from ||
      cause.current !== 'scroll' ||
      !visitorInput.current ||
      prefersReducedMotion()
    ) {
      return
    }
    const started = glide(incoming, from, docked)
    running.current = started
    // Leave no inline transform or opacity behind once it has landed.
    void started.animation.then(() => {
      if (running.current === started) stopGlide(running)
    })
  }, [docked, heroRef, dockedRef, focusFallbackRef])

  useEffect(() => {
    const markInput = () => {
      visitorInput.current = true
    }
    SCROLL_INPUT_EVENTS.forEach((type) =>
      window.addEventListener(type, markInput, { passive: true }),
    )
    return () => {
      SCROLL_INPUT_EVENTS.forEach((type) =>
        window.removeEventListener(type, markInput),
      )
      stopGlide(running)
    }
  }, [])

  return docked
}

function stopGlide(running: RefObject<Glide | null>) {
  const current = running.current
  if (!current) return
  const { animation, element } = current
  running.current = null
  animation.cancel()
  clearInline(element)
  // Motion writes the value it was holding one frame after cancelling.
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      if (running.current?.element !== element) clearInline(element)
    }),
  )
}

function clearInline(element: HTMLElement) {
  element.style.removeProperty('transform')
  element.style.removeProperty('opacity')
}

function glide(element: HTMLElement, from: DOMRect, intoRail: boolean): Glide {
  const to = element.getBoundingClientRect()
  const dx = from.left - to.left
  const dy = from.top + from.height / 2 - (to.top + to.height / 2)

  if (Math.abs(dy) > window.innerHeight) {
    return {
      animation: animate(
        element,
        { opacity: [0, 1] },
        { duration: FADE_SECONDS },
      ),
      element,
    }
  }

  const animation = animate(
    element,
    { x: [dx, 0], y: [dy, 0] },
    {
      x: intoRail
        ? { duration: 0.52, delay: 0.13, ease: EASE_IN_OUT }
        : { duration: 0.42, delay: 0, ease: EASE_IN_OUT },
      y: { duration: 0.26, delay: intoRail ? 0 : 0.34, ease: EASE_OUT },
    },
  )
  return { animation, element }
}
