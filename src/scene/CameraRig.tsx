import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import type { CameraControls } from '@react-three/drei'
import { Vector3 } from 'three'
import { getFace } from '../data/faces'
import { useExplorer } from '../store'
import { HOME_POSITION } from './camera'

const FOCUS_DISTANCE = 4
/** A small sideways tilt so a focused face still looks 3D (and the camera never sits exactly above Top) */
const TILT = new Vector3(1.3, 1.3, 1.3)

/** Flies the camera when the selection changes or "Reset view" is pressed. Renders nothing. */
export default function CameraRig() {
  const controls = useThree((s) => s.controls) as CameraControls | null
  const selectedId = useExplorer((s) => s.selectedId)
  const viewResets = useExplorer((s) => s.viewResets)

  // Selection changed → fly to that face. Runs only on change, never every frame,
  // so it never fights the user while they drag.
  useEffect(() => {
    const face = getFace(selectedId)
    if (!controls || !face) return
    const normal = new Vector3(...face.normal)
    // Remove the part of the tilt that points along the normal, so the tilt is purely sideways
    const tilt = TILT.clone().sub(normal.clone().multiplyScalar(TILT.dot(normal)))
    const eye = normal.multiplyScalar(FOCUS_DISTANCE).add(tilt)
    controls.setLookAt(eye.x, eye.y, eye.z, 0, 0, 0, true)
  }, [controls, selectedId])

  // Reset view pressed → back to the starting angle
  useEffect(() => {
    if (!controls || viewResets === 0) return
    controls.setLookAt(...HOME_POSITION, 0, 0, 0, true)
  }, [controls, viewResets])

  return null
}
