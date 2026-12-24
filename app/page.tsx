'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import CountUp from 'react-countup'
import {
  ArrowForward,
  ArrowOutward,
  AutoAwesome,
  Bolt,
  Insights,
  Layers,
  Public,
  Tv,
  Videocam,
  SportsEsports,
  Campaign,
  GraphicEq,
  Hub,
} from '@mui/icons-material'
import Header from './components/Header'
import Hero from './components/Hero'
import Footer from './components/Footer'
import { MagneticButton, usePrefersReducedMotion } from './components/MotionPrimitives'
import {
  KineticHeading,
  KineticParagraph,
  KineticLink,
} from './components/KineticTypography'

gsap.registerPlugin(ScrollTrigger)

const CLIENT_LOGOS = [
  { name: 'Amazon', src: '/Amazon-brand.png' },
  { name: 'Intel', src: '/Intel-logo.svg.png' },
  { name: 'Cisco', src: '/Cisco_logo.svg' },
  { name: 'Lenovo', src: '/lenovo-brand.svg' },
  { name: 'TVS Motor', src: '/TVS_Motor_logo.svg.png' },
  { name: 'Bajaj', src: '/Bajaj-brand.svg' },
  { name: 'Taj', src: '/Taj-logo.svg' },
  { name: 'Zeiss', src: '/Zeiss_logo.svg.png' },
  { name: 'Toshiba', src: '/Toshiba_logo.svg.png' },
  { name: 'TVS Emerald', src: '/tvs_emerald_logo.webp' },
  { name: 'Shriram', src: '/shreeram-logo.webp' },
]

const SERVICES = [
  {
    title: 'Programmatic Display',
    tag: '01 / DISPLAY',
    desc: 'High-impact rich media & precision audience targeting across premium global publishers.',
    href: '/display',
    icon: Layers,
    accent: '#7c3aed',
  },
  {
    title: 'Connected TV (CTV)',
    tag: '02 / CTV',
    desc: 'Living-room storytelling on premium OTT & streaming screens with deterministic attribution.',
    href: '/ctv',
    icon: Tv,
    accent: '#22d3ee',
  },
  {
    title: 'Video & OLV',
    tag: '03 / VIDEO',
    desc: 'Cinema-grade interactive video campaigns engineered for viewability and brand lift.',
    href: '/video',
    icon: Videocam,
    accent: '#f59e0b',
  },
  {
    title: 'DOOH',
    tag: '04 / OUT-OF-HOME',
    desc: 'Dynamic digital billboards in airports, metro hubs, and urban landmarks.',
    href: '/dooh',
    icon: Public,
    accent: '#10b981',
  },
  {
    title: 'In-Game Advertising',
    tag: '05 / GAMING',
    desc: 'Non-intrusive, native 3D & rewarded placements inside top mobile and PC titles.',
    href: '/in-game',
    icon: SportsEsports,
    accent: '#ec4899',
  },
  {
    title: 'ABM & Intent Suite',
    tag: '06 / B2B ABM',
    desc: 'Account-based Display, CTV, Leads & Content Syndication for enterprise pipelines.',
    href: '/abm-display',
    icon: Hub,
    accent: '#6366f1',
  },
  {
    title: 'Native & Audio',
    tag: '07 / NATIVE & AUDIO',
    desc: 'Contextual editorial integration and programmatic podcast/streaming audio.',
    href: '/native-advertising',
    icon: GraphicEq,
    accent: '#14b8a6',
  },
]

