'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import styles from './VideoIntro.module.css'

/**
 * CinematicLayer
 * A transparent, GPU-light Three.js canvas that renders a slow field of
 * warm orange / white bokeh particles with additive blending and a soft
 * mouse-driven camera parallax. Purely decorative (aria-hidden) — sits
 * between the video and the text content.
 */

const PALETTE = ['#FF8A3D', '#FFC48A', '#F5F0E8']

function createBokehTexture() {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  const gradient = ctx.createRadialGradient(
    size / 2, size / 2, 0,
    size / 2, size / 2, size / 2
  )
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(0.35, 'rgba(255,255,255,0.55)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')

  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)

  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
}

export default function CinematicLayer() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    // --- Respect user + device constraints -------------------------------
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches
    const isSmallScreen = window.innerWidth < 768
    const PARTICLE_COUNT = isSmallScreen ? 60 : 150

    let width = mount.clientWidth
    let height = mount.clientHeight

    // --- Scene / camera / renderer ---------------------------------------
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100)
    camera.position.z = 10

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    mount.appendChild(renderer.domElement)

    const bokehTexture = createBokehTexture()

    // --- Particle field ----------------------------------------------------
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const basePositions = new Float32Array(PARTICLE_COUNT * 3)
    const colors = new Float32Array(PARTICLE_COUNT * 3)
    const sizes = new Float32Array(PARTICLE_COUNT)
    const phases = new Float32Array(PARTICLE_COUNT)
    const speeds = new Float32Array(PARTICLE_COUNT)
    const amplitudes = new Float32Array(PARTICLE_COUNT)

    const paletteColors = PALETTE.map((hex) => new THREE.Color(hex))

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const ix = i * 3
      const x = (Math.random() - 0.5) * 18
      const y = (Math.random() - 0.5) * 10
      const z = (Math.random() - 0.5) * 9 - 2

      positions[ix] = x
      positions[ix + 1] = y
      positions[ix + 2] = z
      basePositions[ix] = x
      basePositions[ix + 1] = y
      basePositions[ix + 2] = z

      phases[i] = Math.random() * Math.PI * 2
      speeds[i] = 0.12 + Math.random() * 0.22
      amplitudes[i] = 0.3 + Math.random() * 0.7

      const c = paletteColors[Math.floor(Math.random() * paletteColors.length)]
      colors[ix] = c.r
      colors[ix + 1] = c.g
      colors[ix + 2] = c.b

      sizes[i] = Math.random() * 2.4 + 0.6
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

    const material = new THREE.PointsMaterial({
      size: 0.55,
      map: bokehTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })

    const points = new THREE.Points(geometry, material)
    scene.add(points)

    // --- Mouse parallax ------------------------------------------------
    let mouseX = 0
    let mouseY = 0
    let camX = 0
    let camY = 0

    function handlePointerMove(e) {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1
      mouseY = (e.clientY / window.innerHeight) * 2 - 1
    }
    if (!isCoarsePointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
    }

    // --- Animation loop ------------------------------------------------
    const clock = new THREE.Clock()
    let rafId = null
    let isRunning = true
    const motionScale = prefersReducedMotion ? 0.15 : 1

    function tick() {
      if (!isRunning) return
      rafId = requestAnimationFrame(tick)

      const elapsed = clock.getElapsedTime()
      const posAttr = geometry.attributes.position

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const ix = i * 3
        posAttr.array[ix + 1] =
          basePositions[ix + 1] +
          Math.sin(elapsed * speeds[i] + phases[i]) * amplitudes[i] * motionScale
        posAttr.array[ix] =
          basePositions[ix] +
          Math.cos(elapsed * speeds[i] * 0.6 + phases[i]) * amplitudes[i] * 0.4 * motionScale
      }
      posAttr.needsUpdate = true

      camX += (mouseX * 0.6 - camX) * 0.04
      camY += (-mouseY * 0.35 - camY) * 0.04
      camera.position.x = camX
      camera.position.y = camY
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }
    tick()

    // --- Resize + visibility handling -----------------------------------
    function handleResize() {
      width = mount.clientWidth
      height = mount.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    window.addEventListener('resize', handleResize)

    function handleVisibility() {
      if (document.visibilityState === 'visible') {
        if (!isRunning) {
          isRunning = true
          tick()
        }
      } else {
        isRunning = false
        if (rafId) cancelAnimationFrame(rafId)
      }
    }
    document.addEventListener('visibilitychange', handleVisibility)

    // --- Cleanup ------------------------------------------------------
    return () => {
      isRunning = false
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibility)
      if (!isCoarsePointer) {
        window.removeEventListener('pointermove', handlePointerMove)
      }
      geometry.dispose()
      material.dispose()
      bokehTexture.dispose()
      renderer.dispose()
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={mountRef} className={styles.cinematicLayer} aria-hidden="true" />
}
