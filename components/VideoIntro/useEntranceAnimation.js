'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * useEntranceAnimation
 * Orchestrates the hero's page-load reveal and scroll-driven parallax transitions.
 *
 * @param {React.RefObject} containerRef - scope for gsap.context
 * @param {boolean} ready - gate the timeline until the video can play
 */
export default function useEntranceAnimation(containerRef, ready) {
  useEffect(() => {
    if (!containerRef.current || !ready) return

    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches

      // --- Entrance Timeline ---
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        delay: 0.2,
      })

      if (prefersReducedMotion) {
        tl.to(
          '[data-anim]',
          { opacity: 1, duration: 0.6, stagger: 0.12 },
          0
        )
        return
      }

      tl.fromTo(
        '[data-anim="frame"]',
        { opacity: 0 },
        { opacity: 1, duration: 1.2, ease: 'power1.out' },
        0
      )
        .fromTo(
          '[data-anim="eyebrow"]',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.7 },
          0.3
        )
        .fromTo(
          '[data-anim="name-inner"]',
          { yPercent: 115, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.12 },
          0.45
        )
        .fromTo(
          '[data-anim="role"]',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.5'
        )
        .fromTo(
          '[data-anim="controls"]',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 },
          '-=0.4'
        )
        .fromTo(
          '[data-anim="scroll"]',
          { opacity: 0 },
          { opacity: 1, duration: 0.8 },
          '-=0.3'
        )

      // --- Scroll-bound Animations ---
      gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      })
      .to('[data-anim="eyebrow"], [data-anim="role"], [data-anim="controls"], [data-anim="scroll"]', {
        opacity: 0,
        y: -30,
        ease: 'none',
      }, 0)
      .to('[data-anim="name-inner"]', {
        opacity: 0,
        yPercent: -60,
        stagger: 0.03,
        ease: 'none',
      }, 0)
      .to('[data-anim="video"]', {
        opacity: 0.15,
        scale: 0.95,
        ease: 'none',
      }, 0)

    }, containerRef.current)

    return () => ctx.revert()
  }, [containerRef, ready])
}
