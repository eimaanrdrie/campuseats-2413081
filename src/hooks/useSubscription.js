import { useEffect, useState } from 'react'

export function useSubscription(subscribe, deps, initial = null) {
  const [data, setData] = useState(initial)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (deps.some((value) => value == null)) {
      return
    }

    const unsubscribe = subscribe(
      ...deps,
      (value) => {
        setData(value)
        setError(null)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )

    return unsubscribe
    // The caller supplies the arguments that determine the subscription.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subscribe, ...deps])

  return { data, loading, error }
}