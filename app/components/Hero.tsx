'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ArrowForward, PlayArrow } from '@mui/icons-material'
import { MagneticButton, usePrefersReducedMotion } from './MotionPrimitives'
import { KineticParagraph, KineticSentence } from './KineticTypography'

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced || !containerRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      })
    }, containerRef)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden studio-grid-bg"
    >
      {/* Volumetric background glows */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full blur-[130px] pointer-events-none"
        style={{ background: 'rgba(124, 58, 237, 0.22)' }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-[480px] h-[480px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: 'rgba(34, 211, 238, 0.14)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-3xl">
          <div className="hero-stagger inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full studio-glass mb-7">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono-tech text-xs uppercase tracking-widest text-slate-300">
              AdBliss Digital Media LLP • Creative Tech Studio
            </span>
          </div>

          <h1 className="hero-stagger font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.04] text-white mb-6">
            We Engineer{' '}
            <KineticSentence className="chrome-text">High-Velocity</KineticSentence>{' '}
            Brand Growth.
          </h1>

          <KineticParagraph className="hero-stagger text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl mb-10">
            Fusing deterministic AI data, programmatic precision, and cinema-grade creative strategy across CTV, Display, DOOH, Video, Audio, and In-Game ecosystems.
          </KineticParagraph>

          <div className="hero-stagger flex flex-wrap items-center gap-4 mb-14">
            <MagneticButton>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full font-semibold text-white transition-all shadow-lg"
                style={{
                  background:
                    'linear-gradient(135deg, #7c3aed 0%, #4f46e5 55%, #06b6d4 100%)',
                  boxShadow: '0 12px 35px -8px rgba(124, 58, 237, 0.65)',
                }}
              >
                Launch a Campaign
                <ArrowForward sx={{ fontSize: 18 }} />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <Link
                href="/cases"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full font-semibold text-slate-100 studio-glass hover:border-violet-400/50 transition-all"
              >
                <PlayArrow sx={{ fontSize: 18, color: '#a78bfa' }} />
                View Case Studies
              </Link>
            </MagneticButton>
          </div>

          {/* Telemetry / Proof strip */}
          <div className="hero-stagger grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-white/10">
            {[
              { value: '500+', label: 'Enterprise Clients' },
              { value: '3.2x', label: 'Average ROI Lift' },
              { value: '95%', label: 'Client Retention' },
              { value: '24/7', label: 'Programmatic Ops' },
            ].map((item) => (
              <div key={item.label}>
                <div className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {item.value}
                </div>
                <div className="font-mono-tech text-xs text-slate-400 uppercase tracking-wider mt-1">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
