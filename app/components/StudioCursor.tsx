'use client'

import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from './MotionPrimitives'

export default function StudioCursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (isTouch) return

    let mouseX = 0
    let mouseY = 0
    let ringX = 0
    let ringY = 0
    let rafId = 0

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (!visible) setVisible(true)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`
      }
      const target = e.target as HTMLElement | null
      const isInteractive = Boolean(
        target?.closest('a, button, [role="button"], input, textarea, select')
      )
      setHovered(isInteractive)
    }

    const onMouseLeave = () => setVisible(false)

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(${hovered ? 1.55 : 1})`
      }
      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)
    rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      cancelAnimationFrame(rafId)
    }
  }, [reduced, visible, hovered])

  if (reduced || !visible) return null

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 36,
          height: 36,
          borderRadius: '9999px',
          border: hovered
            ? '1.5px solid rgba(167, 139, 250, 0.9)'
            : '1px solid rgba(255, 255, 255, 0.35)',
          background: hovered ? 'rgba(124, 58, 237, 0.12)' : 'transparent',
          pointerEvents: 'none',
          zIndex: 9999,
          transition: 'border-color 0.2s ease, background 0.2s ease',
          mixBlendMode: 'screen',
        }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 6,
          height: 6,
          borderRadius: '9999px',
          background: '#a78bfa',
          pointerEvents: 'none',
          zIndex: 9999,
          boxShadow: '0 0 12px rgba(167, 139, 250, 0.85)',
        }}
      />
    </>
  )
}
