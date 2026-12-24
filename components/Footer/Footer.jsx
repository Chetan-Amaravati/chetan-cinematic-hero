import Link from 'next/link'
import { profile } from '@/data/profile'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <span className={styles.name}>{profile.identity.name}</span>
          <span className={styles.role}>{profile.identity.role}</span>
        </div>

        <nav className={styles.links} aria-label="Footer">
          <Link href="/#work">Work</Link>
          <Link href="/work/aurum">Aurum case study</Link>
          <Link href="/work/careerpilot">CareerPilot case study</Link>
          <a
            href={profile.identity.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href={profile.identity.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  )
}
