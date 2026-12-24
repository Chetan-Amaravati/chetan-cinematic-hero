import styles from './ArchitectureDiagram.module.css'

export default function ArchitectureDiagram({ nodes, projectTitle }) {
  if (!nodes || nodes.length === 0) return null

  return (
    <figure className={styles.figure}>
      <figcaption className={styles.caption}>
        {projectTitle} request and data architecture
      </figcaption>

      <ol className={styles.grid}>
        {nodes.map((node, index) => (
          <li key={node.label} className={styles.node}>
            <span className={styles.stepIndex} aria-hidden="true">
              0{index + 1}
            </span>
            <strong className={styles.label}>{node.label}</strong>
            <span className={styles.detail}>{node.detail}</span>
          </li>
        ))}
      </ol>
    </figure>
  )
}
