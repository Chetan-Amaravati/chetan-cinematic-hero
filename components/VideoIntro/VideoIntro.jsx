'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import useEntranceAnimation from './useEntranceAnimation'
import styles from './VideoIntro.module.css'

const CinematicLayer = dynamic(() => import('./CinematicLayer'), {
  ssr: false,
})

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
    <path d="M8 5.5v13l11-6.5-11-6.5z" />
  </svg>
)

const PauseIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
    <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
  </svg>
)

const MuteIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
    <path d="M4 9v6h4l5 5V4L8 9H4z" />
  </svg>
)

const UnmuteIcon = () => (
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
  const userPausedRef = useRef(false)
  const pausedByScrollRef = useRef(false)

  const [isMuted, setIsMuted] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showSoundHint, setShowSoundHint] = useState(false)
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
        setIsPlaying(false)
        setShowSoundHint(false)
        const fg = fgVideoRef.current
        if (fg && !fg.paused) {
          fg.pause()
        }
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

  // Video readiness + non-reduced autoplay start after hydration (works with preload="none")
  useEffect(() => {
    const fg = fgVideoRef.current
    if (!fg) return undefined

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
      setIsPlaying(false)
      setShowSoundHint(false)
    } else if (!userPausedRef.current) {
      const playPromise = fg.play()
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            setIsPlaying(true)
            setShowSoundHint(true)
          })
          .catch(() => {
            setIsPlaying(false)
          })
      }
    }

    return () => {
      fg.removeEventListener('canplay', handleLoaded)
      fg.removeEventListener('loadeddata', handleLoaded)
    }
  }, [videoSrc, prefersReducedMotion])

  // Auto-hide the sound hint after 4.5 seconds
  useEffect(() => {
    if (!showSoundHint) return undefined
    const timer = setTimeout(() => setShowSoundHint(false), 4500)
    return () => clearTimeout(timer)
  }, [showSoundHint])

  // Pause video when hero scrolls off-screen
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
            setIsPlaying(false)
          }
        } else if (
          pausedByScrollRef.current &&
          !userPausedRef.current &&
          !prefersReducedMotion
        ) {
          pausedByScrollRef.current = false
          fg.play()
            ?.then(() => setIsPlaying(true))
            .catch(() => {})
        }
      },
      { threshold: 0.08 }
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [prefersReducedMotion])

  const handleCanPlay = useCallback(() => setIsReady(true), [])

  const togglePlay = useCallback(() => {
    const fg = fgVideoRef.current
    if (!fg) return
    if (fg.paused) {
      userPausedRef.current = false
      pausedByScrollRef.current = false
      fg.play()
        ?.then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false))
    } else {
      userPausedRef.current = true
      pausedByScrollRef.current = false
      fg.pause()
      setIsPlaying(false)
    }
  }, [])

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev)
    setShowSoundHint(false)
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
            type="button"
            className={styles.controlButton}
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause intro video' : 'Play intro video'}
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
            {prefersReducedMotion && !isPlaying ? (
              <span className={styles.controlLabel}>Play video</span>
            ) : null}
          </button>
          <button
            type="button"
            className={styles.controlButton}
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute intro video' : 'Mute intro video'}
          >
            {isMuted ? <MuteIcon /> : <UnmuteIcon />}
          </button>
        </div>

        {!prefersReducedMotion ? (
          <button
            type="button"
            className={`${styles.soundHint} ${
              showSoundHint ? styles.soundHintVisible : ''
            }`}
            onClick={toggleMute}
            aria-label="Unmute introduction audio"
          >
            <span className={styles.soundHintDot} aria-hidden="true" />
            <span className={styles.soundHintLabel}>Tap for sound</span>
          </button>
        ) : null}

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
