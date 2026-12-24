'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { profile } from '@/data/profile'
import { useTheme } from '@/components/ThemeProvider'
import styles from './CommandPalette.module.css'

export default function CommandPalette() {
  const router = useRouter()
  const { theme, toggleTheme, paletteOpen, setPaletteOpen } = useTheme()

  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [notice, setNotice] = useState('')

  const inputRef = useRef(null)
  const dialogRef = useRef(null)
  const restoreFocusRef = useRef(null)

  const closePalette = useCallback(() => {
    setPaletteOpen(false)
    setQuery('')
    setActiveIndex(0)
    const target = restoreFocusRef.current
    if (target && typeof target.focus === 'function') {
      requestAnimationFrame(() => target.focus())
    }
  }, [setPaletteOpen])

  // Global Ctrl/Cmd+K shortcut
  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (paletteOpen) {
          closePalette()
        } else {
          restoreFocusRef.current = document.activeElement
          setPaletteOpen(true)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [paletteOpen, closePalette, setPaletteOpen])

  // Capture trigger focus & focus input when opened via header button
  useEffect(() => {
    if (!paletteOpen) return undefined

    if (!restoreFocusRef.current) {
      restoreFocusRef.current = document.activeElement
    }
    setNotice('')
    const id = requestAnimationFrame(() => {
      inputRef.current?.focus()
    })
    return () => cancelAnimationFrame(id)
  }, [paletteOpen])

  const items = useMemo(() => {
    const list = [
      {
        id: 'sec-about',
        group: 'Sections',
        label: 'Jump to About & 3D ID Card',
        hint: '#about',
        run: () => {
          closePalette()
          router.push('/#about')
        },
      },
      {
        id: 'sec-journey',
        group: 'Sections',
        label: 'Jump to Journey Timeline',
        hint: '#journey',
        run: () => {
          closePalette()
          router.push('/#journey')
        },
      },
      {
        id: 'sec-skills',
        group: 'Sections',
        label: "Jump to Skills — where I've used it",
        hint: '#skills',
        run: () => {
          closePalette()
          router.push('/#skills')
        },
      },
      {
        id: 'sec-work',
        group: 'Sections',
        label: 'Jump to Projects',
        hint: '#work',
        run: () => {
          closePalette()
          router.push('/#work')
        },
      },
      {
        id: 'sec-how-i-build',
        group: 'Sections',
        label: 'Jump to How I Build',
        hint: '#how-i-build',
        run: () => {
          closePalette()
          router.push('/#how-i-build')
        },
      },
      {
        id: 'sec-experience',
        group: 'Sections',
        label: 'Jump to Experience, Education & Achievements',
        hint: '#experience',
        run: () => {
          closePalette()
          router.push('/#experience')
        },
      },
      {
        id: 'sec-contact',
        group: 'Sections',
        label: 'Jump to Contact & QR vCard',
        hint: '#contact',
        run: () => {
          closePalette()
          router.push('/#contact')
        },
      },
      {
        id: 'study-aurum',
        group: 'Case Studies',
        label: 'Aurum Jewellery Store — Case study',
        hint: '/work/aurum',
        run: () => {
          closePalette()
          router.push('/work/aurum')
        },
      },
      {
        id: 'study-careerpilot',
        group: 'Case Studies',
        label: 'CareerPilot AI — Case study',
        hint: '/work/careerpilot',
        run: () => {
          closePalette()
          router.push('/work/careerpilot')
        },
      },
      ...profile.projects.map((project) => ({
        id: `proj-${project.slug}`,
        group: 'Projects',
        label: project.demoUrl
          ? `Open ${project.title} (Live demo)`
          : `Open ${project.title} (GitHub)`,
        hint: project.stack.slice(0, 3).join(' · '),
        run: () => {
          closePalette()
          window.open(
            project.demoUrl || project.repoUrl,
            '_blank',
            'noopener,noreferrer'
          )
        },
      })),
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: `Copy email (${profile.identity.email})`,
        hint: 'Clipboard',
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.identity.email)
            setNotice('Email copied to clipboard.')
          } catch {
            setNotice(profile.identity.email)
          }
        },
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download resume (PDF)',
        hint: profile.identity.resumeFileName,
        run: () => {
          const link = document.createElement('a')
          link.href = profile.identity.resumePath
          link.download = profile.identity.resumeFileName
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
          closePalette()
        },
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label:
          theme === 'night'
            ? 'Switch to Day theme'
            : 'Switch to Night theme',
        hint: 'Theme',
        run: () => {
          toggleTheme()
          closePalette()
        },
      },
    ]

    return list
  }, [closePalette, router, theme, toggleTheme])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    )
  }, [items, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  const handleDialogKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      closePalette()
      return
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((prev) =>
        filtered.length > 0 ? (prev + 1) % filtered.length : 0
      )
      return
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((prev) =>
        filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
      )
      return
    }

    if (event.key === 'Enter' && document.activeElement === inputRef.current) {
      if (filtered[activeIndex]) {
        event.preventDefault()
        filtered[activeIndex].run()
      }
      return
    }

    // Keep Tab focus inside dialog
    if (event.key === 'Tab' && dialogRef.current) {
      const focusable = dialogRef.current.querySelectorAll(
        'input, button, [href], [tabindex]:not([tabindex="-1"])'
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
  }

  if (!paletteOpen) return null

  return (
    <div
      className={styles.backdrop}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closePalette()
        }
      }}
    >
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onKeyDown={handleDialogKeyDown}
      >
        <div className={styles.searchBar}>
          <label htmlFor="command-palette-input" className="sr-only">
            Search sections, projects, and actions
          </label>
          <input
            ref={inputRef}
            id="command-palette-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, case study, or action..."
            className={styles.input}
            autoComplete="off"
          />
          <button
            type="button"
            className={styles.escBtn}
            onClick={closePalette}
          >
            Esc
          </button>
        </div>

        {notice ? (
          <p className={styles.notice} role="status" aria-live="polite">
            {notice}
          </p>
        ) : null}

        <ul className={styles.list} role="listbox" aria-label="Commands">
          {filtered.length === 0 ? (
            <li className={styles.empty}>No matching commands.</li>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === activeIndex
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`${styles.itemBtn} ${
                      isSelected ? styles.itemActive : ''
                    }`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => item.run()}
                  >
                    <span className={styles.itemLeft}>
                      <span className={styles.itemGroup}>{item.group}</span>
                      <span className={styles.itemLabel}>{item.label}</span>
                    </span>
                    <span className={styles.itemHint}>{item.hint}</span>
                  </button>
                </li>
              )
            })
          )}
        </ul>
      </div>
    </div>
  )
}
