'use client'

import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { usePrefersReducedMotion } from './MotionPrimitives'

function ChromeTorusKnot() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.getElapsedTime()
    meshRef.current.rotation.x = Math.sin(t * 0.25) * 0.35 + state.pointer.y * 0.35
    meshRef.current.rotation.y = t * 0.22 + state.pointer.x * 0.45
  })

  return (
    <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.8}>
      <mesh ref={meshRef} scale={1.35}>
        <torusKnotGeometry args={[1.05, 0.32, 160, 28]} />
        <MeshDistortMaterial
          color="#a78bfa"
          metalness={0.92}
          roughness={0.12}
          distort={0.18}
          speed={1.8}
          emissive="#4c1d95"
          emissiveIntensity={0.35}
        />
      </mesh>
    </Float>
  )
}

function GlassOrbiters() {
  const groupRef = useRef<THREE.Group>(null)

  const satellites = useMemo(
    () => [
      { pos: [2.8, 1.1, -0.8] as [number, number, number], scale: 0.42, color: '#22d3ee' },
      { pos: [-2.6, -1.2, -0.5] as [number, number, number], scale: 0.34, color: '#f59e0b' },
      { pos: [2.1, -1.6, 0.6] as [number, number, number], scale: 0.28, color: '#c084fc' },
    ],
    []
  )

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()
    groupRef.current.rotation.z = t * 0.08
    groupRef.current.rotation.y = state.pointer.x * 0.2
  })

  return (
    <group ref={groupRef}>
      {satellites.map((sat, idx) => (
        <Float key={idx} speed={2 + idx * 0.4} floatIntensity={1.1}>
          <mesh position={sat.pos} scale={sat.scale}>
            <icosahedronGeometry args={[1, 0]} />
            <meshPhysicalMaterial
              color={sat.color}
              metalness={0.25}
              roughness={0.08}
              transmission={0.72}
              thickness={1.2}
              ior={1.45}
              transparent
              opacity={0.9}
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

export default function HeroScene3D() {
  const reduced = usePrefersReducedMotion()
  const [webglOk, setWebglOk] = useState(true)

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
      if (!gl) setWebglOk(false)
    } catch {
      setWebglOk(false)
    }
  }, [])

  if (reduced || !webglOk) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 68% 40%, rgba(124, 58, 237, 0.28), transparent 48%), radial-gradient(circle at 30% 70%, rgba(34, 211, 238, 0.16), transparent 45%)',
        }}
      />
    )
  }

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight position={[5, 5, 5]} intensity={2.2} color="#e9d5ff" />
        <directionalLight position={[-5, -3, 3]} intensity={1.4} color="#22d3ee" />
        <pointLight position={[0, 2, 4]} intensity={1.8} color="#7c3aed" />

        <group position={[1.45, 0.1, 0]}>
          <ChromeTorusKnot />
          <GlassOrbiters />
        </group>

        <Sparkles
          count={48}
          scale={[10, 6, 4]}
          size={1.6}
          speed={0.35}
          opacity={0.45}
          color="#c4b5fd"
        />
      </Canvas>
    </div>
  )
}
