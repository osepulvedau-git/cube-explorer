import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { DirectionalLight } from 'three'

/** A soft light that follows the camera, so whichever face you look at is lit. */
export default function HeadLight({ intensity = 0.9 }: { intensity?: number }) {
  const light = useRef<DirectionalLight>(null)
  useFrame(({ camera }) => light.current?.position.copy(camera.position))
  // The light's target stays at the origin (the cube's center)
  return <directionalLight ref={light} intensity={intensity} />
}
