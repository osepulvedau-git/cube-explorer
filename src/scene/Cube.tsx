import { Edges } from '@react-three/drei'
import { faces } from '../data/faces'
import FacePlane from './FacePlane'

/** Maps faces.json to six FacePlanes, plus a thin outline box for clean edges. */
export default function Cube() {
  return (
    <group>
      {faces.map((face) => (
        <FacePlane key={face.id} face={face} />
      ))}
      {/* Invisible box used only to draw the cube's outline */}
      <mesh raycast={() => null}>
        <boxGeometry args={[1.001, 1.001, 1.001]} />
        <meshBasicMaterial visible={false} />
        <Edges color="#0b0d10" lineWidth={2} />
      </mesh>
    </group>
  )
}
