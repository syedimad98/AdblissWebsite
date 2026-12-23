'use client'

import { useEffect } from 'react'

/**
 * Dynamically alternates between dark and light studio themes
 * based on scroll position across all pages.
 */
export default function ScrollThemeController() {
  useEffect(() => {
    const updateTheme = () => {
      const scrollTop = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? scrollTop / docHeight : 0

      // Alternate bands:
      // 0.00 - 0.22: dark (Hero)
      // 0.22 - 0.52: light (Editorial / Capabilities)
      // 0.52 - 0.78: dark (Showcase / Metrics)
      // 0.78 - 1.00: light (Trust / CTA)
      const isLight =
        (progress >= 0.22 && progress < 0.52) || progress >= 0.78

      document.documentElement.setAttribute(
        'data-scroll-theme',
        isLight ? 'light' : 'dark'
      )
    }

    updateTheme()
    window.addEventListener('scroll', updateTheme, { passive: true })
    window.addEventListener('resize', updateTheme, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateTheme)
      window.removeEventListener('resize', updateTheme)
    }
  }, [])

  return null
}
