import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription'
import {
  addMenuItem,
  deleteMenuItem,
  setItemAvailable,
  subscribeToMenu,
} from '../services/vendors'

const EMPTY = {
  name: '',
  description: '',
  price: '',
  category: '',
  photoUrl: '',
}

export default function MenuManager({ vendorId }) {
  const {
    data: menu,
    loading,
    error: subscriptionError,
  } = useSubscription(subscribeToMenu, [vendorId, 'All'], [])

  const [values, setValues] = useState(EMPTY)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
  }

  async function handleAdd(event) {
    event.preventDefault()
    const price = Number(values.price)

    if (!values.name.trim() || !values.category.trim() || !(price > 0)) {
      setError('Enter a name, category and price above 0.')
      return
    }

    setError('')
    setBusy(true)

    try {
      await addMenuItem(vendorId, {
        ...values,
        name: values.name.trim(),
        category: values.category.trim(),
        price,
      })
      setValues(EMPTY)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function handleAvailability(item, available) {
    setError('')

    try {
      await setItemAvailable(vendorId, item.id, available)
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(item) {
    if (!window.confirm(`Delete ${item.name}?`)) {
      return
    }

    setError('')

    try {
      await deleteMenuItem(vendorId, item.id)
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) {
    return <p>Loading menu…</p>
  }

  if (subscriptionError) {
    return <p role="alert">{subscriptionError}</p>
  }

  return (
    <div className="dash-grid">
      <ul className="card cart-list">
        {menu.map((item) => (
          <li key={item.id} className="cart-line">
            <p className="cart-name">
              {item.name} · {item.category} · RM {Number(item.price).toFixed(2)}
            </p>

            <label>
              <input
                type="checkbox"
                checked={item.available !== false}
                onChange={(event) => handleAvailability(item, event.target.checked)}
              />{' '}
              Available
            </label>

            <button
              type="button"
              className="link danger"
              onClick={() => handleDelete(item)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>

        <label htmlFor="item-name">Name</label>
        <input
          id="item-name"
          name="name"
          value={values.name}
          onChange={handleChange}
        />

        <label htmlFor="item-description">Description</label>
        <input
          id="item-description"
          name="description"
          value={values.description}
          onChange={handleChange}
        />

        <label htmlFor="item-price">Price</label>
        <input
          id="item-price"
          name="price"
          type="number"
          min="0.01"
          step="0.01"
          value={values.price}
          onChange={handleChange}
        />

        <label htmlFor="item-category">Category</label>
        <input
          id="item-category"
          name="category"
          value={values.category}
          onChange={handleChange}
        />

        <label htmlFor="item-photo">Photo link (optional)</label>
        <input
          id="item-photo"
          name="photoUrl"
          type="url"
          value={values.photoUrl}
          onChange={handleChange}
        />

        {error && <p className="field-error" role="alert">{error}</p>}

        <button type="submit" className="btn" disabled={busy}>
          {busy ? 'Adding…' : 'Add item'}
        </button>
      </form>
    </div>
  )
}