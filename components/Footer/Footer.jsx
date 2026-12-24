import Link from 'next/link'
import { profile } from '@/data/profile'
import {
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from '@/components/SocialIcons'
import styles from './Footer.module.css'

const SECTION_LINKS = [
  { href: '/#about', label: 'About' },
  { href: '/#journey', label: 'Journey' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#work', label: 'Work' },
  { href: '/#how-i-build', label: 'How I Build' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#contact', label: 'Contact' },
]

export default function Footer() {
  const { name, role, location, email, github, linkedin, resumePath, resumeFileName } =
    profile.identity

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <p className={styles.name}>{name}</p>
            <p className={styles.role}>{role}</p>
            <p className={styles.location}>{location}</p>
            <p className={styles.tagline}>
              Full-stack web applications and REST APIs built with Java, Spring
              Boot, React.js, Python, and SQL.
            </p>
          </div>

          <nav className={styles.navCol} aria-label="Footer sections">
            <h2 className={styles.colTitle}>Sections</h2>
            <ul className={styles.linkList}>
              {SECTION_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.textLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.workCol} aria-label="Featured work">
            <h2 className={styles.colTitle}>Deep dives</h2>
            <ul className={styles.linkList}>
              <li>
                <Link href="/work/aurum" className={styles.textLink}>
                  Aurum case study
                </Link>
              </li>
              <li>
                <Link href="/work/careerpilot" className={styles.textLink}>
                  CareerPilot case study
                </Link>
              </li>
              <li>
                <a
                  href={resumePath}
                  download={resumeFileName}
                  className={styles.iconActionLink}
                >
                  <DownloadIcon size={15} />
                  <span>Download resume</span>
                </a>
              </li>
            </ul>
          </nav>

          <div className={styles.connectCol}>
            <h2 className={styles.colTitle}>Connect</h2>
            <ul className={styles.socialList}>
              <li>
                <a
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialCardLink}
                >
                  <GitHubIcon size={17} />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialCardLink}
                >
                  <LinkedInIcon size={17} />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${email}`} className={styles.socialCardLink}>
                  <MailIcon size={17} />
                  <span>{email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyNote}>
            {name} · Next.js, GSAP &amp; Three.js
          </p>
        </div>
      </div>
    </footer>
  )
}
