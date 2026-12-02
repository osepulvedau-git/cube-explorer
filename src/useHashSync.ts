import { useEffect } from 'react'
import { idFromHash, useExplorer } from './store'

/**
 * Keeps the selection and the URL hash in step, both ways:
 * - selecting a face writes #<id> (a new history entry, so Back/Forward work)
 * - Back/Forward or editing the URL selects the face named in the hash
 */
export function useHashSync() {
  const selectedId = useExplorer((s) => s.selectedId)

  // Store → URL. Only write when it differs, so the two never loop.
  useEffect(() => {
    if (idFromHash() === selectedId) return
    const { pathname, search } = window.location
    history.pushState(null, '', selectedId ? `#${selectedId}` : pathname + search)
  }, [selectedId])

  // URL → store
  useEffect(() => {
    const onUrlChange = () => {
      const id = idFromHash()
      const { selectedId: current, select, clear } = useExplorer.getState()
      if (id === current) return
      if (id) select(id)
      else clear()
    }
    window.addEventListener('popstate', onUrlChange)
    window.addEventListener('hashchange', onUrlChange)
    return () => {
      window.removeEventListener('popstate', onUrlChange)
      window.removeEventListener('hashchange', onUrlChange)
    }
  }, [])
}
