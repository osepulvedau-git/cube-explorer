import { lazy, Suspense } from 'react'
import TopBar from './components/TopBar'
import Sidebar from './components/Sidebar'
import InfoPanel from './components/InfoPanel'
import { useHashSync } from './useHashSync'

// The 3D code (three.js) is the heavy part, so it loads separately.
// The sidebar and info panel appear right away while it downloads.
const Viewer = lazy(() => import('./scene/Viewer'))

function ViewerLoading() {
  return (
    <section className="viewer" aria-label="3D viewer" aria-busy="true">
      <div className="loading">
        <div className="spinner" aria-hidden="true" />
        Loading 3D view…
      </div>
    </section>
  )
}

export default function App() {
  useHashSync()

  return (
    <>
      <TopBar />
      <main className="layout">
        <Sidebar />
        <Suspense fallback={<ViewerLoading />}>
          <Viewer />
        </Suspense>
        <InfoPanel />
      </main>
    </>
  )
}
