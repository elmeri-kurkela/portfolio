import { memo } from 'react'
import { Section } from '../components/Section'
import { profile } from '../data/profile'
import styles from './About.module.css'

export const About = memo(function About() {
  return (
    <Section id="about" title="About">
      <p className={styles.text}>{profile.about}</p>
    </Section>
  )
})
