import type { EmailAddress } from '../types/portfolio'
import styles from './EmailButton.module.css'

interface EmailButtonProps {
  email: EmailAddress
}

/**
 * Shows the address as "user (at) domain" and builds the mailto URL only on
 * click, so scrapers never find the address or a mailto link in the page.
 */
export function EmailButton({ email }: EmailButtonProps) {
  const visible = `${email.user} (at) ${email.domain}`

  const openMailClient = () => {
    window.location.href = `mailto:${email.user}@${email.domain}`
  }

  return (
    <button
      type="button"
      className={styles.button}
      aria-label={`Send an email to ${visible}`}
      onClick={openMailClient}
    >
      {visible}
    </button>
  )
}
