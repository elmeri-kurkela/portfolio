import { useEffect, useRef, useState } from 'react'
import { Copy } from 'lucide-react'
import type { EmailAddress } from '../types/portfolio'
import styles from './CopyAddressButton.module.css'

type CopyStatus = 'idle' | 'copied' | 'failed'

interface CopyAddressButtonProps {
  email: EmailAddress
}

const RESET_DELAY_MS = 2000

const labels: Record<CopyStatus, string> = {
  idle: 'Copy address',
  copied: 'Copied',
  failed: 'Could not copy',
}

const announcements: Record<CopyStatus, string> = {
  idle: '',
  copied: 'Address copied',
  failed: 'Could not copy the address',
}

/**
 * For visitors whose mail link opens nothing. Like EmailButton, it builds the
 * address only on click, so it is never in the source or the page.
 */
export function CopyAddressButton({ email }: CopyAddressButtonProps) {
  const [status, setStatus] = useState<CopyStatus>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    window.clearTimeout(timer.current)
    let next: CopyStatus = 'copied'
    try {
      await navigator.clipboard.writeText(`${email.user}@${email.domain}`)
    } catch {
      next = 'failed'
    }
    setStatus(next)
    timer.current = window.setTimeout(() => setStatus('idle'), RESET_DELAY_MS)
  }

  return (
    <>
      <button type="button" className={styles.button} onClick={copy}>
        <Copy size="1em" aria-hidden="true" />
        {/* All labels share one cell, so the button never changes width. */}
        <span className={styles.labels}>
          {(Object.keys(labels) as CopyStatus[]).map((key) => (
            <span
              key={key}
              className={styles.label}
              data-active={key === status}
            >
              {labels[key]}
            </span>
          ))}
        </span>
      </button>
      <span role="status" className="visually-hidden">
        {announcements[status]}
      </span>
    </>
  )
}
