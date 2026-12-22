import { endpoints } from '@/api/endpoints'
import type { Consent } from '@/api/types'
import { useFetch } from '@/hooks/useFetch'

// Souhlas z adminu podle kódu (dokument pro textovou stránku)
export function useConsentDocument(code: string) {
  const { data, loading } = useFetch<Consent[]>(endpoints.consents)
  return { consent: data?.find((item) => item.code === code) ?? null, loading }
}
