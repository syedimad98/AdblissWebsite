'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { getTheme } from '../theme'

export type ThemeMode = 'dark' | 'light'

interface ThemeModeContextValue {
  themeMode: ThemeMode
  setThemeMode: (mode: ThemeMode) => void
  toggleTheme: () => void
}

const ThemeModeContext = createContext<ThemeModeContextValue>({
  themeMode: 'dark',
  setThemeMode: () => {},
  toggleTheme: () => {},
})

export function useThemeMode() {
  return useContext(ThemeModeContext)
}

function applyThemeToDocument(mode: ThemeMode) {
  document.documentElement.setAttribute('data-scroll-theme', mode)
  document.documentElement.style.colorScheme = mode
}

export default function ClientThemeProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [themeMode, setThemeModeState] = useState<ThemeMode>('dark')

  useEffect(() => {
    const saved = localStorage.getItem('adbliss-theme')
    const initial: ThemeMode = saved === 'light' ? 'light' : 'dark'
    setThemeModeState(initial)
    applyThemeToDocument(initial)
  }, [])

  const setThemeMode = useCallback((mode: ThemeMode) => {
    setThemeModeState(mode)
    localStorage.setItem('adbliss-theme', mode)
    applyThemeToDocument(mode)
  }, [])

  const toggleTheme = useCallback(() => {
    setThemeModeState((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark'
      localStorage.setItem('adbliss-theme', next)
      applyThemeToDocument(next)
      return next
    })
  }, [])

  const muiTheme = useMemo(() => getTheme(themeMode), [themeMode])

  const contextValue = useMemo(
    () => ({ themeMode, setThemeMode, toggleTheme }),
    [themeMode, setThemeMode, toggleTheme]
  )

  return (
    <ThemeModeContext.Provider value={contextValue}>
      <ThemeProvider theme={muiTheme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  )
}
