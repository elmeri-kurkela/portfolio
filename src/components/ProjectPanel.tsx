import { useId } from 'react'
import type { Project } from '../types/portfolio'
import styles from './ProjectPanel.module.css'

interface ProjectPanelProps {
  project: Project
}

export function ProjectPanel({ project }: ProjectPanelProps) {
  const id = useId()
  const titleId = `${id}-title`
  const descriptionId = `${id}-description`
  const meta = [project.year, project.stack.join(', ')].join(' / ')
  const content = (
    <>
      <span className="meta">{meta}</span>
      <h3 id={titleId} className={styles.title}>
        {project.title}
      </h3>
      <p id={descriptionId} className={styles.description}>
        {project.description}
      </p>
      <span className={project.url ? styles.action : styles.placeholder}>
        {project.url ? 'View project' : 'Placeholder'}
      </span>
    </>
  )

  return (
    <li className={styles.item}>
      {project.url ? (
        <a
          className={`${styles.panel} ${styles.link}`}
          href={project.url}
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          data-line="outline"
        >
          {content}
        </a>
      ) : (
        <div className={styles.panel} data-line="outline">
          {content}
        </div>
      )}
    </li>
  )
}
