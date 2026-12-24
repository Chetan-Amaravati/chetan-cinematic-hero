'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { profile } from '@/data/profile'
import styles from './AboutSection.module.css'

export default function LanyardIdCard() {
  const stageRef = useRef(null)
  const cardPivotRef = useRef(null)
  const strapRef = useRef(null)
  const sheenRef = useRef(null)

  const stateRef = useRef({
    rx: 0,
    ry: 0,
    rz: 0,
    tx: 0,
    ty: 0,
    vx: 0,
    vy: 0,
    vrx: 0,
    vry: 0,
    targetRx: 0,
    targetRy: 0,
    targetTx: 0,
    targetTy: 0,
    dragging: false,
    hovering: false,
    dragStartX: 0,
    dragStartY: 0,
    baseTx: 0,
    baseTy: 0,
  })

  const [flipped, setFlipped] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarseMq = window.matchMedia('(pointer: coarse)')

    const syncPrefs = () => {
      setReducedMotion(motionMq.matches || coarseMq.matches)
    }
    syncPrefs()
    motionMq.addEventListener('change', syncPrefs)
    coarseMq.addEventListener('change', syncPrefs)

    let rafId = null
    const start = performance.now()

    const tick = (now) => {
      rafId = requestAnimationFrame(tick)
      const s = stateRef.current
      const pivot = cardPivotRef.current
      if (!pivot) return

      const elapsed = (now - start) / 1000
      const isSimple = motionMq.matches || coarseMq.matches

      let idleSwing = 0
      if (!s.dragging && !s.hovering && !isSimple) {
        idleSwing = Math.sin(elapsed * 1.45) * 2.2
      }

      const stiffness = s.dragging ? 0.28 : 0.12
      const damping = s.dragging ? 0.72 : 0.82

      s.vx = (s.vx + (s.targetTx - s.tx) * stiffness) * damping
      s.vy = (s.vy + (s.targetTy - s.ty) * stiffness) * damping
      s.tx += s.vx
      s.ty += s.vy

      const dragAngleZ = Math.max(-14, Math.min(14, -s.tx * 0.12 + idleSwing))
      s.rz += (dragAngleZ - s.rz) * 0.18

      s.vrx = (s.vrx + (s.targetRx - s.rx) * 0.14) * 0.8
      s.vry = (s.vry + (s.targetRy - s.ry) * 0.14) * 0.8
      s.rx += s.vrx
      s.ry += s.vry

      pivot.style.transform = `translate3d(${s.tx.toFixed(2)}px, ${s.ty.toFixed(2)}px, 0) rotateZ(${s.rz.toFixed(2)}deg) rotateX(${s.rx.toFixed(2)}deg) rotateY(${s.ry.toFixed(2)}deg)`

      if (strapRef.current) {
        const stretch = Math.max(0.88, Math.min(1.24, 1 + s.ty / 220))
        strapRef.current.style.transform = `rotateZ(${(s.rz * 0.75).toFixed(2)}deg) scaleY(${stretch.toFixed(3)})`
      }

      if (sheenRef.current) {
        const sheenOpacity = s.hovering || s.dragging ? 0.32 : 0.12
        const shiftX = (s.ry * 2.2).toFixed(1)
        const shiftY = (-s.rx * 2.2).toFixed(1)
        sheenRef.current.style.opacity = String(sheenOpacity)
        sheenRef.current.style.transform = `translate3d(${shiftX}px, ${shiftY}px, 0)`
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      motionMq.removeEventListener('change', syncPrefs)
      coarseMq.removeEventListener('change', syncPrefs)
    }
  }, [])

  const handlePointerMove = useCallback((event) => {
    const s = stateRef.current
    if (s.dragging) {
      const dx = event.clientX - s.dragStartX
      const dy = event.clientY - s.dragStartY
      s.targetTx = Math.max(-72, Math.min(72, s.baseTx + dx))
      s.targetTy = Math.max(-36, Math.min(54, s.baseTy + dy))
      s.targetRy = Math.max(-18, Math.min(18, dx * 0.18))
      s.targetRx = Math.max(-14, Math.min(14, -dy * 0.16))
      return
    }

    if (event.pointerType !== 'mouse') return
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return
    const nx = (event.clientX - rect.left) / rect.width - 0.5
    const ny = (event.clientY - rect.top) / rect.height - 0.5
    s.hovering = true
    s.targetRy = nx * 20
    s.targetRx = -ny * 16
  }, [])

  const handlePointerLeave = useCallback(() => {
    const s = stateRef.current
    if (s.dragging) return
    s.hovering = false
    s.targetRx = 0
    s.targetRy = 0
  }, [])

  const handlePointerDown = useCallback((event) => {
    if (event.target.closest('button, a')) return
    const s = stateRef.current
    s.dragging = true
    s.hovering = true
    s.dragStartX = event.clientX
    s.dragStartY = event.clientY
    s.baseTx = s.tx
    s.baseTy = s.ty
    setIsDragging(true)
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }, [])

  const endDrag = useCallback((event) => {
    const s = stateRef.current
    if (!s.dragging) return
    s.dragging = false
    s.targetTx = 0
    s.targetTy = 0
    s.targetRx = 0
    s.targetRy = 0
    setIsDragging(false)
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }, [])

  const resetCard = useCallback(() => {
    const s = stateRef.current
    s.targetTx = 0
    s.targetTy = 0
    s.targetRx = 0
    s.targetRy = 0
    setFlipped(false)
  }, [])

  const handleKeyDown = useCallback(
    (event) => {
      const s = stateRef.current
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        setFlipped((prev) => !prev)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        s.targetRy = Math.max(-20, s.targetRy - 8)
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        s.targetRy = Math.min(20, s.targetRy + 8)
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        s.targetRx = Math.min(16, s.targetRx + 6)
      } else if (event.key === 'ArrowDown') {
        event.preventDefault()
        s.targetRx = Math.max(-16, s.targetRx - 6)
      } else if (event.key === 'Escape') {
        resetCard()
      }
    },
    [resetCard]
  )

  const { identity } = profile

  return (
    <div className={styles.lanyardCol}>
      <div
        ref={stageRef}
        className={`${styles.lanyardStage} ${isDragging ? styles.stageDragging : ''}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="group"
        aria-label="Interactive 3D developer ID card. Drag to swing, arrow keys to tilt, Enter or Space to flip."
      >
        <div className={styles.anchorPin} aria-hidden="true" />
        <div ref={strapRef} className={styles.lanyardStrap} aria-hidden="true">
          <span className={styles.strapStripe} />
          <span className={styles.clasp} />
        </div>

        <div ref={cardPivotRef} className={styles.cardPivot}>
          <div
            className={`${styles.cardFlipper} ${
              flipped ? styles.cardFlipped : ''
            }`}
          >
            {/* Front Face */}
            <div className={`${styles.cardFace} ${styles.cardFront}`}>
              <div className={styles.badgeSlot} aria-hidden="true" />
              <div ref={sheenRef} className={styles.cardSheen} aria-hidden="true" />

              <div className={styles.cardTopMeta}>
                <span className={styles.cardBadgeTag}>DEVELOPER PASS</span>
                <span className={styles.cardCode}>JAVA · AI/ML</span>
              </div>

              <div className={styles.photoFrame}>
                <Image
                  src={identity.photo}
                  alt={identity.photoAlt}
                  width={841}
                  height={926}
                  sizes="(max-width: 768px) 220px, 260px"
                  className={styles.cardPhoto}
                />
              </div>

              <div className={styles.cardIdentity}>
                <p className={styles.cardName}>{identity.name}</p>
                <p className={styles.cardRole}>{identity.role}</p>
                <p className={styles.cardSub}>
                  TAP EdTech Intern · B.E. AI &amp; Data Science
                </p>
              </div>
            </div>

            {/* Back Face */}
            <div
              className={`${styles.cardFace} ${styles.cardBack}`}
              aria-hidden={!flipped}
            >
              <div className={styles.badgeSlot} aria-hidden="true" />
              <div className={styles.cardTopMeta}>
                <span className={styles.cardBadgeTag}>VERIFIED STACK</span>
                <span className={styles.cardCode}>2022–2026</span>
              </div>

              <div className={styles.backBody}>
                <p className={styles.backHeading}>Core engineering stack</p>
                <ul className={styles.backStackList}>
                  <li>Java 21 · Spring Boot · Spring Security</li>
                  <li>Python · FastAPI · SQLAlchemy · Gemini API</li>
                  <li>React 19 · TypeScript · Vite · Next.js</li>
                  <li>MySQL · PostgreSQL · Docker · Vercel</li>
                </ul>

                <div className={styles.backContact}>
                  <span>{identity.email}</span>
                  <span>github.com/Chetan-Amaravati</span>
                  <span>linkedin.com/in/chetan-amaravati</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.cardControls}>
        <button
          type="button"
          className={styles.cardCtrlBtn}
          onClick={() => setFlipped((prev) => !prev)}
        >
          {flipped ? 'Show front' : 'Flip ID card'}
        </button>
        <button
          type="button"
          className={styles.cardCtrlBtn}
          onClick={resetCard}
        >
          Reset position
        </button>
        <span className={styles.cardHint}>
          {reducedMotion
            ? 'Tap Flip ID card to inspect stack details'
            : 'Drag or tilt card · Arrow keys & Enter supported'}
        </span>
      </div>
    </div>
  )
}
