'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import useEntranceAnimation from './useEntranceAnimation'
import styles from './VideoIntro.module.css'

const CinematicLayer = dynamic(() => import('./CinematicLayer'), {
  ssr: false,
})

const SoundOffIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
    <path d="M4 9v6h4l5 5V4L8 9H4z" />
    <path d="M16.5 9.4l1.4-1.4L20 10.1 22.1 8l1.4 1.4L21.4 11.5l2.1 2.1-1.4 1.4-2.1-2.1-2.1 2.1-1.4-1.4 2.1-2.1-2.1-2.1z" />
  </svg>
)

const SoundOnIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
    <path d="M4 9v6h4l5 5V4L8 9H4z" />
    <path d="M16.5 12a4.5 4.5 0 0 0-2.3-3.93v7.86A4.5 4.5 0 0 0 16.5 12z" />
    <path d="M14.2 4.45v2.06c2.87.99 4.8 3.7 4.8 6.99s-1.93 6-4.8 6.99v2.06C18.05 21.44 21 17.06 21 12s-2.95-9.44-6.8-10.55z" />
  </svg>
)

export default function VideoIntro({
  videoSrc = '/videos/chetan-hero.mp4',
  posterSrc = '/videos/chetan-hero-poster.jpg',
  firstName = 'Chetan',
  lastName = 'Amaravati',
  role = 'Java full stack developer. I build REST APIs with Spring Boot and FastAPI, React front ends, and the databases behind them.',
  resumePath = '/Chetan_Amaravati_Resume.pdf',
  resumeFileName = 'Chetan_Amaravati_Resume.pdf',
  nextSectionId = 'work',
}) {
  const containerRef = useRef(null)
  const fgVideoRef = useRef(null)
  const soundBtnRef = useRef(null)
  const userMutedRef = useRef(false)
  const pausedByScrollRef = useRef(false)

  const [isMuted, setIsMuted] = useState(false)
  const [isReady, setIsReady] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEntranceAnimation(containerRef)

  useEffect(() => {
    const desktopMq = window.matchMedia('(min-width: 768px)')
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncDevicePrefs = () => {
      setIsDesktop(desktopMq.matches)
      const reduced = motionMq.matches
      setPrefersReducedMotion(reduced)
      if (reduced) {
        setIsReady(true)
        const fg = fgVideoRef.current
        if (fg) {
          if (!fg.paused) fg.pause()
          fg.muted = true
        }
        userMutedRef.current = true
        setIsMuted(true)
      }
    }

    syncDevicePrefs()
    desktopMq.addEventListener('change', syncDevicePrefs)
    motionMq.addEventListener('change', syncDevicePrefs)

    return () => {
      desktopMq.removeEventListener('change', syncDevicePrefs)
      motionMq.removeEventListener('change', syncDevicePrefs)
    }
  }, [])

  // Video readiness + unmuted-first autoplay start (falls back cleanly if browser blocks audio before first gesture)
  useEffect(() => {
    const fg = fgVideoRef.current
    if (!fg) return undefined

    let gestureCleanup = () => {}

    const handleLoaded = () => setIsReady(true)
    fg.addEventListener('canplay', handleLoaded)
    fg.addEventListener('loadeddata', handleLoaded)

    if (fg.readyState >= 2) {
      setIsReady(true)
    }

    const reducedNow =
      prefersReducedMotion ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedNow) {
      if (!fg.paused) {
        fg.pause()
      }
      return () => {
        fg.removeEventListener('canplay', handleLoaded)
        fg.removeEventListener('loadeddata', handleLoaded)
      }
    }

    fg.muted = userMutedRef.current
    const playPromise = fg.play()
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setIsMuted(fg.muted)
        })
        .catch(() => {
          fg.muted = true
          setIsMuted(true)
          fg.play()?.catch(() => {})

          const unlockOnGesture = (e) => {
            if (soundBtnRef.current && soundBtnRef.current.contains(e.target)) {
              gestureCleanup()
              return
            }
            gestureCleanup()
            if (userMutedRef.current) return
            fg.muted = false
            setIsMuted(false)
            if (fg.paused) {
              fg.play()?.catch(() => {})
            }
          }

          window.addEventListener('pointerdown', unlockOnGesture, { capture: true })
          window.addEventListener('keydown', unlockOnGesture, { capture: true })
          gestureCleanup = () => {
            window.removeEventListener('pointerdown', unlockOnGesture, { capture: true })
            window.removeEventListener('keydown', unlockOnGesture, { capture: true })
          }
        })
    }

    return () => {
      gestureCleanup()
      fg.removeEventListener('canplay', handleLoaded)
      fg.removeEventListener('loadeddata', handleLoaded)
    }
  }, [videoSrc, prefersReducedMotion])

  // Pause video when hero scrolls off-screen so audio does not keep playing below the fold
  useEffect(() => {
    const container = containerRef.current
    const fg = fgVideoRef.current
    if (!container || !fg) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return

        if (!entry.isIntersecting) {
          if (!fg.paused) {
            fg.pause()
            pausedByScrollRef.current = true
          }
        } else if (pausedByScrollRef.current && !prefersReducedMotion) {
          pausedByScrollRef.current = false
          fg.muted = userMutedRef.current
          fg.play()
            ?.then(() => setIsMuted(fg.muted))
            .catch(() => {
              fg.muted = true
              setIsMuted(true)
              fg.play()?.catch(() => {})
            })
        }
      },
      { threshold: 0.08 }
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [prefersReducedMotion])

  const handleCanPlay = useCallback(() => setIsReady(true), [])

  const toggleSound = useCallback(() => {
    const fg = fgVideoRef.current
    if (!fg) {
      const next = !userMutedRef.current
      userMutedRef.current = next
      setIsMuted(next)
      return
    }

    if (fg.paused) {
      userMutedRef.current = false
      fg.muted = false
      setIsMuted(false)
      fg.play()?.catch(() => {})
      return
    }

    const nextMuted = !fg.muted
    userMutedRef.current = nextMuted
    fg.muted = nextMuted
    setIsMuted(nextMuted)
  }, [])

  const scrollToNext = useCallback(() => {
    document
      .getElementById(nextSectionId)
      ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }, [nextSectionId, prefersReducedMotion])

  return (
    <section id="hero" className={styles.heroWrapper} ref={containerRef}>
      <div className={styles.stickyHero} data-anim="frame">
        <video
          ref={fgVideoRef}
          className={styles.fgVideo}
          src={videoSrc}
          poster={posterSrc}
          muted={isMuted}
          loop
          playsInline
          preload="none"
          onCanPlay={handleCanPlay}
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
          <button
            ref={soundBtnRef}
            type="button"
            className={styles.controlButton}
            onClick={toggleSound}
            aria-label={isMuted ? 'Play intro sound' : 'Pause intro sound'}
            aria-pressed={!isMuted}
          >
            {isMuted ? <SoundOffIcon /> : <SoundOnIcon />}
            <span className={styles.controlLabel}>
              {isMuted ? 'Play sound' : 'Pause sound'}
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
      </div>
    </section>
  )
}
