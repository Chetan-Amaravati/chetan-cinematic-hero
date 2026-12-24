'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { profile } from '@/data/profile'
import { useTheme } from '@/components/ThemeProvider'
import styles from './Header.module.css'

const NAV_LINKS = [
  { id: 'about', label: 'About', href: '/#about' },
  { id: 'journey', label: 'Journey', href: '/#journey' },
  { id: 'skills', label: 'Skills', href: '/#skills' },
  { id: 'work', label: 'Work', href: '/#work' },
  { id: 'how-i-build', label: 'Process', href: '/#how-i-build' },
  { id: 'experience', label: 'Experience', href: '/#experience' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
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
  const isWorkRoute = pathname?.startsWith('/work/')
  const { theme, toggleTheme, setPaletteOpen } = useTheme()

  const [isPastHero, setIsPastHero] = useState(!isHome)
  const [activeId, setActiveId] = useState(isWorkRoute ? 'work' : '')
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (!isHome) {
      setIsPastHero(true)
      setActiveId(isWorkRoute ? 'work' : '')
      return undefined
    }

    const updateHeaderState = () => {
      const heroEl = document.getElementById('hero')
      if (!heroEl) {
        setIsPastHero(window.scrollY > 80)
        return
      }
      const rect = heroEl.getBoundingClientRect()
      setIsPastHero(rect.bottom <= 96)
    }

    updateHeaderState()
    window.addEventListener('scroll', updateHeaderState, { passive: true })
    window.addEventListener('resize', updateHeaderState)
    return () => {
      window.removeEventListener('scroll', updateHeaderState)
      window.removeEventListener('resize', updateHeaderState)
    }
  }, [isHome, isWorkRoute])

  // Track active section cleanly across tall pinned sections on scroll
  useEffect(() => {
    if (!isHome) return undefined

    let rafId = null
    const updateActiveSection = () => {
      rafId = null
      const threshold = 160
      let current = ''

      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= threshold) {
          current = item.id
        }
      }
      setActiveId(current)
    }

    const onScroll = () => {
      if (rafId !== null) return
      rafId = requestAnimationFrame(updateActiveSection)
    }

    updateActiveSection()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [isHome])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return undefined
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
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id && !overHero
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`${styles.navLink} ${
                  isActive ? styles.navLinkActive : ''
                }`}
              >
                {item.label}
              </Link>
            )
          })}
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
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`${styles.mobileLink} ${
                    isActive ? styles.mobileLinkActive : ''
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              )
            })}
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
