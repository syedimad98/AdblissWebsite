// @ts-nocheck
'use client'

import React from 'react'
import Image from 'next/image'
import { Box, Container, Divider } from '@mui/material'
import { useThemeMode } from './ThemeProvider'

const logos = [
  { src: '/Amazon-brand.png', alt: 'Amazon' },
  { src: '/Bajaj-brand.svg', alt: 'Bajaj' },
  { src: '/Cisco_logo.svg', alt: 'Cisco' },
  { src: '/Intel-logo.svg.png', alt: 'Intel' },
  { src: '/lenovo-brand.svg', alt: 'Lenovo' },
  { src: '/Taj-logo.svg', alt: 'Taj' },
  { src: '/shreeram-logo.webp', alt: 'Shreeram' },
  { src: '/Toshiba_logo.svg.png', alt: 'Toshiba' },
  { src: '/TVS_Motor_logo.svg.png', alt: 'TVS Motor' },
  { src: '/tvs_emerald_logo.webp', alt: 'TVS Emerald' },
  { src: '/Zeiss_logo.svg.png', alt: 'Zeiss' },
]

const LogosSection: React.FC = () => {
  const { themeMode } = useThemeMode()
  const isLight = themeMode === 'light'

  return (
    <Box
      component="section"
      sx={{
        py: 6,
        mt: 9,
        overflow: 'hidden',
        backgroundColor: isLight ? '#FAF9F6' : 'rgba(11, 13, 24, 0.78)',
        transition: 'background-color 0.4s ease',
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Box sx={{ display: 'flex', overflow: 'hidden' }}>
          <Box
            className="animate-scroll-x"
            sx={{
              display: 'flex',
              gap: { xs: 2, sm: 3, lg: 4 },
            }}
          >
            {logos.concat(logos).map((logo, index) => (
              <Box
                key={index}
                sx={{
                  position: 'relative',
                  width: { xs: 110, sm: 140, lg: 160 },
                  height: { xs: 48, sm: 58, lg: 68 },
                  flexShrink: 0,
                  bgcolor: 'rgba(255, 255, 255, 0.95)',
                  borderRadius: 2,
                  p: 1.25,
                }}
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  sizes="(max-width: 1000px) 200px, (max-width: 1000px) 200px, 250px"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </Box>
            ))}
          </Box>
        </Box>
        <Divider sx={{ mt: { xs: 3, sm: 4 }, borderColor: 'primary.main' }} />
      </Container>

      {/* Animation Keyframes */}
      <style jsx global>{`
        @keyframes scroll-x {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll-x {
          animation: scroll-x 20s linear infinite;
          width: max-content;
        }
        .animate-scroll-x:hover {
          animation-play-state: paused;
        }
      `}</style>
    </Box>
  )
}

export default LogosSection
