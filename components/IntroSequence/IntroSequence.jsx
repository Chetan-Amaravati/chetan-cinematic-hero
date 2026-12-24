'use client'

import { useCallback, useEffect, useState } from 'react'
import { profile } from '@/data/profile'
import styles from './IntroSequence.module.css'

export default function IntroSequence() {
  const [phase, setPhase] = useState('active') // active | exiting | done

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem('portfolio-intro-seen', '1')
    } catch {
      // Ignore storage errors
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('portfolio:intro-done'))
    }
    setPhase((prev) => (prev === 'done' ? 'done' : 'exiting'))
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setPhase('done')
      return undefined
    }

    try {
      if (sessionStorage.getItem('portfolio-intro-seen') === '1') {
        setPhase('done')
        return undefined
      }
    } catch {
      // Continue with short intro if sessionStorage is unavailable
    }

    const exitTimer = setTimeout(() => {
      dismiss()
    }, 1250)

    return () => clearTimeout(exitTimer)
  }, [dismiss])

  useEffect(() => {
    if (phase !== 'exiting') return undefined
    const doneTimer = setTimeout(() => {
      setPhase('done')
    }, 340)
    return () => clearTimeout(doneTimer)
  }, [phase])

  useEffect(() => {
    if (phase === 'done') return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        dismiss()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [phase, dismiss])

  if (phase === 'done') return null

  return (
    <div
      className={`${styles.overlay} ${
        phase === 'exiting' ? styles.exiting : ''
      }`}
      role="region"
      aria-label="Opening introduction"
    >
      <div className={styles.gridBackdrop} aria-hidden="true" />
      <div className={styles.inner}>
        <p className={styles.kicker}>{profile.identity.role}</p>
        <p className={styles.name}>{profile.identity.name}</p>
        <div className={styles.progressTrack} aria-hidden="true">
          <span className={styles.progressFill} />
        </div>
        <button
          type="button"
          className={styles.skipBtn}
          onClick={dismiss}
        >
          Skip intro
        </button>
      </div>
    </div>
  )
}
