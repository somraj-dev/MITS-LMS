/* eslint-disable react/no-unknown-property */
import { ContactShadows, OrbitControls, useGLTF } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useEffect, useRef } from 'react'
import ProceduralHardwareModel from './ProceduralHardwareModels'

function GlbAssetModel({ url }) {
  const { scene } = useGLTF(url)
  return <primitive object={scene} />
}

function TurntableGroup({ autoRotate, children }) {
  const groupRef = useRef(null)

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.45
    }
  })

  return <group ref={groupRef}>{children}</group>
}

function CameraController({ controlsRef, resetCounter, cameraPosition, cameraTarget }) {
  useEffect(() => {
    const controls = controlsRef.current
    if (!controls) return
    controls.object.position.set(
      cameraPosition[0],
      cameraPosition[1],
      cameraPosition[2],
    )
    controls.target.set(cameraTarget[0], cameraTarget[1], cameraTarget[2])
    controls.update()
  }, [controlsRef, resetCounter, cameraPosition, cameraTarget])

  return null
}

/**
 * Lazy-loaded React Three Fiber scene with neutral engineering studio lighting.
 */
export default function Equipment3DCanvas({
  modelKey,
  glbUrl,
  cameraPosition,
  cameraTarget,
  autoRotate,
  resetCounter,
  bgColor = '#F2F4F7',
}) {
  const controlsRef = useRef(null)

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: cameraPosition, fov: 36, near: 0.1, far: 100 }}
      gl={{ antialias: true, preserveDrawingBuffer: false }}
      style={{ background: bgColor, width: '100%', height: '100%' }}
    >
      <color attach="background" args={[bgColor]} />

      {/* Neutral institutional studio lighting */}
      <ambientLight intensity={0.65} color="#ffffff" />
      <hemisphereLight intensity={0.55} color="#f8fafc" groundColor="#cbd5e1" />
      <directionalLight
        position={[5, 8, 6]}
        intensity={1.2}
        color="#fffcf7"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-5, 3, -4]} intensity={0.45} color="#e2e8f0" />

      <Suspense fallback={null}>
        <TurntableGroup autoRotate={autoRotate}>
          {glbUrl ? (
            <GlbAssetModel url={glbUrl} />
          ) : (
            <ProceduralHardwareModel modelKey={modelKey} />
          )}
        </TurntableGroup>

        <ContactShadows
          position={[0, -0.78, 0]}
          opacity={0.28}
          scale={10}
          blur={2.2}
          far={4}
        />
      </Suspense>

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        minDistance={1.8}
        maxDistance={9.5}
        target={cameraTarget}
      />

      <CameraController
        controlsRef={controlsRef}
        resetCounter={resetCounter}
        cameraPosition={cameraPosition}
        cameraTarget={cameraTarget}
      />
    </Canvas>
  )
}
