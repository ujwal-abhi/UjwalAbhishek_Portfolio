import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { useMousePosition } from '../../hooks/useMousePosition'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { usePrefersReducedMotion } from '../../hooks/useIsMobile'

/**
 * The site's signature element: a faceted "glass" core with a slower
 * counter-rotating wireframe echo around it, ringed by two tilted
 * orbits and a soft field of particles. Reads as one coherent object
 * that represents the overlap of engineering (facets, wireframe) and
 * design (light, glass, color).
 */
export default function CrystalObject({ isMobile = false }) {
  const group = useRef(null)
  const core = useRef(null)
  const echo = useRef(null)
  const ringA = useRef(null)
  const ringB = useRef(null)

  const mouse = useMousePosition()
  const scrollProgress = useScrollProgress()
  const reducedMotion = usePrefersReducedMotion()

  const targetRotation = useRef({ x: 0, y: 0 })

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const speed = reducedMotion ? 0.08 : 1

    if (core.current) {
      core.current.rotation.y += delta * 0.18 * speed
      core.current.rotation.x = Math.sin(t * 0.15) * 0.15
    }
    if (echo.current) {
      echo.current.rotation.y -= delta * 0.1 * speed
      echo.current.rotation.z += delta * 0.05 * speed
    }
    if (ringA.current) {
      ringA.current.rotation.z += delta * 0.12 * speed
    }
    if (ringB.current) {
      ringB.current.rotation.x += delta * 0.09 * speed
    }

    if (group.current) {
      // Response to pointer position: subtle ambient parallax on desktop hover,
      // snappier full-range rotation on mobile where it only fires during a
      // deliberate touch-drag.
      const yaw = isMobile ? 0.9 : 0.3
      const pitch = isMobile ? 0.6 : -0.2
      const ease = isMobile ? 0.16 : 0.04

      targetRotation.current.y += (mouse.current.x * yaw - targetRotation.current.y) * ease
      targetRotation.current.x += (mouse.current.y * pitch - targetRotation.current.x) * ease
      group.current.rotation.y = targetRotation.current.y
      group.current.rotation.x = targetRotation.current.x

      // Gentle response to scroll: sink and shrink slightly as the user moves past the hero
      const p = scrollProgress.current
      group.current.position.y = -p * 1.6
      const scale = 1 - Math.min(p, 1) * 0.25
      group.current.scale.setScalar(scale)
    }
  })

  const detail = isMobile ? 0 : 1
  const particleCount = isMobile ? 40 : 90

  return (
    <group ref={group}>
      {/* Faceted glass core */}
      <mesh ref={core} castShadow receiveShadow>
        <icosahedronGeometry args={[1.15, detail]} />
        <MeshTransmissionMaterial
          thickness={0.6}
          roughness={0.08}
          transmission={1}
          ior={1.25}
          chromaticAberration={0.04}
          anisotropy={0.15}
          distortion={0.15}
          distortionScale={0.3}
          temporalDistortion={0.1}
          clearcoat={1}
          attenuationColor="#e3a76f"
          attenuationDistance={1.2}
          color="#f3e6d8"
        />
      </mesh>

      {/* Wireframe echo, slightly larger, counter-rotating */}
      <mesh ref={echo}>
        <icosahedronGeometry args={[1.55, detail]} />
        <meshBasicMaterial color="#8c7ae6" wireframe transparent opacity={0.22} />
      </mesh>

      {/* Two tilted orbit rings */}
      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.15, 0.008, 16, 100]} />
        <meshBasicMaterial color="#e3a76f" transparent opacity={0.5} />
      </mesh>
      <mesh ref={ringB} rotation={[0, 0, Math.PI / 3]}>
        <torusGeometry args={[2.5, 0.006, 16, 100]} />
        <meshBasicMaterial color="#8c7ae6" transparent opacity={0.35} />
      </mesh>

      {/* Ambient particles drifting around the object */}
      <Sparkles
        count={particleCount}
        speed={0.15}
        size={2.4}
        color={new THREE.Color('#e3a76f')}
        scale={[5, 5, 5]}
        opacity={0.5}
      />
    </group>
  )
}
