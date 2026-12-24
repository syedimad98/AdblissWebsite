'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowForward,
  AutoAwesome,
  Bolt,
  Groups,
  LocationOn,
  Public,
  RocketLaunch,
  Schedule,
  WorkOutline,
} from '@mui/icons-material'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { MagneticButton, usePrefersReducedMotion } from '../components/MotionPrimitives'

type Department =
  | 'All'
  | 'Programmatic & Media'
  | 'Engineering & Data'
  | 'Creative & Design'
  | 'Growth & Sales'

interface JobOpening {
  id: string
  title: string
  department: Exclude<Department, 'All'>
  location: string
  type: string
  summary: string
}

// Update this list whenever new openings are available
const OPEN_ROLES: JobOpening[] = [
  {
    id: 'programmatic-trader',
    title: 'Programmatic Media Trader',
    department: 'Programmatic & Media',
    location: 'Bengaluru / Hybrid',
    type: 'Full-Time',
    summary:
      'Manage, optimize, and scale omnichannel DSP campaigns across Display, CTV, Video, and DOOH.',
  },
  {
    id: 'creative-motion-designer',
    title: 'Creative Motion & Rich Media Designer',
    department: 'Creative & Design',
    location: 'Bengaluru / Gurugram',
    type: 'Full-Time',
    summary:
      'Design interactive HTML5 rich media, CTV motion assets, and high-converting brand experiences.',
  },
  {
    id: 'adtech-frontend-engineer',
    title: 'Frontend & AdTech Engineer',
    department: 'Engineering & Data',
    location: 'Bengaluru / Remote',
    type: 'Full-Time',
    summary:
      'Build high-performance web experiences, analytics dashboards, and dynamic creative tooling.',
  },
  {
    id: 'enterprise-abm-strategist',
    title: 'Enterprise ABM & Growth Strategist',
    department: 'Growth & Sales',
    location: 'Gurugram / Dubai',
    type: 'Full-Time',
    summary:
      'Partner with B2B & enterprise brands to architect full-funnel ABM Display, CTV, and Lead Gen programs.',
  },
]

const DEPARTMENTS: Department[] = [
  'All',
  'Programmatic & Media',
  'Engineering & Data',
  'Creative & Design',
  'Growth & Sales',
]

const PERKS = [
  {
    title: 'Global Studio Footprint',
    desc: 'Collaborate with teams across Bengaluru, Patna, Gurugram, and Dubai on international campaigns.',
    icon: Public,
    accent: '#7c3aed',
  },
  {
    title: 'High-Velocity Ownership',
    desc: 'Ship meaningful work from day one with direct impact on Tier-1 enterprise brands.',
    icon: RocketLaunch,
    accent: '#22d3ee',
  },
  {
    title: 'Creative + AI Synergy',
    desc: 'Work at the intersection of deterministic audience intelligence and studio-grade creative craft.',
    icon: AutoAwesome,
    accent: '#f59e0b',
  },
  {
    title: 'Flexible Hybrid Culture',
    desc: 'Outcome-focused schedules, collaborative hubs, and continuous upskilling support.',
    icon: Groups,
    accent: '#10b981',
  },
]

const HIRING_STEPS = [
  {
    step: '01',
    title: 'Application Review',
    desc: 'Share your profile or portfolio. Our hiring leads review every submission personally.',
  },
  {
    step: '02',
    title: 'Discovery Call',
    desc: 'A 25-minute conversation to align on your craft, goals, and how AdBliss works.',
  },
  {
    step: '03',
    title: 'Practical Deep-Dive',
    desc: 'A focused, real-world discussion or mini-challenge tailored to your discipline.',
  },
  {
    step: '04',
    title: 'Final Meet & Offer',
    desc: 'Meet leadership, finalize your growth path, and join the studio.',
  },
]

