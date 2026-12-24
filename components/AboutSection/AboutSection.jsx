'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '@/data/profile'
import LanyardIdCard from './LanyardIdCard'
import styles from './AboutSection.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function AboutSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const root = sectionRef.current
    if (!root) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-about-reveal]',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 78%',
            once: true,
          },
        }
      )

      const counterNodes = root.querySelectorAll('[data-counter-target]')
      counterNodes.forEach((node) => {
        const target = Number(node.getAttribute('data-counter-target') || 0)
        const suffix = node.getAttribute('data-counter-suffix') || ''
        const state = { val: 0 }

        gsap.to(state, {
          val: target,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            node.textContent = `${Math.round(state.val)}${suffix}`
          },
        })
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div data-about-reveal="">
            <LanyardIdCard />
          </div>

          <div className={styles.copyCol}>
            <div data-about-reveal="">
              <h2 className={styles.title}>About</h2>
              <p className={styles.summary}>{profile.identity.summary}</p>
            </div>

            <div className={styles.statsGrid} data-about-reveal="">
              {profile.stats.map((item) => (
                <div key={item.id} className={styles.statCard}>
                  <span
                    className={styles.statValue}
                    data-counter-target={item.value}
                    data-counter-suffix={item.suffix}
                  >
                    {item.value}
                    {item.suffix}
                  </span>
                  <span className={styles.statLabel}>{item.label}</span>
                  <span className={styles.statDetail}>{item.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
