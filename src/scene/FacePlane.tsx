import { useMemo, useState } from 'react'
import { Color, DoubleSide, Mesh, Quaternion, Vector3 } from 'three'
import { Html, useCursor } from '@react-three/drei'
import type { ThreeEvent } from '@react-three/fiber'
import { useExplorer } from '../store'
import type { Face } from '../types'

const FORWARD = new Vector3(0, 0, 1)
const WHITE = new Color('#ffffff')
/** Pixels the pointer may move between press and release and still count as a click */
const CLICK_TOLERANCE = 4
/** Hidden faces ignore the mouse entirely */
const NO_RAYCAST = () => null

/** One face of the cube: a 1×1 plane pushed out along its normal and turned to face outward. */
export default function FacePlane({ face }: { face: Face }) {
  const selectedId = useExplorer((s) => s.selectedId)
  const hidden = useExplorer((s) => s.hiddenIds.includes(face.id))
  const select = useExplorer((s) => s.select)
  const [pointerOver, setHovered] = useState(false)
  const hovered = pointerOver && !hidden
  useCursor(hovered)

  const { position, quaternion } = useMemo(() => {
    const normal = new Vector3(...face.normal)
    return {
      position: normal.clone().multiplyScalar(0.5),
      quaternion: new Quaternion().setFromUnitVectors(FORWARD, normal),
    }
  }, [face.normal])

  const baseColor = useMemo(() => new Color(face.color), [face.color])
  const hoverColor = useMemo(() => baseColor.clone().lerp(WHITE, 0.25), [baseColor])

  const isSelected = selectedId === face.id
  const isDimmed = selectedId !== null && !isSelected

  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation() // only the nearest face handles the click
    if (e.delta > CLICK_TOLERANCE) return // that was a rotate-drag, not a click
    select(face.id)
  }

  return (
    <mesh
      name={face.id}
      position={position}
      quaternion={quaternion}
      visible={!hidden}
      raycast={hidden ? NO_RAYCAST : Mesh.prototype.raycast}
      onClick={onClick}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHovered(true)
      }}
      onPointerOut={() => setHovered(false)}
    >
      <planeGeometry args={[1, 1]} />
      <meshStandardMaterial
        color={hovered && !isSelected ? hoverColor : baseColor}
        emissive={baseColor}
        emissiveIntensity={isSelected ? 0.45 : 0}
        transparent
        opacity={isDimmed ? 0.4 : 1}
        depthWrite={!isDimmed}
        roughness={0.6}
        metalness={0.05}
        side={DoubleSide}
      />
      {hovered && (
        // Floating name tag, drawn as normal HTML on top of the canvas
        <Html position={[0, 0, 0.02]} center pointerEvents="none" zIndexRange={[10, 0]}>
          <div className="hover-label">
            <span className="hover-dot" style={{ background: face.color }} />
            {face.name}
          </div>
        </Html>
      )}
    </mesh>
  )
}
