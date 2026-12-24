'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile, getProjectsForSkill } from '@/data/profile'
import { traces } from '@/data/traces'
import RequestTracer from '@/components/RequestTracer/RequestTracer'
import { GitHubIcon } from '@/components/SocialIcons'
import styles from './PortfolioSections.module.css'

gsap.registerPlugin(ScrollTrigger)

const FEATURED_PROJECTS = profile.projects.filter((p) => p.featured)
const SECONDARY_PROJECTS = profile.projects.filter((p) => !p.featured)

function TiltProjectCard({
  project,
  isHighlighted,
  isDimmed,
  activeSkill,
  onHoverProject,
}) {
  const cardRef = useRef(null)
  const [allowTilt, setAllowTilt] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setAllowTilt(fine && !reduced)
  }, [])

  const handlePointerMove = useCallback(
    (event) => {
      if (!allowTilt || !cardRef.current) return
      const rect = cardRef.current.getBoundingClientRect()
      const nx = (event.clientX - rect.left) / rect.width - 0.5
      const ny = (event.clientY - rect.top) / rect.height - 0.5
      const rx = (-ny * 8).toFixed(2)
      const ry = (nx * 10).toFixed(2)
      cardRef.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0, -4px, 0)`
    },
    [allowTilt]
  )

  const handlePointerLeave = useCallback(() => {
    if (cardRef.current) {
      cardRef.current.style.transform = ''
    }
    onHoverProject(null)
  }, [onHoverProject])

  return (
    <article
      ref={cardRef}
      id={`project-${project.slug}`}
      className={`${styles.tiltCard} ${
        isHighlighted ? styles.projectHighlighted : ''
      } ${isDimmed ? styles.projectDimmed : ''}`}
      onPointerMove={handlePointerMove}
      onMouseEnter={() => onHoverProject(project.slug)}
      onMouseLeave={handlePointerLeave}
      onFocus={() => onHoverProject(project.slug)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          onHoverProject(null)
        }
      }}
      data-tilt-card=""
    >
      <div className={styles.tiltHeader}>
        <div>
          <h4 className={styles.tiltTitle}>{project.title}</h4>
          <p className={styles.projectSubtitle}>
            {project.subtitle} ·{' '}
            <span className={styles.projectPeriod}>{project.period}</span>
          </p>
        </div>
        {isHighlighted && activeSkill ? (
          <span className={styles.matchBadge}>Uses {activeSkill}</span>
        ) : null}
      </div>

      <p className={styles.tiltSummary}>{project.summary}</p>

      <ul className={styles.bulletList}>
        {project.bullets.map((bullet) => (
          <li key={bullet} className={styles.bulletItem}>
            {bullet}
          </li>
        ))}
      </ul>

      <ul className={styles.stackList} aria-label={`${project.title} stack`}>
        {project.stack.map((tech) => (
          <li key={tech} className={styles.stackChip}>
            {tech}
          </li>
        ))}
      </ul>

      <div className={styles.projectLinks}>
        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
            className={styles.primaryAction}
          >
            Live demo
          </a>
        ) : null}
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className={styles.secondaryAction}
        >
          <GitHubIcon size={15} />
          <span>Code</span>
        </a>
      </div>
    </article>
  )
}

export default function PortfolioSections() {
  const rootRef = useRef(null)

  const [hoveredSkill, setHoveredSkill] = useState(null)
  const [lockedSkill, setLockedSkill] = useState(null)
  const [hoveredProjectSlug, setHoveredProjectSlug] = useState(null)
  const [activeChapters, setActiveChapters] = useState({
    aurum: 0,
    careerpilot: 0,
  })

  const activeSkill = lockedSkill || hoveredSkill
  const matchedProjects = activeSkill ? getProjectsForSkill(activeSkill) : []
  const matchedProjectSlugs = new Set(matchedProjects.map((p) => p.slug))

  const activeProject = hoveredProjectSlug
    ? profile.projects.find((p) => p.slug === hoveredProjectSlug)
    : null
  const activeProjectSkills = new Set(activeProject?.skillsUsed || [])

  const toggleSkillLock = (skill) => {
    setLockedSkill((prev) => (prev === skill ? null : skill))
  }

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined

    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      // Pinned scroll story behavior on desktop viewports
      mm.add('(min-width: 1024px)', () => {
        FEATURED_PROJECTS.forEach((project) => {
          const pinEl = root.querySelector(`[data-story-pin="${project.slug}"]`)
          const trackEl = root.querySelector(`[data-story-track="${project.slug}"]`)
          if (!pinEl || !trackEl) return

          ScrollTrigger.create({
            trigger: trackEl,
            start: 'top 96px',
            end: () => `+=${Math.max(0, trackEl.offsetHeight - pinEl.offsetHeight)}`,
            pin: pinEl,
            pinSpacing: false,
            invalidateOnRefresh: true,
          })
        })
      })

      // Chapter reveals & active chapter tracking
      FEATURED_PROJECTS.forEach((project) => {
        const chapters = root.querySelectorAll(`[data-story-chapter="${project.slug}"]`)
        chapters.forEach((chap, idx) => {
          gsap.fromTo(
            chap,
            { y: 18 },
            {
              y: 0,
              duration: 0.55,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: chap,
                start: 'top 84%',
                once: true,
              },
            }
          )

          ScrollTrigger.create({
            trigger: chap,
            start: 'top 52%',
            end: 'bottom 45%',
            onEnter: () =>
              setActiveChapters((prev) =>
                prev[project.slug] === idx ? prev : { ...prev, [project.slug]: idx }
              ),
            onEnterBack: () =>
              setActiveChapters((prev) =>
                prev[project.slug] === idx ? prev : { ...prev, [project.slug]: idx }
              ),
          })
        })
      })

      // Tilt cards entrance
      gsap.fromTo(
        '[data-tilt-card]',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-tilt-grid]',
            start: 'top 82%',
            once: true,
          },
        }
      )
    }, root)

    return () => {
      mm.revert()
      ctx.revert()
    }
  }, [])

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
    return () => cancelAnimationFrame(raf)
  }, [activeSkill])

  return (
    <div ref={rootRef}>
      {/* Section 5: Skills */}
      <section id="skills" className={styles.section}>
        <div className="container">
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Skills — where I&apos;ve used it</h2>
            <p className={styles.sectionIntro}>
              Select, focus, or hover a skill to highlight the matching projects below. Skills without a mapped project remain unhighlighted.
            </p>
          </div>

          <div className={styles.skillsStatus} aria-live="polite">
            {activeSkill ? (
              <p className={styles.skillsStatusText}>
                <strong>{activeSkill}</strong> — used in{' '}
                {matchedProjects.map((project, index) => (
                  <span key={project.slug}>
                    {index > 0 ? ', ' : ''}
                    <a href={`#project-${project.slug}`}>{project.title}</a>
                  </span>
                ))}
                {lockedSkill ? (
                  <>
                    {' · '}
                    <button
                      type="button"
                      className={styles.inlineResetBtn}
                      onClick={() => setLockedSkill(null)}
                    >
                      Clear selection
                    </button>
                  </>
                ) : null}
              </p>
            ) : activeProject ? (
              <p className={styles.skillsStatusText}>
                Highlighting skills used in <strong>{activeProject.title}</strong>.
              </p>
            ) : (
              <p className={styles.skillsStatusHint}>
                Tap or click any highlighted skill chip to lock matching projects.
              </p>
            )}
          </div>

          <div className={styles.skillsGroups}>
            {profile.skillGroups.map((group) => (
              <div key={group.category} className={styles.skillGroupRow}>
                <h3 className={styles.skillCategory}>{group.category}</h3>
                <ul className={styles.skillItems}>
                  {group.items.map((skill) => {
                    const mapped = getProjectsForSkill(skill)
                    const hasMapping = mapped.length > 0
                    const isSelected = activeSkill === skill
                    const isMatchedByProject = activeProjectSkills.has(skill)
                    const isHighlighted = isSelected || isMatchedByProject

                    if (!hasMapping) {
                      return (
                        <li key={skill}>
                          <span className={styles.skillPlain}>{skill}</span>
                        </li>
                      )
                    }

                    return (
                      <li key={skill}>
                        <button
                          type="button"
                          className={`${styles.skillBtn} ${
                            isHighlighted ? styles.skillBtnActive : ''
                          }`}
                          aria-pressed={lockedSkill === skill}
                          onMouseEnter={() => setHoveredSkill(skill)}
                          onMouseLeave={() => setHoveredSkill(null)}
                          onFocus={() => setHoveredSkill(skill)}
                          onBlur={() => setHoveredSkill(null)}
                          onClick={() => toggleSkillLock(skill)}
                        >
                          {skill}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Projects (Pinned Scroll Stories + Tilt Cards) */}
      <section id="work" className={styles.section}>
        <div className="container">
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Projects</h2>
            <p className={styles.sectionIntro}>
              Aurum Jewellery Store and CareerPilot AI as deep-dive pinned scroll stories with interactive request tracers, followed by three focused builds.
            </p>
            {activeSkill ? (
              <div className={styles.filterNotice} role="status" aria-live="polite">
                <span>
                  Filtered by <strong>{activeSkill}</strong> (
                  {matchedProjects.map((p) => p.title).join(', ')})
                </span>
                {lockedSkill ? (
                  <button
                    type="button"
                    className={styles.clearFilterBtn}
                    onClick={() => setLockedSkill(null)}
                  >
                    Clear
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className={styles.storyList}>
            {FEATURED_PROJECTS.map((project, storyIndex) => {
              const isHighlighted = matchedProjectSlugs.has(project.slug)
              const isDimmed = Boolean(activeSkill && !isHighlighted)
              const activeChapterIdx = activeChapters[project.slug] || 0

              return (
                <article
                  key={project.slug}
                  id={`project-${project.slug}`}
                  className={`${styles.storyArticle} ${
                    isHighlighted ? styles.projectHighlighted : ''
                  } ${isDimmed ? styles.projectDimmed : ''}`}
                  onMouseEnter={() => setHoveredProjectSlug(project.slug)}
                  onMouseLeave={() => setHoveredProjectSlug(null)}
                  onFocus={() => setHoveredProjectSlug(project.slug)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                      setHoveredProjectSlug(null)
                    }
                  }}
                >
                  <div
                    className={styles.storyTrack}
                    data-story-track={project.slug}
                  >
                    {/* Left Pinned Narrative Rail */}
                    <div className={styles.storyRailCol}>
                      <div
                        className={styles.storyPin}
                        data-story-pin={project.slug}
                      >
                        <div className={styles.projectHeader}>
                          <div>
                            <span className={styles.storyNumber}>
                              0{storyIndex + 1} · FEATURED CASE
                            </span>
                            <h3 className={styles.projectTitle}>
                              {project.title}
                            </h3>
                            <p className={styles.projectSubtitle}>
                              {project.subtitle} ·{' '}
                              <span className={styles.projectPeriod}>
                                {project.period}
                              </span>
                            </p>
                          </div>
                          {isHighlighted && activeSkill ? (
                            <span className={styles.matchBadge}>
                              Uses {activeSkill}
                            </span>
                          ) : null}
                        </div>

                        <p className={styles.projectSummary}>{project.summary}</p>

                        <ol
                          className={styles.chapterProgress}
                          aria-label={`${project.title} chapters`}
                        >
                          {['Key facts', 'Architecture & scope', 'Request tracer'].map(
                            (label, idx) => (
                              <li
                                key={label}
                                className={`${styles.chapterStep} ${
                                  activeChapterIdx === idx
                                    ? styles.chapterStepActive
                                    : ''
                                }`}
                              >
                                <span className={styles.chapterIndex}>
                                  0{idx + 1}
                                </span>
                                <span>{label}</span>
                              </li>
                            )
                          )}
                        </ol>

                        <ul
                          className={styles.stackList}
                          aria-label={`${project.title} tech stack`}
                        >
                          {project.stack.map((tech) => (
                            <li key={tech} className={styles.stackChip}>
                              {tech}
                            </li>
                          ))}
                        </ul>

                        <div className={styles.projectLinks}>
                          {project.demoUrl ? (
                            <span className={styles.demoLinkGroup}>
                              <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className={styles.primaryAction}
                              >
                                Live demo
                              </a>
                              {project.coldStartNote ? (
                                <span className={styles.coldStartNote}>
                                  {project.coldStartNote}
                                </span>
                              ) : null}
                            </span>
                          ) : null}

                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className={styles.secondaryAction}
                          >
                            <GitHubIcon size={15} />
                            <span>Code</span>
                          </a>

                          {project.caseStudyPath ? (
                            <Link
                              href={project.caseStudyPath}
                              className={styles.secondaryAction}
                            >
                              Case study
                            </Link>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    {/* Right Scroll Story Chapters */}
                    <div className={styles.storyChapters}>
                      <div
                        className={styles.chapterCard}
                        data-story-chapter={project.slug}
                      >
                        <h4 className={styles.subHeading}>01 · Key facts</h4>
                        <ul className={styles.factsList}>
                          {project.facts.map((fact) => (
                            <li key={fact} className={styles.factItem}>
                              {fact}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div
                        className={styles.chapterCard}
                        data-story-chapter={project.slug}
                      >
                        <h4 className={styles.subHeading}>
                          02 · Implementation
                        </h4>
                        <ul className={styles.bulletList}>
                          {project.bullets.map((bullet) => (
                            <li key={bullet} className={styles.bulletItem}>
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {project.traceId && traces[project.traceId] ? (
                        <div
                          className={styles.chapterCard}
                          data-story-chapter={project.slug}
                        >
                          <h4 className={styles.subHeading}>
                            03 · Live code-path tracer
                          </h4>
                          <RequestTracer
                            trace={traces[project.traceId]}
                            headingLevel="h4"
                          />
                        </div>
                      ) : null}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Other 3 projects as Tilt Cards */}
          <div className={styles.moreProjectsBlock}>
            <h3 className={styles.moreHeading}>More projects</h3>
            <div className={styles.tiltGrid} data-tilt-grid="">
              {SECONDARY_PROJECTS.map((project) => {
                const isHighlighted = matchedProjectSlugs.has(project.slug)
                const isDimmed = Boolean(activeSkill && !isHighlighted)
                return (
                  <TiltProjectCard
                    key={project.slug}
                    project={project}
                    isHighlighted={isHighlighted}
                    isDimmed={isDimmed}
                    activeSkill={activeSkill}
                    onHoverProject={setHoveredProjectSlug}
                  />
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
