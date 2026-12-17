import type { ReactNode } from 'react'
import styles from './Section.module.css'

interface SectionProps {
  id: string
  title: string
  /** Mono text beside the title, such as a count. */
  meta?: ReactNode
  /** Extra height so the last section can become the active one. */
  fillsViewport?: boolean
  children: ReactNode
}

export function Section({
  id,
  title,
  meta,
  fillsViewport = false,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={styles.section}
      aria-labelledby={`${id}-heading`}
      data-line="rule"
      data-fills-viewport={fillsViewport || undefined}
    >
      <header className={styles.header}>
        <h2 id={`${id}-heading`} className={styles.title}>
          {title}
        </h2>
        {meta}
      </header>
      <div>{children}</div>
    </section>
  )
}
