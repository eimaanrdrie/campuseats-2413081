import { useState } from 'react'
import { seedDemoData } from '../services/vendors'

export default function SeedPage() {
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSeed() {
    setMessage('Seeding…')
    setBusy(true)

    try {
      const response = await fetch('/api/vendors.json')

      if (!response.ok) {
        throw new Error('Could not load vendors.json.')
      }

      const vendors = await response.json()
      await seedDemoData(vendors)
      setMessage(`Done: ${vendors.length} vendors written to Firestore.`)
    } catch (error) {
      setMessage(`Failed: ${error.message}`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="card">
      <h2 className="section-title">Seed Firestore</h2>

      <button
        type="button"
        className="btn"
        onClick={handleSeed}
        disabled={busy}
      >
        {busy ? 'Loading…' : 'Load demo data'}
      </button>

      {message && <p role="status">{message}</p>}
    </section>
  )
}