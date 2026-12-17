import styles from './StatusDot.module.css'

interface StatusDotProps {
  variant?: 'open' | 'closed'
  /** Plays the intro: the dot scales in, then one ring expands. */
  intro?: boolean
}

export function StatusDot({ variant = 'open', intro = false }: StatusDotProps) {
  const classes = [styles.dot, variant === 'closed' ? styles.closed : '']
  if (intro) classes.push(styles.intro)
  return (
    <span className={classes.filter(Boolean).join(' ')} aria-hidden="true" />
  )
}
