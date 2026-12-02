import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import MenuList from '../components/MenuList'
import { ErrorMessage, Loading } from '../components/Status'
import { useAuth } from '../hooks/useAuth'
import { useVendor } from '../hooks/useVendor'
import {
  saveCategory,
  subscribeToCategory,
} from '../services/vendors'

export default function VendorPage() {
  const { user, loading } = useAuth()

  if (loading) {
    return <Loading />
  }

  return <VendorMenu key={user?.uid ?? 'guest'} userId={user?.uid} />
}

function VendorMenu({ userId }) {
  const { id } = useParams()
  const [category, setCategory] = useState('All')
  const [preferenceLoading, setPreferenceLoading] = useState(Boolean(userId))
  const [preferenceError, setPreferenceError] = useState('')
  const { vendor, allItems, menu, loading, error } = useVendor(id, category)

  useEffect(() => {
    if (!userId) {
      return
    }

    return subscribeToCategory(
      userId,
      (savedCategory) => {
        setCategory(savedCategory)
        setPreferenceLoading(false)
      },
      (err) => {
        setPreferenceError(err.message)
        setPreferenceLoading(false)
      }
    )
  }, [userId])

  async function handleCategoryChange(nextCategory) {
    setCategory(nextCategory)
    setPreferenceError('')

    if (userId) {
      try {
        await saveCategory(userId, nextCategory)
      } catch (err) {
        setPreferenceError(`Could not save your category: ${err.message}`)
      }
    }
  }

  if (loading || preferenceLoading) {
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

  if (!vendor) {
    return (
      <p>
        Vendor not found. <Link to="/">Back to vendors</Link>
      </p>
    )
  }

  const categories = [
    'All',
    ...new Set(allItems.map((item) => item.category)),
  ]

  const items = menu.map((item) => ({
    ...item,
    vendorName: vendor.name,
    vendorOwnerUid: vendor.ownerUid ?? null,
  }))

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>

      {preferenceError && (
        <p className="field-error" role="alert">{preferenceError}</p>
      )}

      <MenuList
        items={items}
        categories={categories}
        activeCategory={category}
        onCategoryChange={handleCategoryChange}
      />
    </section>
  )
}