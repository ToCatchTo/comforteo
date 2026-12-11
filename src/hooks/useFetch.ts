import { useEffect, useState } from 'react'
import { apiGet } from '@/api/client'

interface FetchState<T> {
  data: T | null
  loading: boolean
  error: Error | null
}

// Jednotný hook pro načítání dat z API
export function useFetch<T>(path: string | null): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>({ data: null, loading: !!path, error: null })

  useEffect(() => {
    if (!path) return
    const controller = new AbortController()
    setState((prev) => ({ ...prev, loading: true, error: null }))

    apiGet<T>(path, controller.signal)
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((error: Error) => {
        if (error.name !== 'AbortError') setState({ data: null, loading: false, error })
      })

    return () => controller.abort()
  }, [path])

  return state
}

export default useFetch
