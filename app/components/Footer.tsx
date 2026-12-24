'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ArrowOutward } from '@mui/icons-material'

export default function Footer() {
  const router = useRouter()
  return (
    <footer className="relative border-t border-white/10 bg-[#040409]/75 backdrop-blur-md text-slate-300 pt-16 pb-10 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[220px] rounded-full blur-[130px] pointer-events-none"
        style={{ background: 'rgba(124, 58, 237, 0.14)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.svg"
                alt="AdBliss Digital Media"
                width={32}
                height={32}
                unoptimized
              />
              <span className="font-display font-bold text-xl text-white">
                AdBliss Digital Media
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              AdBliss Digital Media LLP — AI-backed data, programmatic media,
              and creative strategy engineered for measurable brand growth.
            </p>
            <a
              href="https://adblissdigital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech text-xs text-violet-300 hover:underline inline-block"
            >
              https://adblissdigital.com
            </a>
          </div>

          <div>
            <h3 className="font-display font-semibold text-white mb-4">
              Media Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Programmatic Display', href: '/display' },
                { label: 'Video & OLV', href: '/video' },
                { label: 'Connected TV (CTV)', href: '/ctv' },
                { label: 'DOOH', href: '/dooh' },
                { label: 'In-Game Advertising', href: '/in-game' },
                { label: 'Native Advertising', href: '/native-advertising' },
                { label: 'Audio Advertising', href: '/audio-advertising' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch
                    onMouseEnter={() => router.prefetch(item.href)}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-white mb-4">
              ABM & Resources
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'ABM Display', href: '/abm-display' },
                { label: 'ABM CTV', href: '/abm-ctv' },
                { label: 'ABM Leads', href: '/abm-leads' },
                { label: 'ABM Syndication', href: '/abm-syndication' },
                { label: 'Ad Specs', href: '/Adspecs' },
                { label: 'Documentation', href: '/Documentation' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch
                    onMouseEnter={() => router.prefetch(item.href)}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-white mb-4">
              Studio & Contact
            </h3>
            <ul className="space-y-2.5 text-sm mb-6">
              <li>
                <Link
                  href="/cases"
                  prefetch
                  onMouseEnter={() => router.prefetch('/cases')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Featured Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  prefetch
                  onMouseEnter={() => router.prefetch('/about')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  About AdBliss
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  prefetch
                  onMouseEnter={() => router.prefetch('/blog')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Blog & Insights
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  prefetch
                  onMouseEnter={() => router.prefetch('/careers')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Careers
                </Link>
              </li>
            </ul>
            <Link
              href="/contact"
              prefetch
              onMouseEnter={() => router.prefetch('/contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white studio-glass hover:border-violet-400/60 transition-colors"
            >
              Start a Project
              <ArrowOutward sx={{ fontSize: 16 }} />
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} AdBliss Digital Media LLP. All rights
            reserved.
          </div>
          <div className="font-mono-tech uppercase tracking-wider">
            Precision • Creativity • Performance
          </div>
        </div>
      </div>
    </footer>
  )
}
