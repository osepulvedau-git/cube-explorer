import data from './faces.json'
import type { Face, FaceData } from '../types'

/** All face content, loaded once from faces.json */
export const { group, faces } = data as FaceData

const byId = new Map(faces.map((f) => [f.id, f]))

export function getFace(id: string | null): Face | undefined {
  return id ? byId.get(id) : undefined
}
