import { useState, type KeyboardEvent } from 'react'
import { faces, group } from '../data/faces'
import { useExplorer } from '../store'

function EyeIcon({ open }: { open: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
      {!open && <line x1="3" y1="3" x2="21" y2="21" />}
    </svg>
  )
}

/** Up/Down (and Home/End) move focus between face rows; Enter or Space selects the focused one. */
function onListKeyDown(e: KeyboardEvent<HTMLUListElement>) {
  const rows = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('.face-select')]
  // Work out the current row even when focus is on that row's eye button
  const currentRow = (document.activeElement as HTMLElement | null)?.closest('.face-row')
  const i = rows.findIndex((r) => r.closest('.face-row') === currentRow)
  const next =
    e.key === 'ArrowDown' ? Math.min(i + 1, rows.length - 1)
    : e.key === 'ArrowUp' ? Math.max(i - 1, 0)
    : e.key === 'Home' ? 0
    : e.key === 'End' ? rows.length - 1
    : null
  if (next === null || rows.length === 0) return
  e.preventDefault()
  rows[next].focus()
}

export default function Sidebar() {
  const selectedId = useExplorer((s) => s.selectedId)
  const hiddenIds = useExplorer((s) => s.hiddenIds)
  const query = useExplorer((s) => s.query)
  const select = useExplorer((s) => s.select)
  const toggleHidden = useExplorer((s) => s.toggleHidden)
  const [open, setOpen] = useState(true)

  const q = query.trim().toLowerCase()
  const visibleFaces = q ? faces.filter((f) => f.name.toLowerCase().includes(q)) : faces

  return (
    <aside className="sidebar" aria-label="Cube faces">
      <h2 className="section-title">Regions</h2>

      <button
        className="group-header"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={`chevron ${open ? 'open' : ''}`} aria-hidden="true">›</span>
        <span className="group-name">{group}</span>
        <span className="badge">{q ? `${visibleFaces.length}/${faces.length}` : faces.length}</span>
      </button>

      {open && (
        <ul className="face-list" onKeyDown={onListKeyDown}>
          {visibleFaces.map((face) => {
            const hidden = hiddenIds.includes(face.id)
            const active = selectedId === face.id
            return (
              <li
                key={face.id}
                className={`face-row ${active ? 'active' : ''} ${hidden ? 'is-hidden' : ''}`}
              >
                <button
                  className="face-select"
                  onClick={() => select(face.id)}
                  aria-current={active ? 'true' : undefined}
                >
                  <span className="color-bar" style={{ background: face.color }} />
                  <span className="face-name">{face.name}</span>
                </button>
                <button
                  className="eye"
                  onClick={() => toggleHidden(face.id)}
                  aria-label={hidden ? `Show ${face.name}` : `Hide ${face.name}`}
                  title={hidden ? 'Show' : 'Hide'}
                >
                  <EyeIcon open={!hidden} />
                </button>
              </li>
            )
          })}
          {visibleFaces.length === 0 && (
            <li className="no-results">No face matches “{query}”</li>
          )}
        </ul>
      )}
    </aside>
  )
}
