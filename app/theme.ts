import { createTheme } from '@mui/material/styles'
import { siteConfig } from '../config'

export function getTheme(mode: 'dark' | 'light' = 'dark') {
  const isLight = mode === 'light'

  return createTheme({
    palette: {
      mode,
      primary: {
        main: siteConfig.colors.primary,
        light: '#a78bfa',
        dark: '#6d28d9',
      },
      secondary: {
        main: isLight ? '#0891b2' : '#22d3ee',
        light: '#67e8f9',
        dark: '#0891b2',
      },
      background: {
        default: isLight ? '#f4f5fb' : '#05050a',
        paper: isLight ? '#ffffff' : '#0d0f1a',
      },
      text: {
        primary: isLight ? '#0f172a' : '#f8fafc',
        secondary: isLight ? '#475569' : '#94a3b8',
      },
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h1: {
        fontFamily: '"Space Grotesk", "Inter", sans-serif',
        fontWeight: 800,
        fontSize: '3.5rem',
        lineHeight: 1.08,
        letterSpacing: '-0.02em',
      },
      h2: {
        fontFamily: '"Space Grotesk", "Inter", sans-serif',
        fontWeight: 700,
        fontSize: '2.5rem',
        lineHeight: 1.18,
        letterSpacing: '-0.01em',
      },
      h4: {
        fontFamily: '"Space Grotesk", "Inter", sans-serif',
        fontWeight: 600,
        fontSize: '1.5rem',
        lineHeight: 1.3,
      },
      body1: {
        fontSize: '1.05rem',
        lineHeight: 1.6,
      },
    },
    shape: {
      borderRadius: 16,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: 9999,
            padding: '12px 26px',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: isLight
              ? 'rgba(255, 255, 255, 0.85)'
              : 'rgba(13, 15, 26, 0.72)',
            backdropFilter: 'blur(16px)',
            border: isLight
              ? '1px solid rgba(15, 23, 42, 0.1)'
              : '1px solid rgba(255, 255, 255, 0.09)',
          },
        },
      },
    },
  })
}

export const theme = getTheme('dark')
