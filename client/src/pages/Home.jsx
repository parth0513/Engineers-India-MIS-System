import { useEffect, useState } from 'react'
import { fetchHealth } from '../services/misService'

export default function Home() {
  const [loading, setLoading] = useState(true)
  const [health, setHealth] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    fetchHealth()
      .then((data) => {
        if (!isMounted) return
        setHealth(data)
        setError(null)
      })
      .catch((e) => {
        if (!isMounted) return
        setError(e?.message || 'Request failed')
        setHealth(null)
      })
      .finally(() => {
        if (!isMounted) return
        setLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <main className="card">
      <h2 style={{ marginTop: 0 }}>Home</h2>

      {loading && <div>Loading health...</div>}

      {!loading && error && (
        <div style={{ color: '#b91c1c' }}>
          Backend not reachable: <span>{error}</span>
        </div>
      )}

      {!loading && !error && health && (
        <div>
          <div>
            <strong>Status:</strong> {health.status}
          </div>
          <div>
            <strong>Mongo:</strong> {String(health.mongo?.connected)}
          </div>
          <div>
            <strong>Example count:</strong> {health.exampleCount}
          </div>
        </div>
      )}
    </main>
  )
}