const PROCESS_STEPS = [
  {
    step: '01',
    tag: 'AUDIENCE GRAPH',
    title: 'Deterministic Intelligence',
    desc: 'We map high-intent buyer cohorts using first-party signals, technographics, and AI-backed audience graphs.',
    metric: '94% Signal Precision',
    signals: ['First-Party Cohorts', 'Intent & Technographics', 'Cross-Device Identity'],
    bars: [62, 78, 91, 86, 96],
    icon: Insights,
  },
  {
    step: '02',
    tag: 'CREATIVE STUDIO',
    title: 'Creative Architecture',
    desc: 'Our studio crafts modular, motion-first ad experiences tailored for every screen—from 65" CTVs to mobile.',
    metric: '3.4x Engagement Lift',
    signals: ['Dynamic DCO Templates', 'Interactive Rich Media', 'CTV & DOOH Motion'],
    bars: [70, 84, 79, 93, 98],
    icon: AutoAwesome,
  },
  {
    step: '03',
    tag: 'MULTI-DSP SYNC',
    title: 'Omnichannel Activation',
    desc: 'Synchronized programmatic deployment across Display, Video, CTV, DOOH, Audio, and In-Game inventory.',
    metric: '120M+ Monthly Reach',
    signals: ['CTV & OTT Streams', 'Global DOOH Billboards', 'Programmatic Display & Audio'],
    bars: [74, 88, 95, 90, 99],
    icon: Bolt,
  },
  {
    step: '04',
    tag: 'AI BIDDING',
    title: 'Real-Time Optimization',
    desc: 'Continuous algorithmic bidding and creative rotation to maximize ROAS, pipeline velocity, and brand lift.',
    metric: '3.2x Average ROI Lift',
    signals: ['Algorithmic Pacing', 'Creative Split Testing', 'Deterministic Attribution'],
    bars: [68, 82, 90, 94, 100],
    icon: Campaign,
  },
]

const FEATURED_CAMPAIGNS = [
  {
    client: 'Enterprise Cloud & AI',
    title: 'Global ABM CTV + Display Surge',
    metric: '3.8x Pipeline Velocity',
    channel: 'ABM CTV • Programmatic Display',
    gradient: 'from-violet-600/30 via-indigo-900/40 to-slate-950',
  },
  {
    client: 'Automotive Flagship',
    title: '3D Launch Experience & DOOH',
    metric: '42M+ Verified Impressions',
    channel: 'DOOH • Video • Rich Media',
    gradient: 'from-cyan-500/25 via-slate-900/60 to-slate-950',
  },
  {
    client: 'Consumer Electronics',
    title: 'Omnichannel Festive Domination',
    metric: '2.9x Return on Ad Spend',
    channel: 'CTV • In-Game • Native',
    gradient: 'from-amber-500/25 via-rose-950/40 to-slate-950',
  },
  {
    client: 'Luxury Hospitality',
    title: 'High-Net-Worth Traveler Targeting',
    metric: '+64% Direct Bookings',
    channel: 'Programmatic Video • Audio',
    gradient: 'from-emerald-500/25 via-teal-950/40 to-slate-950',
  },
]

const INDUSTRIES = [
  'Enterprise SaaS & Cloud',
  'Automotive & Mobility',
  'Consumer Electronics',
  'BFSI & FinTech',
  'Luxury & Hospitality',
  'Real Estate & Infrastructure',
]

const TESTIMONIALS = [
  {
    quote:
      'AdBliss transformed our enterprise ABM strategy. Their combination of deterministic data and CTV creative lifted our qualified pipeline by over 3x.',
    author: 'VP of Global Demand',
    company: 'Fortune 500 Tech Partner',
  },
  {
    quote:
      'From DOOH to programmatic video, AdBliss executes with the precision of a trading desk and the craft of a boutique creative studio.',
    author: 'Head of Brand Marketing',
    company: 'Leading Automotive OEM',
  },
]

