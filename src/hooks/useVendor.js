import { useEffect, useState } from 'react'
import {
  subscribeToMenu,
  subscribeToVendor,
} from '../services/vendors'

export function useVendor(vendorId, category) {
  const [vendor, setVendor] = useState(undefined)
  const [allItems, setAllItems] = useState(null)
  const [menu, setMenu] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    const stopVendor = subscribeToVendor(
      vendorId,
      setVendor,
      (err) => setError(err.message)
    )

    const stopAllItems = subscribeToMenu(
      vendorId,
      'All',
      setAllItems,
      (err) => setError(err.message)
    )

    return () => {
      stopVendor()
      stopAllItems()
    }
  }, [vendorId])

  useEffect(() => {
    const stopMenu = subscribeToMenu(
      vendorId,
      category,
      setMenu,
      (err) => setError(err.message)
    )

    return stopMenu
  }, [vendorId, category])

  return {
    vendor,
    allItems: allItems ?? [],
    menu: menu ?? [],
    loading: (vendor === undefined || allItems === null || menu === null) && !error,
    error,
  }
}