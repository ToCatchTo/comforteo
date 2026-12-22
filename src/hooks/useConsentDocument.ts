import { endpoints } from '@/api/endpoints'
import type { Consent } from '@/api/types'
import { useFetch } from '@/hooks/useFetch'

// Souhlas z adminu podle kódu (dokument pro textovou stránku)
export function useConsentDocument(code: string) {
  const { data, loading, error } = useFetch<Consent[]>(endpoints.consents)
  const consent = Array.isArray(data) ? data.find((item) => item.code === code) : undefined
  return { consent: consent ?? null, loading, error }
}