export default function Home() {
  const router = useRouter()
  const mainRef = useRef<HTMLDivElement>(null)
  const horizontalRef = useRef<HTMLDivElement>(null)
  const [activeStep, setActiveStep] = useState(0)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced || !mainRef.current) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.from(section, {
          y: 40,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
        })
      })

      if (horizontalRef.current) {
        const track = horizontalRef.current.querySelector('.horizontal-track') as HTMLElement | null
        if (track && window.innerWidth >= 1024) {
          gsap.to(track, {
            x: () => -(track.scrollWidth - window.innerWidth + 160),
            ease: 'none',
            scrollTrigger: {
              trigger: horizontalRef.current,
              pin: true,
              scrub: 1,
              end: () => `+=${track.scrollWidth - window.innerWidth + 240}`,
            },
          })
        }
      }
    }, mainRef)

    return () => ctx.revert()
  }, [reduced])

  return (
    <div ref={mainRef} className="text-slate-100 min-h-screen">
      <Header />

      {/* 1. Cinematic Hero */}
      <Hero />

      {/* 2. Agency Introduction & Client Trust Marquee */}
      <section className="reveal-section py-20 border-y border-white/10 bg-[#070811]/55">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-5">
              <div className="font-mono-tech text-xs uppercase tracking-widest text-violet-300 mb-3">
                01 / THE STUDIO
              </div>
              <KineticHeading
                as="h2"
                mode="words"
                className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight"
              >
                Where Creative Craft Meets Programmatic Intelligence.
              </KineticHeading>
            </div>
            <div className="lg:col-span-7 text-slate-300 text-lg leading-relaxed">
              <KineticParagraph>
                AdBliss Digital Media LLP is a next-generation digital marketing and creative technology studio. We unite deterministic audience data, AI-powered optimization, and high-impact storytelling to help ambitious brands dominate every screen.
              </KineticParagraph>
            </div>
          </div>

          <div className="adbliss-marquee-wrap relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="adbliss-marquee-track gap-6">
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
                <div
                  key={`${logo.name}-${idx}`}
                  className="client-logo-card h-16 w-40 shrink-0 rounded-xl flex items-center justify-center px-4 py-3"
                >
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    width={100}
                    height={36}
                    unoptimized
                    className="max-h-8 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services & Capabilities */}
      <section className="reveal-section py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-widest text-cyan-300 mb-3">
                02 / CAPABILITIES
              </div>
              <KineticHeading
                as="h2"
                mode="chars"
                className="font-display text-4xl sm:text-5xl font-bold text-white"
              >
                Omnichannel Media Architecture
              </KineticHeading>
            </div>
            <p className="text-slate-400 max-w-md">
              Full-funnel digital marketing solutions engineered for reach,
              precision, and measurable revenue impact.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.title}
                  initial={reduced ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.38, delay: idx * 0.05, ease: 'easeOut' }}
                  className="h-full"
                >
                  <Link
                    href={service.href}
                    prefetch
                    onMouseEnter={() => router.prefetch(service.href)}
                    className="group h-full rounded-2xl studio-glass studio-glass-hover p-7 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span className="font-mono-tech text-xs text-slate-400">
                          {service.tag}
                        </span>
                        <div
                          className="w-11 h-11 rounded-xl flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform duration-300"
                          style={{ backgroundColor: `${service.accent}22` }}
                        >
                          <Icon sx={{ color: service.accent, fontSize: 22 }} />
                        </div>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white mb-3 group-hover:text-violet-300 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-6">
                        {service.desc}
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 group-hover:gap-3 transition-all">
                      Explore Solution
                      <ArrowOutward sx={{ fontSize: 16 }} />
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Interactive Intelligence & Creative Platform */}
      <section className="reveal-section py-24 bg-[#070811]/55 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="font-mono-tech text-xs uppercase tracking-widest text-violet-300 mb-3">
              03 / INTELLIGENCE PLATFORM
            </div>
            <KineticHeading
              as="h2"
              mode="words"
              className="font-display text-4xl sm:text-5xl font-bold text-white mb-4"
            >
              How We Engineer Growth
            </KineticHeading>
            <p className="text-slate-400">
              An interactive four-stage creative and programmatic operating system.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-3">
              {PROCESS_STEPS.map((item, idx) => {
                const Icon = item.icon
                const isActive = activeStep === idx
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    className={`relative text-left rounded-2xl p-5 transition-all border cursor-pointer ${
                      isActive
                        ? 'studio-glass border-violet-400/50 shadow-lg'
                        : 'border-white/10 hover:border-violet-400/30 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? 'bg-violet-500/25 border border-violet-400/50'
                            : 'bg-white/5 border border-white/10'
                        }`}
                      >
                        <Icon sx={{ color: '#a78bfa', fontSize: 20 }} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-mono-tech text-[11px] uppercase tracking-widest text-violet-300">
                          {item.step} / {item.tag}
                        </div>
                        <div className="font-display text-lg font-bold text-white truncate">
                          {item.title}
                        </div>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {(() => {
                  const current = PROCESS_STEPS[activeStep]
                  const ActiveIcon = current.icon
                  return (
                    <motion.div
                      key={current.step}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="h-full rounded-3xl studio-glass p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4 mb-6">
                          <span className="font-mono-tech text-xs uppercase tracking-widest text-cyan-300 px-3 py-1 rounded-full border border-white/10">
                            STAGE {current.step} • {current.tag}
                          </span>
                          <div className="w-12 h-12 rounded-2xl bg-violet-500/20 border border-violet-400/40 flex items-center justify-center">
                            <ActiveIcon sx={{ color: '#a78bfa', fontSize: 24 }} />
                          </div>
                        </div>

                        <h3 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
                          {current.title}
                        </h3>
                        <p className="text-slate-300 text-lg leading-relaxed mb-8">
                          {current.desc}
                        </p>

                        <div className="flex flex-wrap gap-2.5 mb-8">
                          {current.signals.map((sig) => (
                            <span
                              key={sig}
                              className="font-mono-tech text-xs px-3.5 py-1.5 rounded-full studio-glass text-slate-200"
                            >
                              {sig}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                        <div>
                          <div className="font-mono-tech text-xs uppercase tracking-widest text-slate-400 mb-1">
                            BENCHMARK OUTCOME
                          </div>
                          <div className="font-display text-2xl sm:text-3xl font-bold chrome-text">
                            {current.metric}
                          </div>
                        </div>

                        <div className="flex items-end gap-2 h-14">
                          {current.bars.map((val, i) => (
                            <motion.div
                              key={`${current.step}-${i}`}
                              initial={{ height: 6 }}
                              animate={{ height: `${Math.round(val * 0.52)}px` }}
                              transition={{
                                duration: 0.35,
                                delay: i * 0.05,
                                ease: 'easeOut',
                              }}
                              className="w-3 rounded-t-md"
                              style={{
                                background:
                                  i === current.bars.length - 1
                                    ? 'linear-gradient(180deg, #22d3ee 0%, #7c3aed 100%)'
                                    : 'rgba(139, 92, 246, 0.45)',
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )
                })()}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Campaigns & Portfolio (Horizontal Scroll on Desktop) */}
      <section ref={horizontalRef} className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-widest text-amber-300 mb-3">
              04 / FEATURED WORK
            </div>
            <KineticHeading
              as="h2"
              mode="words"
              className="font-display text-4xl sm:text-5xl font-bold text-white"
            >
              Campaigns That Move Markets
            </KineticHeading>
          </div>
          <KineticLink
            href="/cases"
            className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 hover:text-white transition-colors"
          >
            View All Case Studies
            <ArrowForward sx={{ fontSize: 16 }} />
          </KineticLink>
        </div>

        <div className="horizontal-track flex flex-col lg:flex-row gap-6 px-6 lg:px-16">
          {FEATURED_CAMPAIGNS.map((camp) => (
            <Link
              key={camp.title}
              href="/cases"
              className={`lg:min-w-[440px] rounded-3xl studio-glass studio-glass-hover p-8 bg-gradient-to-br ${camp.gradient} flex flex-col justify-between min-h-[300px]`}
            >
              <div>
                <div className="font-mono-tech text-xs uppercase tracking-widest text-slate-300 mb-4">
                  {camp.client}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
                  {camp.title}
                </h3>
                <p className="font-mono-tech text-xs text-cyan-300">
                  {camp.channel}
                </p>
              </div>
              <div className="pt-8 border-t border-white/10 flex items-center justify-between">
                <span className="font-display text-xl font-bold text-white">
                  {camp.metric}
                </span>
                <ArrowOutward sx={{ color: '#a78bfa' }} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Client Results & Performance Metrics */}
      <section className="reveal-section py-24 bg-[#070811]/55 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { end: 500, suffix: '+', label: 'Enterprise Clients' },
              { end: 95, suffix: '%', label: 'Client Satisfaction' },
              { end: 3.2, decimals: 1, suffix: 'x', label: 'Average ROI Lift' },
              { end: 120, suffix: 'M+', label: 'Monthly Reach' },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={reduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.07, ease: 'easeOut' }}
                className="rounded-2xl studio-glass studio-glass-hover p-8"
              >
                <div className="font-display text-4xl sm:text-5xl font-bold chrome-text mb-2">
                  <CountUp
                    end={stat.end}
                    decimals={stat.decimals || 0}
                    duration={2.2}
                    enableScrollSpy
                    scrollSpyOnce
                  />
                  {stat.suffix}
                </div>
                <div className="font-mono-tech text-xs uppercase tracking-widest text-slate-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Industries Served */}
      <section className="reveal-section py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="font-mono-tech text-xs uppercase tracking-widest text-emerald-300 mb-3">
              05 / VERTICALS
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Industries We Accelerate
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {INDUSTRIES.map((industry, idx) => (
              <motion.div
                key={industry}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.05, ease: 'easeOut' }}
                whileHover={reduced ? undefined : { y: -3, scale: 1.01 }}
                className="rounded-2xl studio-glass studio-glass-hover px-6 py-5 flex items-center justify-between"
              >
                <span className="font-display font-semibold text-white">
                  {industry}
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-violet-400 animate-pulse" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Testimonials & Client Trust */}
      <section className="reveal-section py-24 bg-[#070811]/55 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="font-mono-tech text-xs uppercase tracking-widest text-violet-300 mb-3 text-center">
            06 / CLIENT TRUST
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white text-center mb-12">
            Trusted by Category Leaders
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={t.author}
                initial={reduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: idx * 0.1, ease: 'easeOut' }}
                className="rounded-2xl studio-glass studio-glass-hover p-8"
              >
                <p className="text-lg text-slate-200 leading-relaxed mb-6">
                  “{t.quote}”
                </p>
                <div className="font-display font-semibold text-white">
                  {t.author}
                </div>
                <div className="font-mono-tech text-xs text-slate-400">
                  {t.company}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Contact & Project Inquiry CTA */}
      <section className="reveal-section py-28 relative overflow-hidden">
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(124, 58, 237, 0.24), transparent 60%)',
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="font-mono-tech text-xs uppercase tracking-widest text-cyan-300 mb-4">
            07 / START A PROJECT
          </div>
          <KineticHeading
            as="h2"
            mode="words"
            className="font-display text-4xl sm:text-6xl font-bold text-white mb-6"
          >
            Ready to Scale Your Next Campaign?
          </KineticHeading>
          <p className="text-lg text-slate-300 mb-10 max-w-2xl mx-auto">
            Partner with AdBliss Digital Media LLP for deterministic targeting,
            creative strategy, and measurable performance.
          </p>
          <MagneticButton>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-9 py-4 rounded-full font-semibold text-white text-lg"
              style={{
                background:
                  'linear-gradient(135deg, #7c3aed 0%, #4f46e5 55%, #06b6d4 100%)',
                boxShadow: '0 16px 40px -10px rgba(124, 58, 237, 0.7)',
              }}
            >
              Book a Strategy Call
              <ArrowForward />
            </Link>
          </MagneticButton>
        </div>
      </section>

      {/* 10. Premium Footer */}
      <Footer />
    </div>
  )
}
