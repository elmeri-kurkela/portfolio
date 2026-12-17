import type { RefObject } from 'react'
import { FactList, type Fact } from '../components/FactList'
import { StatusDot } from '../components/StatusDot'
import { profile } from '../data/profile'
import styles from './Hero.module.css'

interface HeroProps {
  docked: boolean
  statusRef: RefObject<HTMLSpanElement | null>
}

export function Hero({ docked, statusRef }: HeroProps) {
  const { availability } = profile

  const status = availability.isSeeking ? (
    <span
      ref={statusRef}
      className={styles.status}
      data-away={docked || undefined}
    >
      <StatusDot intro />
      {availability.label}
    </span>
  ) : (
    <span>
      <StatusDot variant="closed" />
      {availability.unavailableLabel}
    </span>
  )

  const facts: Fact[] = [
    { label: 'Focus', value: profile.focus },
    { label: 'Based in', value: profile.location },
    { label: 'Studying', value: profile.studying },
    { label: 'Status', value: status },
  ]

  return (
    <section id="intro" className={styles.hero} aria-labelledby="intro-heading">
      <div>
        <h1 id="intro-heading" className={styles.title}>
          {profile.headline}
        </h1>
        <p className={styles.intro}>{profile.intro}</p>
      </div>
      <FactList facts={facts} />
    </section>
  )
}
