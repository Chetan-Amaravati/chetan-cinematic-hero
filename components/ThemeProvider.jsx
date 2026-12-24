'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'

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

  const toggleTheme = useCallback(() => {
    const next = theme === 'night' ? 'day' : 'night'
    applyTheme(next)
  }, [theme, applyTheme])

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
