'use client'

import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Line, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { usePrefersReducedMotion } from './MotionPrimitives'
import { useThemeMode } from './ThemeProvider'

function BrandGrowthCore({ isMobile }: { isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!groupRef.current || document.hidden) return
    const t = state.clock.getElapsedTime()
    const scrollFactor =
      typeof window !== 'undefined' ? window.scrollY * 0.00035 : 0
    groupRef.current.rotation.y = t * 0.08 + state.pointer.x * 0.12
    groupRef.current.rotation.x =
      Math.sin(t * 0.12) * 0.08 + state.pointer.y * 0.08 + scrollFactor
  })

  return (
    <group ref={groupRef} position={[1.8, 0.1, -1.2]}>
      {/* Central deep-purple chrome-glass hub */}
      <mesh>
        <octahedronGeometry args={[0.72, 1]} />
        <meshPhysicalMaterial
          color="#32106B"
          metalness={0.88}
          roughness={0.14}
          transparent
          opacity={0.85}
          emissive="#32106B"
          emissiveIntensity={0.45}
        />
      </mesh>

      {/* Orbital programmatic rings in electric violet & fuchsia */}
      <mesh rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[1.65, 0.015, 16, 96]} />
        <meshStandardMaterial
          color="#8B2BFF"
          emissive="#8B2BFF"
          emissiveIntensity={0.65}
        />
      </mesh>

      <mesh rotation={[-Math.PI / 4, 0.5, 0.3]}>
        <torusGeometry args={[2.25, 0.012, 16, 96]} />
        <meshStandardMaterial
          color="#F02FAF"
          emissive="#F02FAF"
          emissiveIntensity={0.5}
        />
      </mesh>

      {!isMobile && (
        <mesh rotation={[Math.PI / 2.2, -0.3, 0]}>
          <torusGeometry args={[2.85, 0.01, 12, 96]} />
          <meshStandardMaterial
            color="#FF91D5"
            emissive="#FF91D5"
            emissiveIntensity={0.35}
          />
        </mesh>
      )}
    </group>
  )
}

function CampaignNodesAndStreams() {
  const nodes = useMemo(
    () => [
      new THREE.Vector3(-2.6, 1.4, -1.8),
      new THREE.Vector3(0.4, 2.1, -2.2),
      new THREE.Vector3(3.4, 1.3, -1.6),
      new THREE.Vector3(-2.1, -1.5, -1.4),
      new THREE.Vector3(1.2, -1.9, -1.9),
      new THREE.Vector3(3.6, -1.1, -2.1),
    ],
    []
  )

  const connections = useMemo(
    () => [
      [nodes[0], nodes[1]],
      [nodes[1], nodes[2]],
      [nodes[0], nodes[3]],
      [nodes[3], nodes[4]],
      [nodes[4], nodes[5]],
      [nodes[1], nodes[4]],
      [nodes[2], nodes[5]],
    ],
    [nodes]
  )

  const pulseRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!pulseRef.current || document.hidden) return
    const t = (state.clock.getElapsedTime() * 0.25) % 1
    pulseRef.current.position.lerpVectors(nodes[0], nodes[2], t)
  })

  return (
    <group>
      {nodes.map((pos, idx) => (
        <Float key={idx} speed={1.2 + idx * 0.15} floatIntensity={0.35}>
          <mesh position={pos}>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#F02FAF' : '#8B2BFF'}
              emissive={idx % 2 === 0 ? '#F02FAF' : '#8B2BFF'}
              emissiveIntensity={0.85}
            />
          </mesh>
        </Float>
      ))}

      {connections.map((pair, idx) => (
        <Line
          key={idx}
          points={[pair[0], pair[1]]}
          color={idx % 2 === 0 ? '#8B2BFF' : '#F02FAF'}
          transparent
          opacity={0.22}
          lineWidth={1}
        />
      ))}

      {/* Traveling rose-pink data pulse */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshBasicMaterial color="#FF91D5" />
      </mesh>
    </group>
  )
}

