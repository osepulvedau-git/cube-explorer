import { useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { CameraControls } from '@react-three/drei'
import { getFace } from '../data/faces'
import { useExplorer } from '../store'
import Toolbar from '../components/Toolbar'
import Cube from './Cube'
import CameraRig from './CameraRig'
import HeadLight from './HeadLight'
import { HOME_POSITION } from './camera'

const CLICK_TOLERANCE = 4

export default function Viewer() {
  const selectedId = useExplorer((s) => s.selectedId)
  const clear = useExplorer((s) => s.clear)
  const selectedName = getFace(selectedId)?.name

  // Remember where the pointer went down, so a rotate-drag that ends
  // over empty space doesn't count as "clicked nothing".
  const downAt = useRef({ x: 0, y: 0 })

  return (
    <section
      className="viewer"
      aria-label="3D viewer"
      onPointerDown={(e) => (downAt.current = { x: e.clientX, y: e.clientY })}
    >
      <Canvas
        camera={{ position: HOME_POSITION, fov: 40 }}
        dpr={[1, 2]}
        onPointerMissed={(e) => {
          const moved = Math.hypot(e.clientX - downAt.current.x, e.clientY - downAt.current.y)
          if (moved <= CLICK_TOLERANCE) clear()
        }}
      >
        <color attach="background" args={['#000000']} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 6, 5]} intensity={1.1} />
        <HeadLight intensity={0.9} />
        <Cube />
        <CameraControls makeDefault minDistance={1.8} maxDistance={10} />
        <CameraRig />
      </Canvas>
      <span className="viewer-label">
        {selectedName ? `Selected: ${selectedName}` : 'Drag to rotate · scroll to zoom · click a face'}
      </span>
      <Toolbar />
    </section>
  )
}
