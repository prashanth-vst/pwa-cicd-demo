import { useEffect, useState } from 'react'
import './App.css'

const initialRelease = {
  application: 'ReleaseTrack',
  version: '1.0.0',
  releaseNumber: 1,
  environment: 'Development',
  status: 'Healthy',
  deploymentTime: '2026-12-22T12:00:00+05:30',
  releaseNotes: ['Initial ReleaseTrack deployment.'],
}

function App() {
  const [release, setRelease] = useState(initialRelease)
  const [loading, setLoading] = useState(true)
  const [lastChecked, setLastChecked] = useState(new Date())

  useEffect(() => {
    async function loadRelease() {
      try {
        const response = await fetch(`/release.json?t=${Date.now()}`, {
          cache: 'no-store',
        })

        if (!response.ok) {
          throw new Error('Unable to retrieve release information')
        }

        const data = await response.json()
        setRelease(data)
        setLastChecked(new Date())
      } catch (error) {
        console.error('Release information error:', error)
      } finally {
        setLoading(false)
      }
    }

    loadRelease()
  }, [])

  const formattedDeployment = new Date(
    release.deploymentTime,
  ).toLocaleString()

  return (
    <div className="dashboard">
      <header className="topbar">
        <div className="brand">
          <img src="/icons/releasetrack-192.svg" alt="ReleaseTrack logo" />
          <div>
            <h1>ReleaseTrack</h1>
            <span>Release Management Platform</span>
          </div>
        </div>

        <div className="connection">
          <span className="status-dot" />
          Application Online
        </div>
      </header>

      <main>
        <section className="welcome">
          <div>
            <p className="eyebrow">DEPLOYMENT OVERVIEW</p>
            <h2>Release Dashboard</h2>
            <p>Monitor application releases and deployment health.</p>
          </div>

          <div className="release-badge">
            <span>Current release</span>
            <strong>v{release.version}</strong>
          </div>
        </section>

        <section className="metrics">
          <article className="metric-card">
            <span className="metric-label">Application version</span>
            <strong>v{release.version}</strong>
            <span className="metric-detail">Latest deployed version</span>
          </article>

          <article className="metric-card">
            <span className="metric-label">Release number</span>
            <strong>#{release.releaseNumber}</strong>
            <span className="metric-detail">Deployment sequence</span>
          </article>

          <article className="metric-card">
            <span className="metric-label">Environment</span>
            <strong>{release.environment}</strong>
            <span className="metric-detail">Deployment target</span>
          </article>

          <article className="metric-card">
            <span className="metric-label">Application health</span>
            <strong className="healthy">{release.status}</strong>
            <span className="metric-detail">Release status</span>
          </article>
        </section>

        <section className="content-grid">
          <article className="panel release-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">RELEASE INFORMATION</p>
                <h3>Latest deployment</h3>
              </div>
              <span className="success-tag">Successful</span>
            </div>

            <div className="detail-row">
              <span>Application</span>
              <strong>{release.application}</strong>
            </div>

            <div className="detail-row">
              <span>Version</span>
              <strong>v{release.version}</strong>
            </div>

            <div className="detail-row">
              <span>Release number</span>
              <strong>#{release.releaseNumber}</strong>
            </div>

            <div className="detail-row">
              <span>Deployment environment</span>
              <strong>{release.environment}</strong>
            </div>

            <div className="detail-row">
              <span>Deployment timestamp</span>
              <strong>{formattedDeployment}</strong>
            </div>
          </article>

          <article className="panel notes-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">WHAT'S NEW</p>
                <h3>Release notes</h3>
              </div>
              <span className="version-tag">v{release.version}</span>
            </div>

            <ul className="release-notes">
              {release.releaseNotes.map((note, index) => (
                <li key={index}>
                  <span className="note-check">✓</span>
                  {note}
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section className="panel pipeline-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">DELIVERY PIPELINE</p>
              <h3>Release lifecycle</h3>
            </div>
            <span className="success-tag">Baseline release</span>
          </div>

          <div className="pipeline">
            {['GitHub', 'Jenkins CI', 'Build', 'Deploy', 'Live PWA'].map(
              (stage, index) => (
                <div className="pipeline-stage" key={stage}>
                  <span className="stage-number">{index + 1}</span>
                  <strong>{stage}</strong>
                  {index < 4 && <span className="stage-arrow">→</span>}
                </div>
              ),
            )}
          </div>
        </section>

        <footer>
          <span>
            {loading
              ? 'Loading release information...'
              : 'Release information loaded'}
          </span>
          <span>Last checked: {lastChecked.toLocaleTimeString()}</span>
          <span>ReleaseTrack PWA CI/CD Demo</span>
        </footer>
      </main>
    </div>
  )
}

export default App
