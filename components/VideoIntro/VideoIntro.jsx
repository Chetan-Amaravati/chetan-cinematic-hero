'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import useEntranceAnimation from './useEntranceAnimation'
import styles from './VideoIntro.module.css'

const CinematicLayer = dynamic(() => import('./CinematicLayer'), {
  ssr: false,
})

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
    <path d="M8 5.5v13l11-6.5-11-6.5z" />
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
  const windowBlurredRef = useRef(false)
  const hasEndedRef = useRef(false)

  const [isReady, setIsReady] = useState(false)
  const [needsTapToPlay, setNeedsTapToPlay] = useState(false)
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
        setNeedsTapToPlay(false)
        const fg = fgVideoRef.current
        if (fg && !fg.paused) fg.pause()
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

  // Play video AND audio together once on every visit & refresh (never muted silently).
  // If browser autoplay policy requires a user gesture before sound can start, wait at 00:00
  // on the poster frame and launch video + audio together cleanly on the first interaction.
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

    const shouldPlayNow = () =>
      !hasEndedRef.current &&
      document.visibilityState === 'visible' &&
      !windowBlurredRef.current &&
      isHeroInAudioZone()

    const attachGestureLaunch = () => {
      gestureCleanup()
      const launchOnGesture = () => {
        gestureCleanup()
        if (cancelled || hasEndedRef.current) return
        if (!shouldPlayNow()) return
        fg.muted = false
        const p = fg.play()
        if (p && typeof p.then === 'function') {
          p.then(() => {
            if (!cancelled) setNeedsTapToPlay(false)
          }).catch(() => {})
        }
      }

      window.addEventListener('pointerdown', launchOnGesture, { capture: true })
      window.addEventListener('touchend', launchOnGesture, { capture: true })
      window.addEventListener('keydown', launchOnGesture, { capture: true })
      window.addEventListener('click', launchOnGesture, { capture: true })

      gestureCleanup = () => {
        window.removeEventListener('pointerdown', launchOnGesture, { capture: true })
        window.removeEventListener('touchend', launchOnGesture, { capture: true })
        window.removeEventListener('keydown', launchOnGesture, { capture: true })
        window.removeEventListener('click', launchOnGesture, { capture: true })
      }
    }

    const attemptPlay = () => {
      if (cancelled || !shouldPlayNow()) return
      fg.muted = false
      const playPromise = fg.play()
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (cancelled) return
            gestureCleanup()
            setNeedsTapToPlay(false)
          })
          .catch((err) => {
            if (cancelled) return
            if (err && err.name === 'AbortError') return
            // Do not mute silently: keep video at 00:00 and play video + sound together on first interaction.
            setNeedsTapToPlay(true)
            attachGestureLaunch()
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

    attemptPlay()

    const observer = new IntersectionObserver(
      () => syncPlayback(),
      { threshold: [0, 0.25, 0.45, 0.65] }
    )
    observer.observe(container)

    window.addEventListener('scroll', syncPlayback, { passive: true })
    window.addEventListener('resize', syncPlayback, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)
    window.addEventListener('blur', handleBlur)
    window.addEventListener('focus', handleFocus)
    window.addEventListener('pagehide', handlePageHide)

    return () => {
      cancelled = true
      gestureCleanup()
      observer.disconnect()
      fg.removeEventListener('canplay', handleLoaded)
      fg.removeEventListener('loadeddata', handleLoaded)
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
    setNeedsTapToPlay(false)
  }, [])

  const handlePromptClick = useCallback(() => {
    const fg = fgVideoRef.current
    if (!fg || hasEndedRef.current) return
    fg.muted = false
    fg.play()
      ?.then(() => setNeedsTapToPlay(false))
      .catch(() => {})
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
          playsInline
          preload="metadata"
          onCanPlay={handleCanPlay}
          onEnded={handleEnded}
          data-anim="video"
          aria-label={`${firstName} ${lastName} — introduction video`}
        />

        <div className={styles.gradientOverlay} />

        {isDesktop && isReady && !prefersReducedMotion ? <CinematicLayer /> : null}

        {needsTapToPlay && !prefersReducedMotion ? (
          <button
            type="button"
            className={styles.audioPromptBtn}
            onClick={handlePromptClick}
            aria-label="Play intro with sound"
          >
            <PlayIcon />
            <span>Play intro with sound</span>
          </button>
        ) : null}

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
