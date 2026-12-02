import { useExplorer } from '../store'

/** Floating buttons in the viewer's corner */
export default function Toolbar() {
  const resetView = useExplorer((s) => s.resetView)
  const showAll = useExplorer((s) => s.showAll)
  const hiddenCount = useExplorer((s) => s.hiddenIds.length)

  return (
    <div className="toolbar" role="toolbar" aria-label="View controls">
      <button onClick={resetView} title="Camera back to the start angle, selection cleared">
        Reset view
      </button>
      <button onClick={showAll} disabled={hiddenCount === 0} title="Show every hidden face">
        Show all{hiddenCount > 0 ? ` (${hiddenCount})` : ''}
      </button>
    </div>
  )
}
