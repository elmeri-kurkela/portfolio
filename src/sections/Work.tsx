import { memo } from 'react'
import { ProjectPanel } from '../components/ProjectPanel'
import { Section } from '../components/Section'
import { projects } from '../data/projects'
import styles from './Work.module.css'

export const Work = memo(function Work() {
  const count = String(projects.length).padStart(2, '0')

  return (
    <Section
      id="work"
      title="Selected work"
      meta={
        <>
          <span className="meta" aria-hidden="true">
            {count}
          </span>
          <span className="visually-hidden">{projects.length} projects</span>
        </>
      }
    >
      <ul role="list" className={styles.panels}>
        {projects.map((project) => (
          <ProjectPanel key={project.title} project={project} />
        ))}
      </ul>
    </Section>
  )
})
