export type Vec3 = [number, number, number]

export interface Face {
  /** Shared key: mesh name, sidebar row, info lookup and URL hash */
  id: string
  name: string
  color: string
  /** Outward direction of the face on a unit cube */
  normal: Vec3
  description: string
  location: string
  tags: string[]
  connections: string[]
}

export interface FaceData {
  group: string
  faces: Face[]
}
