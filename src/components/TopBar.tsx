import { useEffect, useRef } from 'react'
import { useExplorer } from '../store'

export default function TopBar() {
  const query = useExplorer((s) => s.query)
  const setQuery = useExplorer((s) => s.setQuery)
  const inputRef = useRef<HTMLInputElement>(null)

  // Press "/" anywhere (except while typing in a field) to jump to search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      const typing = target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
      if (e.key === '/' && !typing) {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="topbar">
      <div className="brand">Cube Explorer</div>
      <div className="search-wrap">
        <input
          ref={inputRef}
          className="search"
          type="search"
          placeholder="Find any face"
          aria-label="Find any face"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setQuery('')
              e.currentTarget.blur()
            }
          }}
        />
        <kbd className="kbd-hint" aria-hidden="true">/</kbd>
      </div>
    </header>
  )
}
