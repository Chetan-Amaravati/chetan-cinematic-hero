'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import useEntranceAnimation from './useEntranceAnimation'
import styles from './VideoIntro.module.css'

const CinematicLayer = dynamic(() => import('./CinematicLayer'), {
  ssr: false,
})

const SoundOnIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M4 9v6h4l5 5V4L8 9H4z" />
    <path d="M16.5 12a4.5 4.5 0 0 0-2.3-3.93v7.86A4.5 4.5 0 0 0 16.5 12z" />
    <path d="M14.2 4.45v2.06c2.87.99 4.8 3.7 4.8 6.99s-1.93 6-4.8 6.99v2.06C18.05 21.44 21 17.06 21 12s-2.95-9.44-6.8-10.55z" />
  </svg>
)

const SoundOffIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
    <path d="M4 9v6h4l5 5V4L8 9H4z" />
    <path d="M16.5 9.4l1.4-1.4L20 10.1 22.1 8l1.4 1.4L21.4 11.5l2.1 2.1-1.4 1.4-2.1-2.1-2.1 2.1-1.4-1.4 2.1-2.1-2.1-2.1z" />
  </svg>
)

const ReplayIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="1 4 1 10 7 10" />
    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
  </svg>
)

export default function VideoIntro({
  videoSrc = '/videos/chetan-hero.mp4',
  posterSrc = '/videos/chetan-hero-poster.jpg',
  firstName = 'Chetan',
  lastName = 'Amaravati',
  role = 'Full stack developer working in Java and Python. I build REST APIs with Spring Boot and FastAPI, React front ends, and the databases behind them.',
  resumePath = '/Chetan_Amaravati_Resume.pdf',
  resumeFileName = 'Chetan_Amaravati_Resume.pdf',
  nextSectionId = 'about',
}) {
  const containerRef = useRef(null)
  const fgVideoRef = useRef(null)
  const enterBtnRef = useRef(null)
  const hasEndedRef = useRef(false)
  const pendingDecisionRef = useRef(true)
  const hashHandledRef = useRef(false)

  // 'hidden' | 'open' | 'exiting'
  const [entryState, setEntryState] = useState('hidden')
  const [isBursting, setIsBursting] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [hasEnded, setHasEnded] = useState(false)
  const [isReady, setIsReady] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEntranceAnimation(containerRef)

  const scrollHashTargetIfPresent = useCallback(() => {
    if (hashHandledRef.current || typeof window === 'undefined') return
    const rawHash = window.location.hash
    if (!rawHash || rawHash.length < 2) return
    const targetId = decodeURIComponent(rawHash.slice(1))
    const target = document.getElementById(targetId)
    if (target) {
      hashHandledRef.current = true
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'instant', block: 'start' })
      })
    }
  }, [])

  useEffect(() => {
    const desktopMq = window.matchMedia('(min-width: 768px)')
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncDevicePrefs = () => {
      setIsDesktop(desktopMq.matches)
      setPrefersReducedMotion(motionMq.matches)
    }

    syncDevicePrefs()
    desktopMq.addEventListener('change', syncDevicePrefs)
    motionMq.addEventListener('change', syncDevicePrefs)

    return () => {
      desktopMq.removeEventListener('change', syncDevicePrefs)
      motionMq.removeEventListener('change', syncDevicePrefs)
    }
  }, [])

  // Attempt unmuted autoplay on every fresh load and refresh (no localStorage/sessionStorage skip).
  // If browser rejects unmuted autoplay, show the unified entry overlay cleanly.
  useEffect(() => {
    const fg = fgVideoRef.current
    if (!fg) return undefined

    let cancelled = false
    hasEndedRef.current = false
    pendingDecisionRef.current = true
    setIsBursting(false)
    setHasEnded(false)

    const handleLoaded = () => {
      if (!cancelled) setIsReady(true)
    }
    fg.addEventListener('canplay', handleLoaded)
    fg.addEventListener('loadeddata', handleLoaded)

    if (fg.readyState >= 2) {
      setIsReady(true)
    }

    fg.currentTime = 0
    fg.muted = false
    fg.volume = 1

    const playPromise = fg.play()
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          if (cancelled) return
          pendingDecisionRef.current = false
          setIsMuted(false)
          setEntryState('hidden')
          scrollHashTargetIfPresent()
        })
        .catch((err) => {
          if (cancelled) return
          if (err && err.name === 'AbortError') return
          fg.pause()
          fg.currentTime = 0
          setEntryState('open')
        })
    }

    return () => {
      cancelled = true
      fg.removeEventListener('canplay', handleLoaded)
      fg.removeEventListener('loadeddata', handleLoaded)
      if (!fg.paused) fg.pause()
    }
  }, [videoSrc, scrollHashTargetIfPresent])

  // Lock page scroll while entry overlay is open, move keyboard focus cleanly to primary button,
  // and scroll to any URL hash (e.g. /#contact) as soon as the user enters.
  useEffect(() => {
    if (entryState === 'open') {
      const prevOverflow = document.documentElement.style.overflow
      document.documentElement.style.overflow = 'hidden'
      requestAnimationFrame(() => {
        enterBtnRef.current?.focus()
      })
      return () => {
        document.documentElement.style.overflow = prevOverflow
      }
    }

    document.documentElement.style.overflow = ''

    if (entryState === 'exiting') {
      const timer = setTimeout(() => {
        setIsBursting(false)
        setEntryState('hidden')
        scrollHashTargetIfPresent()
      }, 360)
      return () => clearTimeout(timer)
    }

    if (entryState === 'hidden' && !pendingDecisionRef.current) {
      scrollHashTargetIfPresent()
    }

    return undefined
  }, [entryState, prefersReducedMotion, scrollHashTargetIfPresent])

  // Pause when hero scrolls out of view; resume when it returns only if not finished.
  useEffect(() => {
    const container = containerRef.current
    const fg = fgVideoRef.current
    if (!container || !fg) return undefined

    let pausedByScroll = false

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        if (pendingDecisionRef.current || entryState === 'open') return

        if (!entry.isIntersecting || entry.intersectionRatio < 0.35) {
          if (!fg.paused) {
            fg.pause()
            pausedByScroll = true
          }
        } else if (pausedByScroll && !hasEndedRef.current && !fg.ended) {
          pausedByScroll = false
          fg.play()?.catch(() => {})
        }
      },
      { threshold: [0, 0.35, 0.65] }
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [entryState])

  // Synchronous user-gesture handler: sets currentTime = 0, muted = false, volume = 1, calls play() BEFORE visual exit.
  const handleEnterWithSound = useCallback(() => {
    const fg = fgVideoRef.current
    pendingDecisionRef.current = false
    hasEndedRef.current = false
    setHasEnded(false)
    setIsMuted(false)

    if (fg) {
      fg.currentTime = 0
      fg.muted = false
      fg.volume = 1
      fg.play()?.catch(() => {})
    }

    if (prefersReducedMotion) {
      setEntryState('hidden')
      return
    }

    setIsBursting(true)
    setEntryState('exiting')
  }, [prefersReducedMotion])

  const handleContinueWithoutSound = useCallback(() => {
    const fg = fgVideoRef.current
    pendingDecisionRef.current = false
    hasEndedRef.current = false
    setHasEnded(false)
    setIsMuted(true)

    if (fg) {
      fg.currentTime = 0
      fg.muted = true
      fg.volume = 1
      fg.play()?.catch(() => {})
    }

    setEntryState(prefersReducedMotion ? 'hidden' : 'exiting')
  }, [prefersReducedMotion])

  const handleCanPlay = useCallback(() => setIsReady(true), [])

  const handleEnded = useCallback(() => {
    hasEndedRef.current = true
    setHasEnded(true)
  }, [])

  const handleReplay = useCallback(() => {
    const fg = fgVideoRef.current
    if (!fg) return
    hasEndedRef.current = false
    setHasEnded(false)
    fg.currentTime = 0
    fg.volume = 1
    fg.play()?.catch(() => {})
  }, [])

  const handleToggleMute = useCallback(() => {
    const fg = fgVideoRef.current
    if (!fg) return
    const nextMuted = !fg.muted
    fg.muted = nextMuted
    if (!nextMuted) {
      fg.volume = 1
    }
    setIsMuted(nextMuted)
  }, [])

  const scrollToNext = useCallback(() => {
    document
      .getElementById(nextSectionId)
      ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }, [nextSectionId, prefersReducedMotion])

  const fullName = `${firstName} N ${lastName}`

  return (
    <section id="hero" className={styles.heroWrapper} ref={containerRef}>
      <div className={styles.stickyHero} data-anim="frame">
        <video
          ref={fgVideoRef}
          className={styles.fgVideo}
          src={videoSrc}
          poster={posterSrc}
          playsInline
          preload="auto"
          onCanPlay={handleCanPlay}
          onEnded={handleEnded}
          data-anim="video"
          aria-label={`${firstName} ${lastName} — introduction video`}
        />

        <div className={styles.gradientOverlay} />

        {isDesktop && isReady && !prefersReducedMotion ? <CinematicLayer /> : null}

        <div className={styles.content}>
          <h1 className={styles.name} data-anim="name-block">
            <span className={styles.nameLine}>
              <span className={styles.nameInner} data-anim="name-inner">
                {firstName}
              </span>
            </span>
            <span className={styles.nameLine}>
              <span className={styles.nameInner} data-anim="name-inner">
                {lastName}
              </span>
            </span>
          </h1>

          <p className={styles.role} data-anim="role">
            {role}
          </p>

          <div className={styles.ctaRow} data-anim="cta">
            <a href={`#${nextSectionId}`} className={styles.primaryCta}>
              See my work
            </a>
            <a
              href={resumePath}
              download={resumeFileName}
              className={styles.secondaryCta}
            >
              Download resume
            </a>
          </div>
        </div>

        <div className={styles.controls} data-anim="controls">
          {hasEnded ? (
            <button
              type="button"
              className={styles.controlButton}
              onClick={handleReplay}
              aria-label="Replay"
            >
              <ReplayIcon />
              <span className={styles.controlLabel}>Replay</span>
            </button>
          ) : null}

          <button
            type="button"
            className={styles.controlButton}
            onClick={handleToggleMute}
            aria-label={isMuted ? 'Unmute' : 'Mute'}
            aria-pressed={isMuted}
          >
            {isMuted ? <SoundOffIcon /> : <SoundOnIcon />}
            <span className={styles.controlLabel}>
              {isMuted ? 'Unmute' : 'Mute'}
            </span>
          </button>
        </div>

        <button
          type="button"
          className={styles.scrollIndicator}
          onClick={scrollToNext}
          data-anim="scroll"
          aria-label={`Scroll to ${nextSectionId} section`}
        >
          <span className={styles.scrollTrack} aria-hidden="true">
            <span className={styles.scrollPulse} />
          </span>
          <span className={styles.scrollLabel}>{nextSectionId}</span>
        </button>

        {entryState !== 'hidden' ? (
          <div
            className={`${styles.entryOverlay} ${
              entryState === 'exiting' ? styles.entryOverlayExiting : ''
            }`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="entry-overlay-title"
          >
            <div className={styles.entryGrid} aria-hidden="true" />
            <div className={styles.entryCard}>
              <p className={styles.entryKicker}>Java Full Stack Developer</p>
              <p id="entry-overlay-title" className={styles.entryName}>
                {fullName}
              </p>
              <p className={styles.entryRole}>{role}</p>
              <div className={styles.entryTrack} aria-hidden="true">
                <span className={styles.entryTrackFill} />
              </div>

              <div className={styles.entryActionArea}>
                <h2 className={styles.entryPrompt}>
                  Shall we begin the journey?
                </h2>

                <div
                  className={`${styles.beginStage} ${
                    isBursting ? styles.beginStageBurst : ''
                  }`}
                >
                  <span className={styles.beginGlowBase} aria-hidden="true" />
                  <span className={styles.beginGlowHot} aria-hidden="true" />
                  <span
                    className={`${styles.waveRing} ${styles.waveRing1}`}
                    aria-hidden="true"
                  />
                  <span
                    className={`${styles.waveRing} ${styles.waveRing2}`}
                    aria-hidden="true"
                  />
                  <span
                    className={`${styles.waveRing} ${styles.waveRing3}`}
                    aria-hidden="true"
                  />
                  <span className={styles.beginBurst} aria-hidden="true" />

                  <div className={styles.beginBorderShell}>
                    <span
                      className={styles.beginGradientSpinner}
                      aria-hidden="true"
                    />
                    <button
                      ref={enterBtnRef}
                      type="button"
                      className={styles.beginBtn}
                      onClick={handleEnterWithSound}
                    >
                      <SoundOnIcon />
                      <span>Begin the Journey</span>
                    </button>
                  </div>
                </div>

                <p className={styles.entrySoundHint}>Best with sound on</p>

                <button
                  type="button"
                  className={styles.silentLinkBtn}
                  onClick={handleContinueWithoutSound}
                >
                  Continue without sound
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}
