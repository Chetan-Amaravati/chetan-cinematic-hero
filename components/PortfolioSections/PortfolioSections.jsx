'use client'

import { useState } from 'react'
import Link from 'next/link'
import { profile, getProjectsForSkill } from '@/data/profile'
import { traces } from '@/data/traces'
import RequestTracer from '@/components/RequestTracer/RequestTracer'
import styles from './PortfolioSections.module.css'

export default function PortfolioSections() {
  const [hoveredSkill, setHoveredSkill] = useState(null)
  const [lockedSkill, setLockedSkill] = useState(null)
  const [hoveredProjectSlug, setHoveredProjectSlug] = useState(null)
  const [expandedSlugs, setExpandedSlugs] = useState({})

  const activeSkill = lockedSkill || hoveredSkill
  const matchedProjects = activeSkill ? getProjectsForSkill(activeSkill) : []
  const matchedProjectSlugs = new Set(matchedProjects.map((p) => p.slug))

  const activeProject = hoveredProjectSlug
    ? profile.projects.find((p) => p.slug === hoveredProjectSlug)
    : null
  const activeProjectSkills = new Set(activeProject?.skillsUsed || [])

  const featuredProjects = profile.projects.filter((p) => p.featured)
  const compactProjects = profile.projects.filter((p) => !p.featured)

  const toggleSkillLock = (skill) => {
    setLockedSkill((prev) => (prev === skill ? null : skill))
  }

  const toggleExpandProject = (slug) => {
    setExpandedSlugs((prev) => ({
      ...prev,
      [slug]: !prev[slug],
    }))
  }

  return (
    <>
      {/* Work */}
      <section id="work" className={styles.section}>
        <div className="container">
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Selected work</h2>
            <p className={styles.sectionIntro}>
              Two full-stack systems explored in depth, followed by three focused builds.
            </p>
            {activeSkill ? (
              <div className={styles.filterNotice} role="status" aria-live="polite">
                <span>
                  Highlighting projects using <strong>{activeSkill}</strong>
                  {matchedProjects.length > 0
                    ? ` (${matchedProjects.map((p) => p.title).join(', ')})`
                    : ''}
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

          <div className={styles.featuredList}>
            {featuredProjects.map((project) => {
              const isHighlighted = matchedProjectSlugs.has(project.slug)
              const isDimmed = Boolean(activeSkill && !isHighlighted)

              return (
                <article
                  key={project.slug}
                  id={`project-${project.slug}`}
                  className={`${styles.featuredItem} ${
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
                  <div className={styles.featuredGrid}>
                    <div className={styles.featuredLead}>
                      <div className={styles.projectHeader}>
                        <div>
                          <h3 className={styles.projectTitle}>{project.title}</h3>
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

                      <ul className={styles.stackList} aria-label={`${project.title} tech stack`}>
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
                          Code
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

                    <div className={styles.featuredDetails}>
                      <h4 className={styles.subHeading}>Key facts</h4>
                      <ul className={styles.factsList}>
                        {project.facts.map((fact) => (
                          <li key={fact} className={styles.factItem}>
                            {fact}
                          </li>
                        ))}
                      </ul>

                      <h4 className={styles.subHeading}>Implementation</h4>
                      <ul className={styles.bulletList}>
                        {project.bullets.map((bullet) => (
                          <li key={bullet} className={styles.bulletItem}>
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {project.traceId && traces[project.traceId] ? (
                    <RequestTracer trace={traces[project.traceId]} />
                  ) : null}
                </article>
              )
            })}
          </div>

          <div className={styles.moreProjectsBlock}>
            <h3 className={styles.moreHeading}>More projects</h3>
            <div className={styles.compactList}>
              {compactProjects.map((project) => {
                const isExpanded = Boolean(expandedSlugs[project.slug])
                const isHighlighted = matchedProjectSlugs.has(project.slug)
                const isDimmed = Boolean(activeSkill && !isHighlighted)
                const panelId = `project-panel-${project.slug}`

                return (
                  <div
                    key={project.slug}
                    id={`project-${project.slug}`}
                    className={`${styles.compactRow} ${
                      isHighlighted ? styles.rowHighlighted : ''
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
                    <button
                      type="button"
                      className={styles.compactTrigger}
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      onClick={() => toggleExpandProject(project.slug)}
                    >
                      <span className={styles.compactMeta}>
                        <span className={styles.compactTitle}>
                          {project.title}
                        </span>
                        <span className={styles.compactRole}>
                          {project.subtitle} · {project.period}
                        </span>
                      </span>

                      <span className={styles.compactRight}>
                        {isHighlighted && activeSkill ? (
                          <span className={styles.matchBadge}>
                            {activeSkill}
                          </span>
                        ) : null}
                        <span className={styles.compactSummary}>
                          {project.summary}
                        </span>
                        <span className={styles.expandIndicator} aria-hidden="true">
                          {isExpanded ? '−' : '+'}
                        </span>
                      </span>
                    </button>

                    {isExpanded ? (
                      <div id={panelId} className={styles.compactPanel}>
                        <ul className={styles.bulletList}>
                          {project.bullets.map((bullet) => (
                            <li key={bullet} className={styles.bulletItem}>
                              {bullet}
                            </li>
                          ))}
                        </ul>

                        <div className={styles.compactFooter}>
                          <ul className={styles.stackList} aria-label={`${project.title} stack`}>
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
                              Code
                            </a>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className={`${styles.section} ${styles.sectionBorder}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Experience</h2>
          </div>

          {profile.experience.map((exp) => (
            <div key={exp.id} className={styles.experienceRow}>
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
        </div>
      </section>

      {/* Skills: Where I've used it */}
      <section id="skills" className={`${styles.section} ${styles.sectionBorder}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Skills — where I&apos;ve used it</h2>
            <p className={styles.sectionIntro}>
              Hover, focus, or tap a skill to highlight the projects that use it, or hover a project above to see its stack. Skills without a mapped project remain unhighlighted.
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
                      Reset
                    </button>
                  </>
                ) : null}
              </p>
            ) : activeProject ? (
              <p className={styles.skillsStatusText}>
                Showing skills used in <strong>{activeProject.title}</strong>.
              </p>
            ) : (
              <p className={styles.skillsStatusHint}>
                Tap or focus any highlighted skill to lock its matching projects.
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

      {/* Achievements & Education */}
      <section id="education" className={`${styles.section} ${styles.sectionBorder}`}>
        <div className="container">
          <div className={styles.credentialsGrid}>
            <div>
              <h2 className={styles.sectionTitle}>Achievements</h2>
              <ul className={styles.achievementsList}>
                {profile.achievements.map((item) => (
                  <li key={item.title} className={styles.achievementRow}>
                    <span className={styles.achievementTitle}>{item.title}</span>
                    <span className={styles.achievementDate}>{item.date}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className={styles.sectionTitle}>Education</h2>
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
          </div>
        </div>
      </section>
    </>
  )
}
