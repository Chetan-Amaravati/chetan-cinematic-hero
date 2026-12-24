'use client'

import { useCallback, useEffect, useId, useState } from 'react'
import styles from './RequestTracer.module.css'

export default function RequestTracer({ trace, headingLevel = 'h4' }) {
  const headingId = useId()
  const HeadingTag = headingLevel === 'h3' ? 'h3' : 'h4'
  const [stepIndex, setStepIndex] = useState(0)
  const [activeScenarioId, setActiveScenarioId] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  const steps = trace?.steps || []
  const scenarios = trace?.scenarios || []

  const activeScenario = activeScenarioId
    ? scenarios.find((s) => s.id === activeScenarioId) || null
    : null

  const stopIndex = activeScenario
    ? Math.max(
        0,
        steps.findIndex((s) => s.id === activeScenario.stopStepId)
      )
    : steps.length - 1

  const clampedIndex = Math.min(stepIndex, stopIndex)
  const currentStep = steps[clampedIndex] || steps[0]
  const isAtTargetStop = Boolean(activeScenario && clampedIndex === stopIndex)
  const isErrorStop = Boolean(isAtTargetStop && activeScenario?.kind === 'error')
  const isIdempotentStop = Boolean(
    isAtTargetStop && activeScenario?.kind === 'idempotent'
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setPrefersReducedMotion(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!isPlaying) return undefined

    if (clampedIndex >= stopIndex) {
      setIsPlaying(false)
      return undefined
    }

    const delay = prefersReducedMotion ? 300 : 850
    const timer = setTimeout(() => {
      setStepIndex((prev) => {
        const next = prev + 1
        if (next >= stopIndex) {
          setIsPlaying(false)
          return stopIndex
        }
        return next
      })
    }, delay)

    return () => clearTimeout(timer)
  }, [isPlaying, clampedIndex, stopIndex, prefersReducedMotion])

  const handlePlayToggle = useCallback(() => {
    if (isPlaying) {
      setIsPlaying(false)
      return
    }
    if (clampedIndex >= stopIndex) {
      setStepIndex(0)
    }
    if (prefersReducedMotion) {
      setStepIndex(stopIndex)
      setIsPlaying(false)
      return
    }
    setIsPlaying(true)
  }, [isPlaying, clampedIndex, stopIndex, prefersReducedMotion])

  const handleStep = useCallback(() => {
    setIsPlaying(false)
    setStepIndex((prev) => (prev < stopIndex ? prev + 1 : 0))
  }, [stopIndex])

  const handleReset = useCallback(() => {
    setIsPlaying(false)
    setActiveScenarioId(null)
    setStepIndex(0)
  }, [])

  const handleSelectScenario = useCallback(
    (scenario) => {
      setIsPlaying(false)
      if (activeScenarioId === scenario.id) {
        setActiveScenarioId(null)
        setStepIndex(0)
        return
      }
      const targetIdx = steps.findIndex((s) => s.id === scenario.stopStepId)
      setActiveScenarioId(scenario.id)
      setStepIndex(targetIdx >= 0 ? targetIdx : 0)
    },
    [activeScenarioId, steps]
  )

  const handleSelectNode = useCallback(
    (index) => {
      setIsPlaying(false)
      if (activeScenario && index > stopIndex) {
        setActiveScenarioId(null)
      }
      setStepIndex(index)
    },
    [activeScenario, stopIndex]
  )

  const handleNodeKeyDown = useCallback(
    (event, index) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        event.preventDefault()
        const nextIdx = Math.min(steps.length - 1, index + 1)
        handleSelectNode(nextIdx)
        event.currentTarget
          .closest('[role="list"]')
          ?.querySelectorAll('button')
          [nextIdx]?.focus()
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        event.preventDefault()
        const prevIdx = Math.max(0, index - 1)
        handleSelectNode(prevIdx)
        event.currentTarget
          .closest('[role="list"]')
          ?.querySelectorAll('button')
          [prevIdx]?.focus()
      }
    },
    [steps.length, handleSelectNode]
  )

  if (!trace || steps.length === 0) return null

  const activeSymbol = isAtTargetStop
    ? activeScenario.symbol
    : currentStep.symbol
  const activeEndpoint = isAtTargetStop
    ? activeScenario.endpoint
    : currentStep.endpoint
  const activeStatus = isAtTargetStop
    ? activeScenario.statusCode
    : currentStep.statusCode
  const activeSummary = isAtTargetStop
    ? activeScenario.reason
    : currentStep.summary

  return (
    <div className={styles.tracer} aria-labelledby={headingId}>
      <div className={styles.topBar}>
        <div>
          <HeadingTag id={headingId} className={styles.title}>
            {trace.title}
          </HeadingTag>
          <p className={styles.disclaimer}>{trace.disclaimer}</p>
        </div>

        <div className={styles.playbackControls}>
          <button
            type="button"
            className={`${styles.ctrlBtn} ${styles.ctrlPrimary}`}
            onClick={handlePlayToggle}
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            className={styles.ctrlBtn}
            onClick={handleStep}
          >
            Step
          </button>
          <button
            type="button"
            className={styles.ctrlBtn}
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </div>

      <div className={styles.scenarioBar}>
        <span className={styles.scenarioLabel}>Try to break it:</span>
        <div className={styles.scenarioChips}>
          {scenarios.map((scenario) => {
            const selected = activeScenarioId === scenario.id
            return (
              <button
                key={scenario.id}
                type="button"
                aria-pressed={selected}
                onClick={() => handleSelectScenario(scenario)}
                className={`${styles.scenarioChip} ${
                  selected
                    ? scenario.kind === 'idempotent'
                      ? styles.chipIdempotent
                      : styles.chipError
                    : ''
                }`}
              >
                {scenario.label}
              </button>
            )
          })}
        </div>
      </div>

      <ol className={styles.track} role="list" aria-label={`${trace.title} request steps`}>
        {steps.map((step, index) => {
          const isCurrent = index === clampedIndex
          const isCompleted = index < clampedIndex
          const isHaltedHere = isCurrent && isErrorStop
          const isIdempotentHere = isCurrent && isIdempotentStop
          const isUnreached = Boolean(activeScenario && index > stopIndex)

          const stateClass = isHaltedHere
            ? styles.nodeError
            : isIdempotentHere
            ? styles.nodeOk
            : isCurrent
            ? styles.nodeActive
            : isCompleted
            ? styles.nodeDone
            : isUnreached
            ? styles.nodeSkipped
            : styles.nodeIdle

          return (
            <li
              key={step.id}
              className={`${styles.stepItem} ${
                isCompleted ? styles.connectorDone : ''
              } ${isCurrent && index > 0 ? styles.connectorToActive : ''}`}
            >
              <button
                type="button"
                className={`${styles.nodeBtn} ${stateClass}`}
                aria-current={isCurrent ? 'step' : undefined}
                onClick={() => handleSelectNode(index)}
                onKeyDown={(event) => handleNodeKeyDown(event, index)}
              >
                <span className={styles.nodeDot} aria-hidden="true">
                  {index + 1}
                </span>
                <span className={styles.nodeText}>{step.shortLabel}</span>
              </button>
            </li>
          )
        })}
      </ol>

      <div
        className={`${styles.detailPanel} ${
          isErrorStop
            ? styles.detailError
            : isIdempotentStop
            ? styles.detailOk
            : ''
        }`}
        aria-live="polite"
      >
        <div className={styles.detailMeta}>
          <span className={styles.stepCounter}>
            {isErrorStop
              ? `Halted at step ${clampedIndex + 1} of ${steps.length}`
              : isIdempotentStop
              ? `Completed idempotently at step ${clampedIndex + 1} of ${steps.length}`
              : `Step ${clampedIndex + 1} of ${steps.length} · ${currentStep.layer}`}
          </span>

          {activeStatus && activeStatus !== '—' ? (
            <span
              className={`${styles.statusBadge} ${
                isErrorStop
                  ? styles.statusError
                  : isIdempotentStop
                  ? styles.statusOk
                  : styles.statusInfo
              }`}
            >
              {activeStatus}
            </span>
          ) : null}
        </div>

        <div className={styles.codeRow}>
          <code className={styles.symbol}>{activeSymbol}</code>
          <code className={styles.endpoint}>{activeEndpoint}</code>
        </div>

        <p className={styles.summary}>{activeSummary}</p>
      </div>
    </div>
  )
}
