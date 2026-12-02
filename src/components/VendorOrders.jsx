import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription'
import {
  STATUSES,
  subscribeToVendorOrders,
  updateOrderStatus,
} from '../services/orders'

export default function VendorOrders({ ownerUid }) {
  const {
    data: orders,
    loading,
    error,
  } = useSubscription(subscribeToVendorOrders, [ownerUid], [])

  const [actionError, setActionError] = useState('')

  async function handleStatus(orderId, status) {
    setActionError('')

    try {
      await updateOrderStatus(orderId, status)
    } catch (err) {
      setActionError(err.message)
    }
  }

  if (loading) {
    return <p>Loading orders…</p>
  }

  if (error) {
    return <p role="alert">{error}</p>
  }

  const active = orders.filter((order) => order.status !== 'Collected')

  return (
    <div className="card">
      <h3>Incoming orders ({active.length})</h3>

      {actionError && <p className="field-error" role="alert">{actionError}</p>}

      <ul className="cart-list">
        {active.map((order) => {
          const next = STATUSES[STATUSES.indexOf(order.status) + 1]

          return (
            <li key={order.id} className="cart-line">
              <p className="cart-name">
                {order.studentName} · {order.pickupTime}
              </p>

              <p className="muted">
                {order.items.map((item) => `${item.qty}× ${item.name}`).join(', ')}
              </p>

              <p className="tag">{order.status}</p>

              {next && (
                <button
                  type="button"
                  className="btn btn-small"
                  onClick={() => handleStatus(order.id, next)}
                >
                  Mark {next}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}