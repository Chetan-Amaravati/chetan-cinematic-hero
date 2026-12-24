'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * useEntranceAnimation
 * Single automatic entrance sequence for the hero, plus scroll-out parallax.
 * Keeps initial paint visible for LCP and respects prefers-reduced-motion.
 */
export default function useEntranceAnimation(containerRef) {
  useEffect(() => {
    if (!containerRef.current) return undefined

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReducedMotion) {
      return undefined
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      })

      tl.fromTo(
        '[data-anim="name-inner"]',
        { yPercent: 105 },
        { yPercent: 0, duration: 0.75, stagger: 0.08 },
        0
      )
        .fromTo(
          '[data-anim="role"]',
          { y: 10 },
          { y: 0, duration: 0.55 },
          0.12
        )
        .fromTo(
          '[data-anim="cta"]',
          { y: 8 },
          { y: 0, duration: 0.5 },
          0.18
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
            immediateRender: false,
          },
          0
        )
        .to(
          '[data-anim="name-block"]',
          {
            opacity: 0,
            y: -30,
            ease: 'none',
            immediateRender: false,
          },
          0
        )
        .to(
          '[data-anim="video"]',
          {
            opacity: 0.25,
            scale: 0.97,
            ease: 'none',
            immediateRender: false,
          },
          0
        )
    }, containerRef.current)

    return () => ctx.revert()
  }, [containerRef])
}