function MediaFramesAndGrowthGraph() {
  const frames = useMemo(
    () => [
      { pos: [-3.2, 0.3, -2.6] as [number, number, number], rot: [0.1, 0.4, 0] as [number, number, number], size: [1.1, 0.65] as [number, number] },
      { pos: [3.8, 0.6, -2.9] as [number, number, number], rot: [-0.08, -0.35, 0] as [number, number, number], size: [1.25, 0.72] as [number, number] },
      { pos: [-1.4, 2.2, -3.1] as [number, number, number], rot: [0.15, 0.15, 0] as [number, number, number], size: [0.95, 0.55] as [number, number] },
    ],
    []
  )

  const bars = useMemo(() => [0.35, 0.55, 0.8, 1.15, 1.55], [])

  return (
    <group>
      {frames.map((frame, idx) => (
        <Float key={idx} speed={1.1} floatIntensity={0.25}>
          <mesh position={frame.pos} rotation={frame.rot}>
            <planeGeometry args={frame.size} />
            <meshPhysicalMaterial
              color="#FF91D5"
              metalness={0.25}
              roughness={0.12}
              transparent
              opacity={0.22}
              side={THREE.DoubleSide}
            />
          </mesh>
        </Float>
      ))}

      {/* Subtle upward analytics growth bars */}
      <group position={[-3.4, -2.0, -2.5]} rotation={[0, 0.35, 0]}>
        {bars.map((h, idx) => (
          <mesh key={idx} position={[idx * 0.28, h / 2, 0]}>
            <boxGeometry args={[0.14, h, 0.14]} />
            <meshStandardMaterial
              color={idx === bars.length - 1 ? '#F02FAF' : '#32106B'}
              emissive={idx === bars.length - 1 ? '#FF91D5' : '#8B2BFF'}
              emissiveIntensity={0.4}
              transparent
              opacity={0.55}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}

export default function GlobalMarketingScene3D() {
  const reduced = usePrefersReducedMotion()
  const { themeMode } = useThemeMode()
  const isLight = themeMode === 'light'
  const [webglOk, setWebglOk] = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(window.innerWidth < 768)
    try {
      const canvas = document.createElement('canvas')
      const gl =
        canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
      if (!gl) setWebglOk(false)
    } catch {
      setWebglOk(false)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: isLight ? '#f4f5fb' : '#090510' }}
    >
      {reduced || !webglOk ? (
        <div
          className="absolute inset-0"
          style={{
            background: isLight
              ? 'radial-gradient(circle at 72% 35%, rgba(124, 58, 237, 0.12), transparent 50%), radial-gradient(circle at 25% 75%, rgba(6, 182, 212, 0.1), transparent 48%)'
              : 'radial-gradient(circle at 72% 35%, rgba(139, 43, 255, 0.22), transparent 50%), radial-gradient(circle at 25% 75%, rgba(240, 47, 175, 0.14), transparent 48%)',
          }}
        />
      ) : (
        <Canvas
          dpr={isMobile ? [1, 1.2] : [1, 1.5]}
          camera={{ position: [0, 0, 6.5], fov: 45 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[5, 5, 5]} intensity={1.5} color="#FF91D5" />
          <directionalLight position={[-5, -3, 3]} intensity={1.1} color="#8B2BFF" />
          <pointLight position={[0, 2, 4]} intensity={1.1} color="#F02FAF" />

          <BrandGrowthCore isMobile={isMobile} />
          <CampaignNodesAndStreams />
          {!isMobile && <MediaFramesAndGrowthGraph />}

          <Sparkles
            count={isMobile ? 22 : 42}
            scale={[12, 7, 5]}
            size={1.4}
            speed={0.22}
            opacity={0.35}
            color="#FF91D5"
          />
        </Canvas>
      )}

      {/* Readability overlay keeping center-left crisp for text */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-500"
        style={{
          background: isLight
            ? 'radial-gradient(circle at 30% 45%, rgba(244, 245, 251, 0.78) 0%, rgba(244, 245, 251, 0.5) 55%, rgba(244, 245, 251, 0.82) 100%)'
            : 'radial-gradient(circle at 30% 45%, rgba(9, 5, 16, 0.72) 0%, rgba(9, 5, 16, 0.45) 55%, rgba(9, 5, 16, 0.78) 100%)',
        }}
      />
    </div>
  )
}
