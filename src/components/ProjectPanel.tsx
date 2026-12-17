import type { Project } from '../types/portfolio'
import styles from './ProjectPanel.module.css'

interface ProjectPanelProps {
  project: Project
}

export function ProjectPanel({ project }: ProjectPanelProps) {
  const meta = [project.year, project.stack.join(', ')].join(' / ')
  const content = (
    <>
      <span className="meta">{meta}</span>
      <h3 className={styles.title}>{project.title}</h3>
      <p className={styles.description}>{project.description}</p>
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
