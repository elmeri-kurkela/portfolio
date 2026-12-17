import type { ReactNode } from 'react'
import styles from './FactList.module.css'

export interface Fact {
  label: string
  value: ReactNode
}

interface FactListProps {
  facts: Fact[]
}

export function FactList({ facts }: FactListProps) {
  return (
    <dl className={styles.list}>
      {facts.map((fact, index) => (
        <div
          key={fact.label}
          className={styles.row}
          data-line="rule"
          data-line-end={index === facts.length - 1 ? '' : undefined}
        >
          <dt className="meta">{fact.label}</dt>
          <dd>{fact.value}</dd>
        </div>
      ))}
    </dl>
  )
}
