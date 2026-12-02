import { useParams, useSearchParams } from 'react-router'
import MenuList from '../components/MenuList'
import { ErrorMessage, Loading } from '../components/Status'
import { useAuth } from '../hooks/useAuth'
import useLocalStorage from '../hooks/useLocalStorage'
import useVendors from '../hooks/useVendors'

export default function VendorPage() {
  const { user, loading: authLoading } = useAuth()

  if (authLoading) {
    return <Loading />
  }

  return (
    <VendorMenu
      key={user?.uid ?? 'guest'}
      userId={user?.uid}
    />
  )
}

function VendorMenu({ userId }) {
  const { id } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const { vendors, loading, error, reload } = useVendors()

  const [savedCategory, setSavedCategory] = useLocalStorage(
    userId ? `ce-category-${userId}` : 'ce-category-guest',
    'All'
  )

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={reload} />
  }

  const vendor = vendors.find((currentVendor) => currentVendor.id === id)

  if (!vendor) {
    return <h2>Vendor not found</h2>
  }

  const categories = [
    'All',
    ...new Set(vendor.menu.map((item) => item.category)),
  ]

  const requestedCategory = userId
    ? savedCategory
    : searchParams.get('cat') || 'All'

  const activeCategory = categories.includes(requestedCategory)
    ? requestedCategory
    : 'All'

  function handleCategoryChange(category) {
    if (userId) {
      setSavedCategory(category)
    }

    const nextSearchParams = new URLSearchParams(searchParams)

    if (category === 'All') {
      nextSearchParams.delete('cat')
    } else {
      nextSearchParams.set('cat', category)
    }

    setSearchParams(nextSearchParams)
  }

  return (
    <section>
      <h2 className="section-title">Menu: {vendor.name}</h2>

      <MenuList
        items={vendor.menu}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />
    </section>
  )
}