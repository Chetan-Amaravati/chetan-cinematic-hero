'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * useEntranceAnimation
 * Single automatic entrance sequence for the hero, plus scroll-out parallax.
 * Under prefers-reduced-motion, reveals immediately with zero motion.
 */
export default function useEntranceAnimation(containerRef, ready) {
  useEffect(() => {
    if (!containerRef.current || !ready) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReducedMotion) {
      const ctx = gsap.context(() => {
        gsap.set('[data-anim]', { opacity: 1, y: 0, yPercent: 0, clearProps: 'transform' })
      }, containerRef.current)
      return () => ctx.revert()
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        delay: 0.15,
      })

      tl.fromTo(
        '[data-anim="frame"]',
        { opacity: 0 },
        { opacity: 1, duration: 0.9, ease: 'power1.out' },
        0
      )
        .fromTo(
          '[data-anim="name-inner"]',
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.1 },
          0.2
        )
        .fromTo(
          '[data-anim="role"]',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.45'
        )
        .fromTo(
          '[data-anim="cta"]',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.35'
        )
        .fromTo(
          '[data-anim="controls"]',
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.35'
        )
        .fromTo(
          '[data-anim="scroll"]',
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          '-=0.3'
        )

      gsap
        .timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
        .to(
          '[data-anim="role"], [data-anim="cta"], [data-anim="controls"], [data-anim="scroll"]',
          {
            opacity: 0,
            y: -24,
            ease: 'none',
          },
          0
        )
        .to(
          '[data-anim="name-inner"]',
          {
            opacity: 0,
            yPercent: -50,
            stagger: 0.03,
            ease: 'none',
          },
          0
        )
        .to(
          '[data-anim="video"]',
          {
            opacity: 0.25,
            scale: 0.97,
            ease: 'none',
          },
          0
        )
    }, containerRef.current)

    return () => ctx.revert()
  }, [containerRef, ready])
}
