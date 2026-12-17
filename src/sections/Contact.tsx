import { memo } from 'react'
import { CopyAddressButton } from '../components/CopyAddressButton'
import { EmailButton } from '../components/EmailButton'
import { Section } from '../components/Section'
import { profile } from '../data/profile'
import styles from './Contact.module.css'

export const Contact = memo(function Contact() {
  return (
    <Section id="contact" title="Contact" fillsViewport>
      <p className={styles.text}>{profile.contact}</p>
      <div className={styles.email}>
        <EmailButton email={profile.email} />
        <CopyAddressButton email={profile.email} />
      </div>
    </Section>
  )
})
