import { getFace, group } from '../data/faces'
import { useExplorer } from '../store'

export default function InfoPanel() {
  const selectedId = useExplorer((s) => s.selectedId)
  const select = useExplorer((s) => s.select)
  const clear = useExplorer((s) => s.clear)
  const face = getFace(selectedId)

  if (!face) {
    return (
      <aside className="info" aria-label="Face details">
        <div className="placeholder">Click a face or pick one from the list</div>
      </aside>
    )
  }

  return (
    <aside className="info" aria-label="Face details">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <button className="crumb-link" onClick={clear}>{group}</button>
        <span aria-hidden="true">/</span>
        <span>Faces</span>
        <span aria-hidden="true">/</span>
        <span className="crumb-current">{face.name}</span>
      </nav>

      <h1 className="info-title">
        <span className="title-dot" style={{ background: face.color }} />
        {face.name}
      </h1>

      <section className="info-section">
        <h2 className="section-title">Description</h2>
        <p>{face.description}</p>
      </section>

      <section className="info-section">
        <h2 className="section-title">Tags</h2>
        <ul className="pills">
          {face.tags.map((tag) => (
            <li key={tag} className="pill" style={{ borderColor: face.color, color: face.color }}>
              {tag}
            </li>
          ))}
        </ul>
      </section>

      <section className="info-section">
        <h2 className="section-title">Location</h2>
        <p>{face.location}</p>
      </section>

      <section className="info-section">
        <h2 className="section-title">Connections</h2>
        <ul className="connections">
          {face.connections.map((id) => {
            const target = getFace(id)
            if (!target) return null
            return (
              <li key={id}>
                <button className="connection" onClick={() => select(id)}>
                  <span className="color-bar" style={{ background: target.color }} />
                  {target.name}
                  <span className="arrow" aria-hidden="true">→</span>
                </button>
              </li>
            )
          })}
        </ul>
      </section>
    </aside>
  )
}
