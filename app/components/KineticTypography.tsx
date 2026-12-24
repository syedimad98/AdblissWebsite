'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { usePrefersReducedMotion } from './MotionPrimitives'

function useIsTouchDevice(): boolean {
  const [isTouch, setIsTouch] = useState(false)
  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches)
  }, [])
  return isTouch
}

interface KineticHeadingProps {
  children: string
  as?: 'h1' | 'h2' | 'h3' | 'h4'
  className?: string
  mode?: 'chars' | 'words'
}

export function KineticHeading({
  children,
  as: Tag = 'h2',
  className = '',
  mode = 'words',
}: KineticHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null)
  const reduced = usePrefersReducedMotion()
  const isTouch = useIsTouchDevice()

  const words = children.split(' ')

  const handleMouseEnter = () => {
    if (reduced || isTouch || !ref.current) return
    const items = ref.current.querySelectorAll('.kt-token')
    gsap.killTweensOf(items)
    gsap.fromTo(
      items,
      { y: 0, opacity: 1 },
      {
        y: -4,
        opacity: 0.92,
        duration: 0.28,
        stagger: mode === 'chars' ? 0.015 : 0.035,
        ease: 'power2.out',
        yoyo: true,
        repeat: 1,
        clearProps: 'transform',
      }
    )
  }

  return (
    <Tag
      ref={ref}
      aria-label={children}
      onMouseEnter={handleMouseEnter}
      className={`kt-heading cursor-default ${className}`}
    >
      <span aria-hidden="true" className="inline">
        {mode === 'chars'
          ? words.map((word, wIdx) => (
              <span key={wIdx} className="inline-block whitespace-nowrap">
                {word.split('').map((char, cIdx) => (
                  <span
                    key={cIdx}
                    className="kt-token inline-block will-change-transform"
                  >
                    {char}
                  </span>
                ))}
                {wIdx < words.length - 1 ? '\u00A0' : ''}
              </span>
            ))
          : words.map((word, idx) => (
              <span
                key={idx}
                className="kt-token inline-block will-change-transform"
              >
                {word}
                {idx < words.length - 1 ? '\u00A0' : ''}
              </span>
            ))}
      </span>
    </Tag>
  )
}

interface KineticParagraphProps {
  children: string
  className?: string
}

export function KineticParagraph({
  children,
  className = '',
}: KineticParagraphProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduced = usePrefersReducedMotion()
  const isTouch = useIsTouchDevice()
  const words = children.split(' ')

  const handleMouseEnter = () => {
    if (reduced || isTouch || !ref.current) return
    const wordEls = ref.current.querySelectorAll('.kt-word')
    gsap.killTweensOf(wordEls)
    gsap.fromTo(
      wordEls,
      { y: 0, color: 'inherit' },
      {
        y: -2.5,
        duration: 0.24,
        stagger: 0.012,
        ease: 'power2.out',
        yoyo: true,
        repeat: 1,
        clearProps: 'transform',
      }
    )
  }

  return (
    <p
      ref={ref}
      aria-label={children}
      onMouseEnter={handleMouseEnter}
      className={`kt-paragraph transition-transform duration-300 ${className}`}
    >
      <span aria-hidden="true">
        {words.map((word, idx) => (
          <span key={idx} className="kt-word inline-block will-change-transform">
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </span>
        ))}
      </span>
    </p>
  )
}

interface KineticSentenceProps {
  children: string
  className?: string
}

export function KineticSentence({
  children,
  className = '',
}: KineticSentenceProps) {
  const reduced = usePrefersReducedMotion()
  const isTouch = useIsTouchDevice()

  return (
    <span
      className={`relative inline-block group ${
        reduced || isTouch ? '' : 'kt-sentence'
      } ${className}`}
    >
      <span>{children}</span>
      {!reduced && !isTouch && (
        <span
          aria-hidden="true"
          className="block h-[1px] w-full bg-gradient-to-r from-violet-400 via-cyan-400 to-amber-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
        />
      )}
    </span>
  )
}

interface KineticLinkProps {
  href: string
  children: React.ReactNode
  className?: string
  onClick?: () => void
}

export function KineticLink({
  href,
  children,
  className = '',
  onClick,
}: KineticLinkProps) {
  const reduced = usePrefersReducedMotion()

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`relative inline-flex items-center group overflow-hidden ${className}`}
    >
      <span
        className={`inline-block transition-transform duration-300 ${
          reduced ? '' : 'group-hover:-translate-y-0.5'
        }`}
      >
        {children}
      </span>
      {!reduced && (
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-violet-400 to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
        />
      )}
    </Link>
  )
}
