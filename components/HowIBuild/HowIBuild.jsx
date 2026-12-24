'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '@/data/profile'
import styles from './HowIBuild.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function HowIBuild() {
  const sectionRef = useRef(null)
  const [activeId, setActiveId] = useState(profile.howIBuild[0].id)

  useEffect(() => {
    const root = sectionRef.current
    if (!root) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-build-step]',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 78%',
            once: true,
          },
        }
      )
    }, root)

    return () => ctx.revert()
  }, [])

  const activeStage =
    profile.howIBuild.find((item) => item.id === activeId) || profile.howIBuild[0]

  return (
    <section id="how-i-build" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={styles.head}>
          <h2 className={styles.title}>How I build</h2>
          <p className={styles.intro}>
            Step-by-step engineering process across my full-stack applications.
          </p>
        </div>

        <ol className={styles.stepTabs} aria-label="Engineering workflow steps">
          {profile.howIBuild.map((stage) => {
            const isActive = stage.id === activeStage.id
            return (
              <li key={stage.id} data-build-step="">
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveId(stage.id)}
                  className={`${styles.stepBtn} ${
                    isActive ? styles.stepBtnActive : ''
                  }`}
                >
                  <span className={styles.stepNum}>{stage.step}</span>
                  <span className={styles.stepName}>{stage.title}</span>
                </button>
              </li>
            )
          })}
        </ol>

        <div className={styles.detailCard} aria-live="polite" data-build-step="">
          <div className={styles.detailLeft}>
            <span className={styles.stageTag}>
              STEP {activeStage.step} · {activeStage.title.toUpperCase()}
            </span>
            <h3 className={styles.stageHeadline}>{activeStage.headline}</h3>
            <p className={styles.stageSummary}>{activeStage.summary}</p>
          </div>

          <div className={styles.detailRight}>
            <p className={styles.artifactsTitle}>In practice</p>
            <ul className={styles.artifactsList}>
              {activeStage.artifacts.map((artifact) => (
                <li key={artifact} className={styles.artifactItem}>
                  {artifact}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
