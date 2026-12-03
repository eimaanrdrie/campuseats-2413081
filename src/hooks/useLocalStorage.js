import { useCallback, useEffect, useState } from 'react'

export default function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(storedValue))
    } catch {
      // The app continues to work if browser storage is unavailable.
    }
  }, [key, storedValue])

  const setValue = useCallback((value) => {
    setStoredValue(value)
  }, [])

  return [storedValue, setValue]
}