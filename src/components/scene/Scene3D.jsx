import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import CrystalObject from './CrystalObject'
import { useIsMobile } from '../../hooks/useIsMobile'

export default function Scene3D() {
  const isMobile = useIsMobile()

  return (
    <Canvas
      shadows
      dpr={[1, isMobile ? 1.5 : 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, isMobile ? 6.5 : 5.4], fov: 45 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.1
      }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[3, 4, 2]}
        intensity={1.1}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-3, -2, -2]} intensity={8} color="#8c7ae6" />
      <pointLight position={[3, 2, 3]} intensity={6} color="#e3a76f" />

      <Suspense fallback={null}>
        <CrystalObject isMobile={isMobile} />
      </Suspense>
    </Canvas>
  )
}
