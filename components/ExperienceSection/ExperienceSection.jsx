'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '@/data/profile'
import styles from './ExperienceSection.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function ExperienceSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const root = sectionRef.current
    if (!root) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-exp-reveal]',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 80%',
            once: true,
          },
        }
      )
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={styles.head} data-exp-reveal="">
          <h2 className={styles.title}>Experience</h2>
        </div>

        {profile.experience.map((exp) => (
          <div key={exp.id} className={styles.experienceCard} data-exp-reveal="">
            <div className={styles.experienceMeta}>
              <p className={styles.experienceCompany}>
                {exp.company}{' '}
                <span className={styles.mutedText}>({exp.companyNote})</span>
              </p>
              <p className={styles.experienceDate}>
                {exp.period} · {exp.location}
              </p>
            </div>

            <div className={styles.experienceBody}>
              <h3 className={styles.experienceRole}>{exp.role}</h3>
              <ul className={styles.bulletList}>
                {exp.bullets.map((bullet) => (
                  <li key={bullet} className={styles.bulletItem}>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}

        <div id="education" className={styles.credentialsGrid} data-exp-reveal="">
          <div className={styles.credPanel}>
            <h2 className={styles.subSectionTitle}>Education</h2>
            {profile.education.map((edu) => (
              <div key={edu.institution} className={styles.educationBlock}>
                <h3 className={styles.educationSchool}>{edu.institution}</h3>
                <p className={styles.educationDegree}>{edu.degree}</p>
                <p className={styles.educationMeta}>
                  {edu.period} · {edu.grade} · {edu.location}
                </p>
              </div>
            ))}
          </div>

          <div className={styles.credPanel}>
            <h2 className={styles.subSectionTitle}>Achievements</h2>
            <ul className={styles.achievementsList}>
              {profile.achievements.map((item) => (
                <li key={item.title} className={styles.achievementRow}>
                  <span className={styles.achievementTitle}>{item.title}</span>
                  <span className={styles.achievementDate}>{item.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
