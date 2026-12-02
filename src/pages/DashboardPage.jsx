import { useState } from 'react'
import { Link } from 'react-router'
import MenuManager from '../components/MenuManager'
import { Loading } from '../components/Status'
import VendorOrders from '../components/VendorOrders'
import { useAuth } from '../hooks/useAuth'
import { useSubscription } from '../hooks/useSubscription'
import {
  setVendorOpen,
  subscribeToMyVendor,
} from '../services/vendors'

export default function DashboardPage() {
  const { user } = useAuth()
  const {
    data: vendor,
    loading,
    error,
  } = useSubscription(subscribeToMyVendor, [user?.uid])

  const [saveError, setSaveError] = useState('')

  async function handleOpenChange(event) {
    setSaveError('')

    try {
      await setVendorOpen(vendor.id, event.target.checked)
    } catch (err) {
      setSaveError(err.message)
    }
  }

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <p role="alert">{error}</p>
  }

  if (!vendor) {
    return (
      <p className="muted">
        You do not own a shop yet. <Link to="/become-vendor">Apply</Link>.
      </p>
    )
  }

  return (
    <section>
      <h2 className="section-title">{vendor.name} dashboard</h2>

      <label>
        <input
          type="checkbox"
          checked={Boolean(vendor.isOpen)}
          onChange={handleOpenChange}
        />{' '}
        Open now
      </label>

      {saveError && <p className="field-error" role="alert">{saveError}</p>}

      <VendorOrders ownerUid={user.uid} />
      <MenuManager vendorId={vendor.id} />
    </section>
  )
}