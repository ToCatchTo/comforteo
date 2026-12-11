import { useEffect, useState } from 'react'
import { apiGet } from '@/api/client'

interface FetchState<T> {
  data: T | null
  loading: boolean
  error: Error | null
}

interface FetchResult<T> {
  // Cesta, ke které výsledek patří
  path: string | null
  data: T | null
  error: Error | null
}

// Jednotný hook pro načítání dat z API
export function useFetch<T>(path: string | null): FetchState<T> {
  const [result, setResult] = useState<FetchResult<T>>({ path: null, data: null, error: null })

  useEffect(() => {
    if (!path) return
    const controller = new AbortController()
    apiGet<T>(path, controller.signal)
      .then((data) => setResult({ path, data, error: null }))
      .catch((error: Error) => {
        if (error.name !== 'AbortError') setResult({ path, data: null, error })
      })
    return () => controller.abort()
  }, [path])

  // Výsledek k jiné cestě znamená, že se načítá
  const current = result.path === path
  return {
    data: current ? result.data : null,
    loading: !!path && !current,
    error: current ? result.error : null,
  }
}

export default useFetch
