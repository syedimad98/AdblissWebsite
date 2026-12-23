'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  KeyboardArrowDown,
  ArrowForward,
  LightMode,
  DarkMode,
} from '@mui/icons-material'
import { MagneticButton } from './MotionPrimitives'
import { KineticLink } from './KineticTypography'

interface HeaderProps {
  minimal?: boolean
}

const SOLUTIONS_LINKS = [
  { label: 'Programmatic Display', href: '/display' },
  { label: 'Video & OLV', href: '/video' },
  { label: 'Connected TV (CTV)', href: '/ctv' },
  { label: 'In-Game Advertising', href: '/in-game' },
  { label: 'DOOH', href: '/dooh' },
  { label: 'Native Advertising', href: '/native-advertising' },
  { label: 'Audio Advertising', href: '/audio-advertising' },
]

const ABM_LINKS = [
  { label: 'ABM Display', href: '/abm-display' },
  { label: 'ABM CTV', href: '/abm-ctv' },
  { label: 'ABM Leads', href: '/abm-leads' },
  { label: 'ABM Content Syndication', href: '/abm-syndication' },
]

const COMPANY_LINKS = [
  { label: 'Case Studies', href: '/cases' },
  { label: 'About Us', href: '/about' },
  { label: 'Blog & Insights', href: '/blog' },
  { label: 'Ad Specs', href: '/Adspecs' },
  { label: 'Documentation', href: '/Documentation' },
]

export default function Header({ minimal = false }: HeaderProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    const saved = localStorage.getItem('adbliss-theme') as 'dark' | 'light' | null
    const initial = saved === 'light' ? 'light' : 'dark'
    setThemeMode(initial)
    document.documentElement.setAttribute('data-scroll-theme', initial)
  }, [])

  const toggleTheme = () => {
    const next = themeMode === 'dark' ? 'light' : 'dark'
    setThemeMode(next)
    localStorage.setItem('adbliss-theme', next)
    document.documentElement.setAttribute('data-scroll-theme', next)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4">
      <div className="max-w-7xl mx-auto rounded-2xl studio-glass px-5 py-2 flex items-center justify-between">
       
<Link href="/" className="flex items-center gap-3 group">
  <Image
    src="/logo.svg"
    alt="AdBliss Digital Media"
    width={64}
    height={64}
    className="w-16 h-16 object-contain"
  />

  <div>
    <span className="font-display font-bold text-lg tracking-tight text-white block leading-none">
      AdBliss
    </span>
    <span className="font-mono-tech text-[10px] uppercase tracking-widest text-violet-300">
      Digital Media
    </span>
  </div>
</Link>


        {!minimal && (
          <nav className="hidden lg:flex items-center gap-1">
            {[
              { id: 'solutions', label: 'Solutions', items: SOLUTIONS_LINKS },
              { id: 'abm', label: 'ABM Suite', items: ABM_LINKS },
              { id: 'company', label: 'Studio', items: COMPANY_LINKS },
            ].map((group) => (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-medium text-slate-200 hover:text-white hover:bg-white/5 transition-colors"
                >
                  {group.label}
                  <KeyboardArrowDown sx={{ fontSize: 16 }} />
                </button>

                {openDropdown === group.id && (
                  <div className="absolute left-0 top-full pt-2 w-60">
                    <div className="rounded-2xl studio-glass p-2 shadow-2xl border border-white/10">
                      {group.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block px-3.5 py-2.5 rounded-xl text-sm text-slate-300 hover:text-white hover:bg-violet-500/20 transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            <KineticLink
              href="/cases"
              className="px-4 py-2 rounded-xl text-sm font-medium text-slate-200 hover:text-white hover:bg-white/5 transition-colors"
            >
              Work
            </KineticLink>
            <KineticLink
              href="/contact"
              className="px-4 py-2 rounded-xl text-sm font-medium text-slate-200 hover:text-white hover:bg-white/5 transition-colors"
            >
              Contact
            </KineticLink>
          </nav>
        )}

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${themeMode === 'dark' ? 'light' : 'dark'} mode`}
            className="relative inline-flex items-center w-14 h-7 rounded-full p-1 transition-colors border border-white/15 bg-white/10 hover:border-violet-400/60"
          >
            <span
              className={`inline-flex items-center justify-center w-5 h-5 rounded-full transition-transform duration-300 ${
                themeMode === 'light'
                  ? 'translate-x-7 bg-amber-400 text-slate-900'
                  : 'translate-x-0 bg-violet-600 text-white'
              }`}
            >
              {themeMode === 'light' ? (
                <LightMode sx={{ fontSize: 13 }} />
              ) : (
                <DarkMode sx={{ fontSize: 13 }} />
              )}
            </span>
          </button>

          {!minimal && (
            <div className="hidden sm:block">
              <MagneticButton>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all"
                  style={{
                    background:
                      'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)',
                    boxShadow: '0 8px 24px -6px rgba(124, 58, 237, 0.6)',
                  }}
                >
                  Start Project
                  <ArrowForward sx={{ fontSize: 16 }} />
                </Link>
              </MagneticButton>
            </div>
          )}

          {!minimal && (
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-xl text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && !minimal && (
        <div className="lg:hidden mt-2 max-w-7xl mx-auto rounded-2xl studio-glass p-5 border border-white/10 max-h-[80vh] overflow-y-auto">
          <div className="space-y-5">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-widest text-violet-300 mb-2">
                Solutions
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                {SOLUTIONS_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-white/10"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="font-mono-tech text-xs uppercase tracking-widest text-cyan-300 mb-2">
                ABM Suite
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                {ABM_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-white/10"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="font-mono-tech text-xs uppercase tracking-widest text-slate-400 mb-2">
                Studio
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                {COMPANY_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-white/10"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center py-3 rounded-full font-semibold text-white"
              style={{
                background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)',
              }}
            >
              Start Project
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
