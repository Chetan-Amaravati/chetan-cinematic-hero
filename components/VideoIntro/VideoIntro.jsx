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

const ReplayIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="17"
    height="17"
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
  role = 'Java full stack developer. I build REST APIs with Spring Boot and FastAPI, React front ends, and the databases behind them.',
  resumePath = '/Chetan_Amaravati_Resume.pdf',
  resumeFileName = 'Chetan_Amaravati_Resume.pdf',
  nextSectionId = 'work',
}) {
  const containerRef = useRef(null)
  const fgVideoRef = useRef(null)
  const soundBtnRef = useRef(null)
  const userMutedRef = useRef(false)
  const windowBlurredRef = useRef(false)
  const hasEndedRef = useRef(false)

  const [isMuted, setIsMuted] = useState(false)
  const [hasEnded, setHasEnded] = useState(false)
  const [isReady, setIsReady] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEntranceAnimation(containerRef)

  const isHeroInAudioZone = useCallback(() => {
    const el = containerRef.current
    if (!el) return true
    const rect = el.getBoundingClientRect()
    const vh = window.innerHeight || 800
    return rect.bottom > vh * 0.45 && rect.top <= vh * 0.5
  }, [])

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

  // Strict-Mode-safe playback coordinator: unmuted-first on landing,
  // pauses when scrolling past hero or leaving tab/window, and pauses cleanly on unmount.
  useEffect(() => {
    const fg = fgVideoRef.current
    const container = containerRef.current
    if (!fg || !container) return undefined

    let cancelled = false
    let gestureCleanup = () => {}

    const handleLoaded = () => {
      if (!cancelled) setIsReady(true)
    }
    fg.addEventListener('canplay', handleLoaded)
    fg.addEventListener('loadeddata', handleLoaded)

    if (fg.readyState >= 2) {
      setIsReady(true)
    }

    const reducedNow =
      prefersReducedMotion ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedNow) {
      if (!fg.paused) fg.pause()
      return () => {
        cancelled = true
        fg.removeEventListener('canplay', handleLoaded)
        fg.removeEventListener('loadeddata', handleLoaded)
      }
    }

    let introComplete = false
    try {
      introComplete = sessionStorage.getItem('portfolio-intro-seen') === '1'
    } catch {
      introComplete = true
    }

    const shouldPlayNow = () =>
      introComplete &&
      !hasEndedRef.current &&
      document.visibilityState === 'visible' &&
      !windowBlurredRef.current &&
      isHeroInAudioZone()

    const attachGestureUnlock = () => {
      gestureCleanup()
      const unlockOnGesture = (e) => {
        if (soundBtnRef.current && soundBtnRef.current.contains(e.target)) {
          gestureCleanup()
          return
        }
        gestureCleanup()
        if (cancelled || userMutedRef.current || hasEndedRef.current) return
        fg.muted = false
        setIsMuted(false)
        if (fg.paused && shouldPlayNow()) {
          fg.play()?.catch(() => {})
        }
      }

      window.addEventListener('pointerdown', unlockOnGesture, { capture: true })
      window.addEventListener('touchend', unlockOnGesture, { capture: true })
      window.addEventListener('keydown', unlockOnGesture, { capture: true })
      window.addEventListener('click', unlockOnGesture, { capture: true })

      gestureCleanup = () => {
        window.removeEventListener('pointerdown', unlockOnGesture, { capture: true })
        window.removeEventListener('touchend', unlockOnGesture, { capture: true })
        window.removeEventListener('keydown', unlockOnGesture, { capture: true })
        window.removeEventListener('click', unlockOnGesture, { capture: true })
      }
    }

    const attemptPlay = () => {
      if (cancelled || !shouldPlayNow()) return
      fg.muted = userMutedRef.current
      const playPromise = fg.play()
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (cancelled) return
            setIsMuted(fg.muted)
          })
          .catch((err) => {
            if (cancelled) return
            if (err && err.name === 'AbortError') return
            // Browser blocked unmuted autoplay before first user gesture: keep visuals smooth
            // and immediately enable audio on the visitor's first interaction.
            fg.muted = true
            setIsMuted(true)
            fg.play()?.catch(() => {})
            attachGestureUnlock()
          })
      }
    }

    const syncPlayback = () => {
      if (cancelled) return
      if (shouldPlayNow()) {
        if (fg.paused) {
          attemptPlay()
        }
      } else if (!fg.paused) {
        fg.pause()
      }
    }

    const handleIntroDone = () => {
      introComplete = true
      attemptPlay()
    }

    const handleVisibility = () => {
      if (document.visibilityState !== 'visible') {
        if (!fg.paused) fg.pause()
      } else {
        windowBlurredRef.current = false
        syncPlayback()
      }
    }

    const handleBlur = () => {
      windowBlurredRef.current = true
      if (!fg.paused) fg.pause()
    }

    const handleFocus = () => {
      windowBlurredRef.current = false
      syncPlayback()
    }

    const handlePageHide = () => {
      if (!fg.paused) fg.pause()
    }

    // Fallback in case storage/event missed
    const fallbackTimer = introComplete
      ? null
      : setTimeout(() => {
          if (!introComplete) {
            introComplete = true
            attemptPlay()
          }
        }, 1600)

    if (introComplete) {
      attemptPlay()
    }

    const observer = new IntersectionObserver(
      () => syncPlayback(),
      { threshold: [0, 0.25, 0.45, 0.65] }
    )
    observer.observe(container)

    window.addEventListener('portfolio:intro-done', handleIntroDone)
    window.addEventListener('scroll', syncPlayback, { passive: true })
    window.addEventListener('resize', syncPlayback, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)
    window.addEventListener('blur', handleBlur)
    window.addEventListener('focus', handleFocus)
    window.addEventListener('pagehide', handlePageHide)

    return () => {
      cancelled = true
      if (fallbackTimer) clearTimeout(fallbackTimer)
      gestureCleanup()
      observer.disconnect()
      fg.removeEventListener('canplay', handleLoaded)
      fg.removeEventListener('loadeddata', handleLoaded)
      window.removeEventListener('portfolio:intro-done', handleIntroDone)
      window.removeEventListener('scroll', syncPlayback)
      window.removeEventListener('resize', syncPlayback)
      document.removeEventListener('visibilitychange', handleVisibility)
      window.removeEventListener('blur', handleBlur)
      window.removeEventListener('focus', handleFocus)
      window.removeEventListener('pagehide', handlePageHide)
      if (!fg.paused) fg.pause()
    }
  }, [videoSrc, prefersReducedMotion, isHeroInAudioZone])

  const handleCanPlay = useCallback(() => setIsReady(true), [])

  const handleEnded = useCallback(() => {
    hasEndedRef.current = true
    setHasEnded(true)
  }, [])

  const toggleSound = useCallback(() => {
    const fg = fgVideoRef.current
    if (!fg) {
      const next = !userMutedRef.current
      userMutedRef.current = next
      setIsMuted(next)
      return
    }

    if (hasEndedRef.current || fg.ended) {
      hasEndedRef.current = false
      setHasEnded(false)
      userMutedRef.current = false
      fg.currentTime = 0
      fg.muted = false
      setIsMuted(false)
      fg.play()?.catch(() => {})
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
          playsInline
          preload="metadata"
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
          <button
            ref={soundBtnRef}
            type="button"
            className={styles.controlButton}
            onClick={toggleSound}
            aria-label={hasEnded ? 'Replay' : isMuted ? 'Play sound' : 'Pause sound'}
            aria-pressed={!hasEnded && !isMuted}
          >
            {hasEnded ? (
              <ReplayIcon />
            ) : isMuted ? (
              <SoundOffIcon />
            ) : (
              <SoundOnIcon />
            )}
            <span className={styles.controlLabel}>
              {hasEnded ? 'Replay' : isMuted ? 'Play sound' : 'Pause sound'}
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
