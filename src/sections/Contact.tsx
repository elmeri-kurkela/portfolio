import { memo } from 'react'
import { ArrowUpRight } from 'lucide-react'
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
      <ul role="list" className={styles.links}>
        {profile.links.map(({ label, url }) => (
          <li key={url}>
            <a className={styles.link} href={url}>
              {label}
              <ArrowUpRight size="1em" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
})