export default function CareersPage() {
  const [selectedDept, setSelectedDept] = useState<Department>('All')
  const reduced = usePrefersReducedMotion()

  const filteredRoles =
    selectedDept === 'All'
      ? OPEN_ROLES
      : OPEN_ROLES.filter((role) => role.department === selectedDept)

  return (
    <div className="min-h-screen text-slate-100">
      <Header />

      {/* 1. Hero Section */}
      <section className="relative pt-36 pb-20 overflow-hidden studio-grid-bg">
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full studio-glass mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono-tech text-xs uppercase tracking-widest text-slate-300">
                Careers at AdBliss Digital Media
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-white mb-6">
              Build the Future of{' '}
              <span className="chrome-text">Programmatic</span> & Creative Tech.
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl mb-10">
              Join a fast-moving team of media strategists, engineers, and motion
              storytellers shaping how ambitious brands win across every screen.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton>
                <a
                  href="#open-roles"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full font-semibold text-white transition-all shadow-lg"
                  style={{
                    background:
                      'linear-gradient(135deg, #7c3aed 0%, #4f46e5 55%, #06b6d4 100%)',
                    boxShadow: '0 12px 35px -8px rgba(124, 58, 237, 0.65)',
                  }}
                >
                  Explore Open Roles
                  <ArrowForward sx={{ fontSize: 18 }} />
                </a>
              </MagneticButton>

              <MagneticButton>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full font-semibold text-slate-100 studio-glass hover:border-violet-400/50 transition-all"
                >
                  Send General Application
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why Join AdBliss */}
      <section className="py-20 border-y border-white/10 bg-[#070811]/55">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <div className="font-mono-tech text-xs uppercase tracking-widest text-violet-300 mb-3">
              01 / LIFE AT ADBLISS
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Designed for Builders, Strategists & Makers
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PERKS.map((perk, idx) => {
              const Icon = perk.icon
              return (
                <motion.div
                  key={perk.title}
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="rounded-2xl studio-glass studio-glass-hover p-7"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center border border-white/10 mb-5"
                    style={{ backgroundColor: `${perk.accent}22` }}
                  >
                    <Icon sx={{ color: perk.accent, fontSize: 22 }} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-2">
                    {perk.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {perk.desc}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Open Positions */}
      <section id="open-roles" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-widest text-cyan-300 mb-3">
                02 / OPEN POSITIONS
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
                Current Opportunities
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {DEPARTMENTS.map((dept) => {
                const active = selectedDept === dept
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setSelectedDept(dept)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                      active
                        ? 'text-white border-transparent'
                        : 'studio-glass text-slate-300 border-white/10 hover:border-violet-400/50'
                    }`}
                    style={
                      active
                        ? {
                            background:
                              'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)',
                          }
                        : undefined
                    }
                  >
                    {dept}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="space-y-4">
            {filteredRoles.map((role, idx) => (
              <motion.div
                key={role.id}
                initial={reduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className="rounded-2xl studio-glass studio-glass-hover p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-tech text-xs uppercase tracking-wider text-violet-300">
                      {role.department}
                    </span>
                    <span className="text-slate-500">•</span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                      <LocationOn sx={{ fontSize: 14 }} />
                      {role.location}
                    </span>
                    <span className="text-slate-500">•</span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                      <Schedule sx={{ fontSize: 14 }} />
                      {role.type}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-white">
                    {role.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {role.summary}
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white shrink-0 transition-all"
                  style={{
                    background:
                      'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)',
                  }}
                >
                  Apply Now
                  <ArrowForward sx={{ fontSize: 16 }} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Hiring Process */}
      <section className="py-20 border-y border-white/10 bg-[#070811]/55">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="font-mono-tech text-xs uppercase tracking-widest text-emerald-300 mb-3">
              03 / HIRING PROCESS
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Fast, Transparent & Respectful
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HIRING_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl studio-glass p-7 relative overflow-hidden"
              >
                <div className="font-display text-5xl font-bold text-white/5 absolute top-4 right-5">
                  {item.step}
                </div>
                <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-400/30 flex items-center justify-center mb-5">
                  <Bolt sx={{ color: '#a78bfa', fontSize: 20 }} />
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. General Application CTA */}
      <section className="py-24 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <div className="w-14 h-14 rounded-2xl studio-glass flex items-center justify-center mx-auto mb-6">
            <WorkOutline sx={{ color: '#a78bfa', fontSize: 28 }} />
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white mb-4">
            Don’t See Your Exact Role?
          </h2>
          <p className="text-slate-300 text-lg mb-8">
            We’re always excited to meet talented media buyers, engineers, and
            designers. Reach out and tell us what you’d love to build.
          </p>
          <MagneticButton>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-semibold text-white text-base"
              style={{
                background:
                  'linear-gradient(135deg, #7c3aed 0%, #4f46e5 55%, #06b6d4 100%)',
                boxShadow: '0 14px 36px -10px rgba(124, 58, 237, 0.65)',
              }}
            >
              Get in Touch With Our Team
              <ArrowForward sx={{ fontSize: 18 }} />
            </Link>
          </MagneticButton>
        </div>
      </section>

      <Footer />
    </div>
  )
}
