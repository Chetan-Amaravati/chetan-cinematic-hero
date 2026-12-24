'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { profile } from '@/data/profile'
import { useTheme } from '@/components/ThemeProvider'
import styles from './Header.module.css'

const NAV_LINKS = [
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Contact', href: '/#contact' },
]

function LampIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A6 6 0 1 0 7.5 11.5c.76.76 1.23 1.52 1.41 2.5" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  )
}

function MenuIcon({ open }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {open ? (
        <>
          <path d="M6 6l12 12" />
          <path d="M18 6L6 18" />
        </>
      ) : (
        <>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </>
      )}
    </svg>
  )
}

export default function Header() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const { theme, toggleTheme, setPaletteOpen } = useTheme()

  const [isPastHero, setIsPastHero] = useState(!isHome)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (!isHome) {
      setIsPastHero(true)
      return
    }

    const updateHeaderState = () => {
      const heroEl = document.getElementById('hero')
      if (!heroEl) {
        setIsPastHero(window.scrollY > 80)
        return
      }
      const rect = heroEl.getBoundingClientRect()
      // Solid once the hero's bottom enters the top region
      setIsPastHero(rect.bottom <= 96)
    }

    updateHeaderState()
    window.addEventListener('scroll', updateHeaderState, { passive: true })
    window.addEventListener('resize', updateHeaderState)
    return () => {
      window.removeEventListener('scroll', updateHeaderState)
      window.removeEventListener('resize', updateHeaderState)
    }
  }, [isHome])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const overHero = isHome && !isPastHero

  return (
    <header
      className={`${styles.header} ${overHero ? styles.overHero : styles.solid}`}
    >
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          {profile.identity.shortName}
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={(event) => toggleTheme(event)}
            aria-label={
              theme === 'night'
                ? 'Switch to day theme'
                : 'Switch to night theme'
            }
            aria-pressed={theme === 'day'}
            title={theme === 'night' ? 'Day theme' : 'Night theme'}
          >
            <LampIcon />
          </button>

          <button
            type="button"
            className={styles.searchBtn}
            onClick={() => setPaletteOpen(true)}
            aria-label="Open quick navigation (Ctrl+K)"
            title="Search & jump (Ctrl+K)"
          >
            <SearchIcon />
            <span className={styles.kbd} aria-hidden="true">
              Ctrl K
            </span>
          </button>

          <a
            href={profile.identity.resumePath}
            download={profile.identity.resumeFileName}
            className={styles.resumeBtn}
          >
            Download resume
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuBtn}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className={styles.mobileDrawer}
          role="region"
          aria-label="Mobile navigation"
        >
          <nav className={styles.mobileNav}>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={styles.mobileLink}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={profile.identity.resumePath}
              download={profile.identity.resumeFileName}
              className={styles.mobileResumeBtn}
              onClick={() => setMenuOpen(false)}
            >
              Download resume
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
