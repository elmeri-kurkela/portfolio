import { useEffect, useState, type RefObject } from 'react'
import { profile } from '../data/profile'
import { sectionLinks } from '../data/navigation'
import { StatusDot } from './StatusDot'
import styles from './Rail.module.css'

interface RailProps {
  activeIndex: number
  docked: boolean
  railRef: RefObject<HTMLElement | null>
  statusRef: RefObject<HTMLAnchorElement | null>
}

export function Rail({ activeIndex, docked, railRef, statusRef }: RailProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { availability } = profile

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <header ref={railRef} className={styles.rail}>
      <p className={styles.name}>{profile.name}</p>
      {availability.isSeeking && (
        <a
          ref={statusRef}
          className={styles.status}
          href="#contact"
          data-docked={docked}
        >
          <StatusDot />
          <span className={styles.longLabel}>{availability.label}</span>
          <span className={styles.shortLabel}>{availability.shortLabel}</span>
        </a>
      )}
      <button
        type="button"
        className={styles.menuButton}
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        Menu
      </button>
      <nav
        id="site-navigation"
        className={styles.nav}
        data-open={menuOpen}
        aria-label="Sections"
      >
        <ul>
          {sectionLinks.map((link, index) => (
            <li key={link.id}>
              <a
                className={styles.link}
                href={`#${link.id}`}
                aria-current={index === activeIndex ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <span
          className={styles.bar}
          aria-hidden="true"
          style={{
            transform: `translateY(calc(var(--hit-target) * ${activeIndex}))`,
          }}
        />
      </nav>
    </header>
  )
}
