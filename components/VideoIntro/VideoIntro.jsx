'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import CinematicLayer from './CinematicLayer'
import useEntranceAnimation from './useEntranceAnimation'
import styles from './VideoIntro.module.css'

// --- Inline icons (no external icon package needed) -----------------------
const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M8 5.5v13l11-6.5-11-6.5z" />
  </svg>
)
const PauseIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
  </svg>
)
const MuteIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M4 9v6h4l5 5V4L8 9H4z" />
  </svg>
)
const UnmuteIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M4 9v6h4l5 5V4L8 9H4z" />
    <path d="M16.5 12a4.5 4.5 0 0 0-2.3-3.93v7.86A4.5 4.5 0 0 0 16.5 12z" />
    <path d="M14.2 4.45v2.06c2.87.99 4.8 3.7 4.8 6.99s-1.93 6-4.8 6.99v2.06C18.05 21.44 21 17.06 21 12s-2.95-9.44-6.8-10.55z" />
  </svg>
)

/**
 * VideoIntro — fullscreen cinematic hero.
 *
 * Usage:
 *   <VideoIntro
 *     videoSrc="/videos/chetan-hero.mp4"
 *     eyebrow="Full Stack Developer — Java · AI/ML"
 *     firstName="Chetan"
 *     lastName="Amaravati"
 *     role="Building intelligent, full-stack products at the intersection of software and AI."
 *     nextSectionId="work"
 *   />
 */
export default function VideoIntro({
  videoSrc = '/videos/chetan-hero.mp4',
  posterSrc,
  eyebrow = 'Full Stack Developer — Java · AI / ML',
  firstName = 'Chetan',
  lastName = 'Amaravati',
  role = 'Building intelligent, full-stack products at the intersection of software and AI.',
  nextSectionId = 'next-section',
}) {
  const containerRef = useRef(null)
  const fgVideoRef = useRef(null)
  const bgVideoRef = useRef(null)

  const [isMuted, setIsMuted] = useState(true)
  const [isPlaying, setIsPlaying] = useState(true)
  const [showSoundHint, setShowSoundHint] = useState(true)
  const [isReady, setIsReady] = useState(false)

  useEntranceAnimation(containerRef, isReady)

  // Robust check for video ready state (fixes issues where onCanPlay doesn't trigger in time/from cache)
  useEffect(() => {
    const fg = fgVideoRef.current
    if (!fg) return

    if (fg.readyState >= 3) {
      setIsReady(true)
      return
    }

    const handleReady = () => setIsReady(true)
    fg.addEventListener('canplay', handleReady)
    fg.addEventListener('canplaythrough', handleReady)
    fg.addEventListener('loadeddata', handleReady)

    return () => {
      fg.removeEventListener('canplay', handleReady)
      fg.removeEventListener('canplaythrough', handleReady)
      fg.removeEventListener('loadeddata', handleReady)
    }
  }, [videoSrc])

  // Auto-hide the "tap for sound" badge after a few seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowSoundHint(false), 4500)
    return () => clearTimeout(timer)
  }, [])

  // Keep the blurred background video in lockstep with the foreground one
  useEffect(() => {
    const fg = fgVideoRef.current
    const bg = bgVideoRef.current
    if (!fg || !bg) return

    const sync = () => {
      if (Math.abs(fg.currentTime - bg.currentTime) > 0.25) {
        bg.currentTime = fg.currentTime
      }
    }
    fg.addEventListener('timeupdate', sync)
    return () => fg.removeEventListener('timeupdate', sync)
  }, [])

  const handleCanPlay = useCallback(() => setIsReady(true), [])

  const togglePlay = useCallback(() => {
    const fg = fgVideoRef.current
    const bg = bgVideoRef.current
    if (!fg) return
    if (fg.paused) {
      fg.play()
      bg?.play()
      setIsPlaying(true)
    } else {
      fg.pause()
      bg?.pause()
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
      ?.scrollIntoView({ behavior: 'smooth' })
  }, [nextSectionId])

  return (
    <section className={styles.heroWrapper} ref={containerRef}>
      <div className={styles.stickyHero} data-anim="frame">
        {/* Background ambient (blurred duplicate) */}
        <video
          ref={bgVideoRef}
          className={styles.bgVideo}
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          tabIndex={-1}
          data-anim="video"
        />

        {/* Foreground video */}
        <video
          ref={fgVideoRef}
          className={styles.fgVideo}
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          muted={isMuted}
          loop
          playsInline
          onCanPlay={handleCanPlay}
          data-anim="video"
          aria-label={`${firstName} ${lastName} — introduction video`}
        />

        <div className={styles.gradientOverlay} />

        <CinematicLayer />

        {/* HUD-style recording indicator — the signature detail */}
        <div className={styles.timecode} data-anim="controls">
          <span className={styles.recDot} />
          LIVE FOOTAGE
        </div>

        {/* Content */}
        <div className={styles.content}>
          <span className={styles.eyebrow} data-anim="eyebrow">
            {eyebrow}
          </span>

          <h1 className={styles.name}>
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
        </div>

        {/* Controls */}
        <div className={styles.controls} data-anim="controls">
          <button
            type="button"
            className={styles.glassButton}
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button
            type="button"
            className={styles.glassButton}
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
          >
            {isMuted ? <MuteIcon /> : <UnmuteIcon />}
          </button>
        </div>

        {/* Tap for sound badge */}
        <button
          type="button"
          className={`${styles.soundHint} ${
            showSoundHint ? styles.soundHintVisible : ''
          }`}
          onClick={toggleMute}
        >
          <span className={styles.soundHintPulse} />
          <span className={styles.soundHintLabel}>Tap for sound</span>
        </button>

        {/* Scroll indicator */}
        <button
          type="button"
          className={styles.scrollIndicator}
          onClick={scrollToNext}
          data-anim="scroll"
          aria-label="Scroll to next section"
        >
          <span className={styles.scrollTrack}>
            <span className={styles.scrollPulse} />
          </span>
          <span className={styles.scrollLabel}>Scroll</span>
        </button>
      </div>
    </section>
  )
}
