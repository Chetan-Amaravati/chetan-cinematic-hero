import styles from './AmbientBackground.module.css'

const PARTICLES = [
  { left: '8%', top: '18%', size: 3, tone: 'lamp', delay: '0s', duration: '18s' },
  { left: '22%', top: '62%', size: 2, tone: 'monitor', delay: '-4s', duration: '22s' },
  { left: '38%', top: '28%', size: 3, tone: 'teal', delay: '-8s', duration: '20s' },
  { left: '54%', top: '74%', size: 2, tone: 'lamp', delay: '-2s', duration: '24s' },
  { left: '70%', top: '22%', size: 3, tone: 'monitor', delay: '-11s', duration: '19s' },
  { left: '84%', top: '52%', size: 2, tone: 'teal', delay: '-6s', duration: '21s' },
  { left: '92%', top: '82%', size: 3, tone: 'lamp', delay: '-9s', duration: '23s' },
  { left: '15%', top: '85%', size: 2, tone: 'monitor', delay: '-14s', duration: '25s' },
]

export default function AmbientBackground() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={styles.auroraLayer} />
      <div className={styles.gridLayer} />
      <div className={styles.particlesLayer}>
        {PARTICLES.map((p, index) => (
          <span
            key={index}
            className={`${styles.particle} ${styles[`tone_${p.tone}`]}`}
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>
    </div>
  )
}
