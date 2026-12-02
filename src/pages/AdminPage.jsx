import { useState } from 'react'
import { Loading } from '../components/Status'
import { useSubscription } from '../hooks/useSubscription'
import {
  approveVendor,
  subscribeToPendingVendors,
} from '../services/vendors'

export default function AdminPage() {
  const {
    data: pending,
    loading,
    error,
  } = useSubscription(subscribeToPendingVendors, [], [])

  const [message, setMessage] = useState('')
  const [busyId, setBusyId] = useState(null)

  async function handleApprove(vendor) {
    setBusyId(vendor.id)
    setMessage('')

    try {
      await approveVendor(vendor)
      setMessage(`${vendor.name} approved.`)
    } catch (err) {
      setMessage(`Could not approve: ${err.message}`)
    } finally {
      setBusyId(null)
    }
  }

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <p role="alert">{error}</p>
  }

  return (
    <section>
      <h2 className="section-title">Shop applications</h2>

      {message && <p role="status">{message}</p>}
      {pending.length === 0 && <p className="muted">No applications waiting.</p>}

      <ul className="order-list">
        {pending.map((vendor) => (
          <li key={vendor.id} className="card row">
            <p className="cart-name">
              {vendor.name} · {vendor.location}
            </p>

            <button
              type="button"
              className="btn btn-small"
              onClick={() => handleApprove(vendor)}
              disabled={busyId !== null}
            >
              {busyId === vendor.id ? 'Approving…' : 'Approve'}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}