import Link from 'next/link'
import { notFound } from 'next/navigation'
import { profile } from '@/data/profile'
import { traces } from '@/data/traces'
import ArchitectureDiagram from '@/components/ArchitectureDiagram/ArchitectureDiagram'
import RequestTracer from '@/components/RequestTracer/RequestTracer'
import ReadingProgress from '@/components/ReadingProgress/ReadingProgress'
import styles from './page.module.css'

export function generateStaticParams() {
  return Object.keys(profile.caseStudies).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const study = profile.caseStudies[slug]
  if (!study) {
    return { title: 'Case Study Not Found' }
  }
  return {
    title: `${study.title} — Case Study`,
    description: study.overview,
    alternates: {
      canonical: `/work/${slug}`,
    },
    openGraph: {
      title: `${study.title} — Case Study | ${profile.identity.name}`,
      description: study.overview,
    },
  }
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params
  const study = profile.caseStudies[slug]
  const project = profile.projects.find((p) => p.slug === slug)

  if (!study || !project) {
    notFound()
  }

  const trace = traces[study.traceId]
  const otherSlug = slug === 'aurum' ? 'careerpilot' : 'aurum'
  const otherStudy = profile.caseStudies[otherSlug]

  return (
    <>
      <ReadingProgress />
      <main className={styles.page}>
      <article className="container">
        <div className={styles.topNav}>
          <Link href="/#work" className={styles.backLink}>
            ← Back to work
          </Link>
          {otherStudy ? (
            <Link href={`/work/${otherSlug}`} className={styles.otherLink}>
              Next case study: {otherStudy.title} →
            </Link>
          ) : null}
        </div>

        <header className={styles.header}>
          <p className={styles.period}>
            {study.subtitle} · {study.period}
          </p>
          <h1 className={styles.title}>{study.title}</h1>
          <p className={styles.overview}>{study.overview}</p>

          <ul className={styles.stackList} aria-label={`${project.title} stack`}>
            {project.stack.map((tech) => (
              <li key={tech} className={styles.stackChip}>
                {tech}
              </li>
            ))}
          </ul>

          <div className={styles.linksRow}>
            {project.demoUrl ? (
              <span className={styles.demoWrap}>
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.primaryBtn}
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
              className={styles.secondaryBtn}
            >
              View code on GitHub
            </a>
          </div>
        </header>

        <section className={styles.section} aria-labelledby="what-it-does">
          <h2 id="what-it-does" className={styles.sectionTitle}>
            What it does
          </h2>
          <ul className={styles.bulletList}>
            {project.bullets.map((bullet) => (
              <li key={bullet} className={styles.bulletItem}>
                {bullet}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="architecture">
          <h2 id="architecture" className={styles.sectionTitle}>
            Architecture
          </h2>
          <ArchitectureDiagram
            nodes={study.architecture.nodes}
            projectTitle={study.title}
          />
          {trace ? (
            <div className={styles.tracerWrap}>
              <RequestTracer trace={trace} headingLevel="h3" />
            </div>
          ) : null}
        </section>

        <section className={styles.section} aria-labelledby="key-decisions">
          <h2 id="key-decisions" className={styles.sectionTitle}>
            Key decisions from the code
          </h2>
          <div className={styles.decisionsList}>
            {study.decisions.map((decision) => (
              <div key={decision.title} className={styles.decisionItem}>
                <h3 className={styles.decisionTitle}>{decision.title}</h3>
                <p className={styles.decisionDetail}>{decision.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="how-it-is-tested">
          <h2 id="how-it-is-tested" className={styles.sectionTitle}>
            How it is tested
          </h2>
          <p className={styles.testingText}>{study.testing}</p>
        </section>

        {study.todo ? (
          <section className={styles.section}>
            <p className={styles.testingText}>{study.todo}</p>
          </section>
        ) : null}
      </article>
    </main>
    </>
  )
}
