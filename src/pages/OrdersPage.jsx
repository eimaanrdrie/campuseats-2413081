import OrderActions from '../components/OrderActions'
import OrderStatus from '../components/OrderStatus'
import { ErrorMessage, Loading } from '../components/Status'
import { useMyOrders } from '../hooks/useMyOrders'

export default function OrdersPage() {
  const { orders, loading, error } = useMyOrders()

  if (loading) {
    return <Loading />
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={() => window.location.reload()}
      />
    )
  }

  if (orders.length === 0) {
    return (
      <section className="card">
        <h2 className="section-title">Your Orders</h2>
        <p>You have not placed any orders yet.</p>
      </section>
    )
  }

  return (
    <section>
      <h2 className="section-title">Your Orders</h2>

      <ul className="order-list">
        {orders.map((order) => (
          <li key={order.id} className="card">
            <p className="cart-name">
              {order.vendorName} · pickup {order.pickupTime}
            </p>

            <p className="muted">
              {order.items.map((item) => `${item.qty}× ${item.name}`).join(', ')}
            </p>

            <p className="muted">
              Placed{' '}
              {order.createdAt
                ? order.createdAt.toDate().toLocaleString('en-MY')
                : 'just now'}
            </p>

            <p className="price">RM {order.total.toFixed(2)}</p>

            <OrderStatus status={order.status} />

            {order.status === 'Received' && (
              <OrderActions order={order} />
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}