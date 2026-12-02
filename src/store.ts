import { create } from 'zustand'
import { getFace } from './data/faces'

/** Reads a valid face id from the URL hash (#top → "top"), or null. */
export function idFromHash(): string | null {
  const id = decodeURIComponent(window.location.hash.slice(1))
  return getFace(id) ? id : null
}

/** The one shared state every panel reads from and writes to. */
interface ExplorerState {
  selectedId: string | null
  hiddenIds: string[]
  query: string
  /** Goes up by one each time "Reset view" is pressed; the camera listens for it */
  viewResets: number
  select: (id: string) => void
  clear: () => void
  toggleHidden: (id: string) => void
  showAll: () => void
  setQuery: (query: string) => void
  resetView: () => void
}

export const useExplorer = create<ExplorerState>()((set) => ({
  // Start from the URL so /#top opens with the Top face selected
  selectedId: idFromHash(),
  hiddenIds: [],
  query: '',
  viewResets: 0,
  // Selecting a hidden face (from the list or a link) brings it back into view
  select: (id) => set((s) => ({ selectedId: id, hiddenIds: s.hiddenIds.filter((h) => h !== id) })),
  clear: () => set({ selectedId: null }),
  toggleHidden: (id) =>
    set((s) => {
      const hidden = s.hiddenIds.includes(id)
      return {
        hiddenIds: hidden ? s.hiddenIds.filter((h) => h !== id) : [...s.hiddenIds, id],
        // Hiding the selected face also deselects it
        selectedId: !hidden && s.selectedId === id ? null : s.selectedId,
      }
    }),
  showAll: () => set({ hiddenIds: [] }),
  setQuery: (query) => set({ query }),
  resetView: () => set((s) => ({ selectedId: null, viewResets: s.viewResets + 1 })),
}))
