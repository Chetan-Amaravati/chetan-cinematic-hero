'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

const ThemeContext = createContext({
  theme: 'night',
  toggleTheme: () => {},
  setTheme: () => {},
  paletteOpen: false,
  setPaletteOpen: () => {},
})

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState('night')
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme')
    if (current === 'day' || current === 'night') {
      setThemeState(current)
    }
  }, [])

  const applyTheme = useCallback((nextTheme) => {
    setThemeState(nextTheme)
    document.documentElement.setAttribute('data-theme', nextTheme)
    try {
      localStorage.setItem('portfolio-theme', nextTheme)
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }
  }, [])

  const toggleTheme = useCallback(
    (originEvent) => {
      const next = theme === 'night' ? 'day' : 'night'
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (
        typeof document === 'undefined' ||
        typeof document.startViewTransition !== 'function' ||
        prefersReducedMotion
      ) {
        applyTheme(next)
        return
      }

      let x = window.innerWidth - 48
      let y = 34

      if (originEvent?.currentTarget?.getBoundingClientRect) {
        const rect = originEvent.currentTarget.getBoundingClientRect()
        if (rect.width > 0 && rect.height > 0) {
          x = rect.left + rect.width / 2
          y = rect.top + rect.height / 2
        }
      } else if (
        typeof originEvent?.clientX === 'number' &&
        typeof originEvent?.clientY === 'number' &&
        (originEvent.clientX !== 0 || originEvent.clientY !== 0)
      ) {
        x = originEvent.clientX
        y = originEvent.clientY
      }

      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      )

      const transition = document.startViewTransition(() => {
        flushSync(() => {
          applyTheme(next)
        })
      })

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 460,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          )
        })
        .catch(() => {})
    },
    [theme, applyTheme]
  )

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme: applyTheme,
        paletteOpen,
        setPaletteOpen,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
