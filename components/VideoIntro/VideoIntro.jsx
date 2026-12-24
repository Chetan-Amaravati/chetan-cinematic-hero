'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import useEntranceAnimation from './useEntranceAnimation'
import styles from './VideoIntro.module.css'

const CinematicLayer = dynamic(() => import('./CinematicLayer'), {
  ssr: false,
})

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

  // Play strictly once with audio ON (no mute fallback, no loop).
  // Pauses cleanly when scrolling past hero or leaving tab/window, and resumes until ended.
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

    const attachGestureUnmute = () => {
      gestureCleanup()
      const unmuteOnGesture = () => {
        gestureCleanup()
        if (cancelled || hasEndedRef.current) return
        fg.muted = false
        if (fg.paused && shouldPlayNow()) {
          fg.play()?.catch(() => {})
        }
      }

      window.addEventListener('pointerdown', unmuteOnGesture, { capture: true })
      window.addEventListener('touchend', unmuteOnGesture, { capture: true })
      window.addEventListener('keydown', unmuteOnGesture, { capture: true })
      window.addEventListener('click', unmuteOnGesture, { capture: true })

      gestureCleanup = () => {
        window.removeEventListener('pointerdown', unmuteOnGesture, { capture: true })
        window.removeEventListener('touchend', unmuteOnGesture, { capture: true })
        window.removeEventListener('keydown', unmuteOnGesture, { capture: true })
        window.removeEventListener('click', unmuteOnGesture, { capture: true })
      }
    }

    const attemptPlay = () => {
      if (cancelled || !shouldPlayNow()) return
      fg.muted = false
      const playPromise = fg.play()
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.catch((err) => {
          if (cancelled) return
          if (err && err.name === 'AbortError') return
          // Chrome/Safari block unmuted autoplay before the first user gesture on an untouched tab.
          // Start playback immediately so the video is never stuck paused, and unmute on first interaction.
          fg.muted = true
          fg.play()?.catch(() => {})
          attachGestureUnmute()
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
