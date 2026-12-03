import { useState } from 'react'
import { validateCheckout } from '../validation'

const MAHALLAHS = [
  'Ali',
  'Aminah',
  'Faruq',
  'Asiah',
  'Bilal',
  'Hafsa',
  'Uthman',
  'Zubair',
]

export default function CheckoutForm({
  defaultName = '',
  onPlaceOrder,
  busy = false,
}) {
  const [values, setValues] = useState({
    name: defaultName,
    mahallah: '',
    pickupTime: '',
  })

  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target

    setValues((previousValues) => ({
      ...previousValues,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const found = validateCheckout(values)
    setErrors(found)

    if (Object.keys(found).length === 0 && !busy) {
      onPlaceOrder(values)
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Checkout</h2>

      <label htmlFor="name">Name</label>
      <input
        id="name"
        name="name"
        value={values.name}
        onChange={handleChange}
      />
      {errors.name && <p className="field-error">{errors.name}</p>}

      <label htmlFor="mahallah">Mahallah</label>
      <select
        id="mahallah"
        name="mahallah"
        value={values.mahallah}
        onChange={handleChange}
      >
        <option value="">Select…</option>
        {MAHALLAHS.map((mahallah) => (
          <option key={mahallah} value={mahallah}>
            {mahallah}
          </option>
        ))}
      </select>
      {errors.mahallah && (
        <p className="field-error">{errors.mahallah}</p>
      )}

      <label htmlFor="pickupTime">Pickup time</label>
      <input
        id="pickupTime"
        name="pickupTime"
        type="time"
        value={values.pickupTime}
        onChange={handleChange}
      />
      {errors.pickupTime && (
        <p className="field-error">{errors.pickupTime}</p>
      )}

      <button className="btn" type="submit" disabled={busy}>
        {busy ? 'Placing order…' : 'Place order'}
      </button>
    </form>
  )
}