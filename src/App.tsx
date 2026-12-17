import { useRef } from 'react'
import { Rail } from './components/Rail'
import { SkipLink } from './components/SkipLink'
import { sectionLinks } from './data/navigation'
import { profile } from './data/profile'
import { useActiveSection } from './hooks/useActiveSection'
import { useScrollRestoration } from './hooks/useScrollRestoration'
import { usePlotLines } from './hooks/usePlotLines'
import { useStatusDock } from './hooks/useStatusDock'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import styles from './App.module.css'

const sectionIds = sectionLinks.map((link) => link.id)

export default function App() {
  const railRef = useRef<HTMLElement>(null)
  const mainRef = useRef<HTMLElement>(null)
  const heroStatusRef = useRef<HTMLSpanElement>(null)
  const dockedStatusRef = useRef<HTMLAnchorElement>(null)

  const activeIndex = useActiveSection(sectionIds)
  const docked = useStatusDock({
    enabled: profile.availability.isSeeking,
    heroRef: heroStatusRef,
    dockedRef: dockedStatusRef,
    barRef: railRef,
    focusFallbackRef: mainRef,
  })
  usePlotLines()
  useScrollRestoration()

  return (
    <>
      <SkipLink />
      <div className={styles.layout}>
        <Rail
          activeIndex={activeIndex}
          docked={docked}
          railRef={railRef}
          statusRef={dockedStatusRef}
        />
        <main ref={mainRef} id="main" className={styles.main} tabIndex={-1}>
          <Hero docked={docked} statusRef={heroStatusRef} />
          <Projects />
          <About />
          <Contact />
        </main>
      </div>
    </>
  )
}
