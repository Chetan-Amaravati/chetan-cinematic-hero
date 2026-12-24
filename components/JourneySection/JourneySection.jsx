'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '@/data/profile'
import styles from './JourneySection.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function JourneySection() {
  const sectionRef = useRef(null)
  const lineFillRef = useRef(null)

  useEffect(() => {
    const root = sectionRef.current
    const lineFill = lineFillRef.current
    if (!root || !lineFill) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      lineFill.style.transform = 'scaleY(1)'
      return undefined
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineFill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-journey-track]',
            start: 'top 72%',
            end: 'bottom 70%',
            scrub: true,
          },
        }
      )

      const nodes = root.querySelectorAll('[data-journey-item]')
      nodes.forEach((node) => {
        gsap.fromTo(
          node,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: node,
              start: 'top 84%',
              once: true,
            },
          }
        )
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section id="journey" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={styles.head}>
          <h2 className={styles.title}>Journey</h2>
          <p className={styles.intro}>
            Education, internship, and engineering builds ordered over time.
          </p>
        </div>

        <div className={styles.timeline} data-journey-track="">
          <div className={styles.rail} aria-hidden="true">
            <div ref={lineFillRef} className={styles.railFill} />
          </div>

          <ol className={styles.list}>
            {profile.journey.map((item) => (
              <li
                key={item.id}
                className={styles.item}
                data-journey-item=""
              >
                <span className={styles.nodeDot} aria-hidden="true" />
                <div className={styles.card}>
                  <div className={styles.cardTop}>
                    <span className={styles.period}>{item.period}</span>
                    <span className={styles.kind}>{item.kind}</span>
                  </div>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  <p className={styles.itemSubtitle}>{item.subtitle}</p>
                  <p className={styles.itemSummary}>{item.summary}</p>
                  <ul className={styles.tags} aria-label={`${item.title} technologies`}>
                    {item.tags.map((tag) => (
                      <li key={tag} className={styles.tag}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
