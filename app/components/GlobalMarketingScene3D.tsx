'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from './MotionPrimitives'
import { useThemeMode } from './ThemeProvider'

const FLOATING_ORBS = [
  { top: '16%', right: '14%', size: 12, color: '#a78bfa', duration: 4.5, dx: 22, dy: -28 },
  { top: '28%', right: '34%', size: 9, color: '#22d3ee', duration: 5.2, dx: -20, dy: 24 },
  { top: '48%', right: '10%', size: 14, color: '#f472b6', duration: 5.8, dx: 18, dy: -32 },
  { top: '64%', right: '26%', size: 10, color: '#818cf8', duration: 4.8, dx: -24, dy: -22 },
  { top: '78%', right: '16%', size: 8, color: '#38bdf8', duration: 6.0, dx: 16, dy: 20 },
  { top: '40%', right: '46%', size: 7, color: '#c084fc', duration: 5.0, dx: -14, dy: -18 },
]

export default function GlobalMarketingScene3D() {
  const reduced = usePrefersReducedMotion()
  const { themeMode } = useThemeMode()
  const isLight = themeMode === 'light'

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: isLight ? '#f4f5fb' : '#070510' }}
    >
      {/* Animated ambient studio glow */}
      <motion.div
        animate={
          reduced
            ? undefined
            : {
                scale: [1, 1.12, 0.96, 1],
                opacity: [0.8, 1, 0.85, 0.8],
              }
        }
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0"
        style={{
          background: isLight
            ? 'radial-gradient(circle at 76% 44%, rgba(124, 58, 237, 0.16), transparent 55%), radial-gradient(circle at 22% 78%, rgba(6, 182, 212, 0.1), transparent 50%)'
            : 'radial-gradient(circle at 76% 44%, rgba(124, 58, 237, 0.34), transparent 56%), radial-gradient(circle at 60% 72%, rgba(236, 72, 153, 0.2), transparent 50%)',
        }}
      />

      {/* Right-aligned animated 3D marketing scene across the whole site */}
      <motion.div
        animate={
          reduced
            ? undefined
            : {
                scale: [1.03, 1.1, 1.05, 1.03],
                x: [0, -24, 12, 0],
                y: [0, -20, 12, 0],
                rotate: [0, -1.2, 1, 0],
              }
        }
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-0 right-0 bottom-0 w-full lg:w-[66%] [mask-image:linear-gradient(to_right,transparent_0%,black_25%,black_100%)]"
      >
        <Image
          src="/images/studio-bg-3d.jpg"
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover object-center transition-all duration-500"
          style={
            isLight
              ? {
                  opacity: 0.65,
                  mixBlendMode: 'multiply',
                  filter: 'contrast(1.06) saturate(1.14)',
                }
              : {
                  opacity: 0.72,
                  mixBlendMode: 'screen',
                  filter: 'invert(0.93) hue-rotate(180deg) saturate(1.45) contrast(1.15)',
                }
          }
        />

        {/* Sweeping holographic light sheen for video-like motion */}
        {!reduced && (
          <motion.div
            animate={{ x: ['-120%', '160%'] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.5 }}
            className="absolute inset-y-0 w-1/2 pointer-events-none"
            style={{
              background: isLight
                ? 'linear-gradient(105deg, transparent 0%, rgba(255, 255, 255, 0.35) 50%, transparent 100%)'
                : 'linear-gradient(105deg, transparent 0%, rgba(167, 139, 250, 0.16) 50%, transparent 100%)',
            }}
          />
        )}
      </motion.div>

      {/* Pulsing orbital halo behind the right-side 3D centerpiece */}
      {!reduced && (
        <motion.div
          animate={{ scale: [0.92, 1.15, 0.92], opacity: isLight ? [0.18, 0.35, 0.18] : [0.25, 0.55, 0.25] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:block absolute top-1/2 right-[18%] -translate-y-1/2 w-[360px] h-[360px] rounded-full pointer-events-none"
          style={{
            border: isLight
              ? '1.5px solid rgba(124, 58, 237, 0.25)'
              : '1.5px solid rgba(167, 139, 250, 0.35)',
            boxShadow: isLight
              ? '0 0 60px rgba(124, 58, 237, 0.12)'
              : '0 0 80px rgba(124, 58, 237, 0.28)',
          }}
        />
      )}

      {/* Floating animated light orbs */}
      {!reduced &&
        FLOATING_ORBS.map((orb, idx) => (
          <motion.span
            key={idx}
            animate={{
              y: [0, orb.dy, -orb.dy * 0.4, 0],
              x: [0, orb.dx, -orb.dx * 0.5, 0],
              opacity: isLight ? [0.3, 0.65, 0.3] : [0.45, 0.95, 0.45],
              scale: [1, 1.5, 0.9, 1],
            }}
            transition={{
              duration: orb.duration,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              position: 'absolute',
              top: orb.top,
              right: orb.right,
              width: orb.size,
              height: orb.size,
              borderRadius: '9999px',
              backgroundColor: orb.color,
              boxShadow: `0 0 22px ${orb.color}`,
            }}
          />
        ))}

      {/* Left-to-right readability gradient */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-500"
        style={{
          background: isLight
            ? 'linear-gradient(95deg, rgba(244, 245, 251, 0.96) 0%, rgba(244, 245, 251, 0.82) 38%, rgba(244, 245, 251, 0.15) 100%)'
            : 'linear-gradient(95deg, rgba(7, 5, 16, 0.96) 0%, rgba(7, 5, 16, 0.8) 38%, rgba(7, 5, 16, 0.22) 100%)',
        }}
      />
    </div>
  )
}
