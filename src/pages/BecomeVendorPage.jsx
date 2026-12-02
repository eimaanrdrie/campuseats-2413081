import { useState } from 'react'
import { Link } from 'react-router'
import { Loading } from '../components/Status'
import { useAuth } from '../hooks/useAuth'
import { useSubscription } from '../hooks/useSubscription'
import {
  applyAsVendor,
  subscribeToMyVendor,
} from '../services/vendors'

export default function BecomeVendorPage() {
  const { user } = useAuth()
  const {
    data: myVendor,
    loading,
    error: subscriptionError,
  } = useSubscription(subscribeToMyVendor, [user?.uid])

  const [values, setValues] = useState({
    name: '',
    location: '',
    openHours: '',
  })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (Object.values(values).some((value) => value.trim() === '')) {
      setError('Fill in all three fields.')
      return
    }

    setBusy(true)

    try {
      await applyAsVendor(user, {
        name: values.name.trim(),
        location: values.location.trim(),
        openHours: values.openHours.trim(),
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  if (loading) {
    return <Loading />
  }

  if (subscriptionError) {
    return <p role="alert">{subscriptionError}</p>
  }

  if (myVendor) {
    return myVendor.approved
      ? <p>Approved. Go to your <Link to="/dashboard">dashboard</Link>.</p>
      : <p className="muted">Your application is waiting for an admin.</p>
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Open a shop on CampusEats</h2>

      <label htmlFor="name">Shop name</label>
      <input id="name" name="name" value={values.name} onChange={handleChange} />

      <label htmlFor="location">Location</label>
      <input
        id="location"
        name="location"
        value={values.location}
        onChange={handleChange}
      />

      <label htmlFor="openHours">Opening hours</label>
      <input
        id="openHours"
        name="openHours"
        value={values.openHours}
        onChange={handleChange}
      />

      {error && <p className="field-error" role="alert">{error}</p>}

      <button type="submit" className="btn" disabled={busy}>
        {busy ? 'Submitting…' : 'Apply'}
      </button>
    </form>
  )
}