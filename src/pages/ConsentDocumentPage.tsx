import { useParams } from 'react-router-dom'
import LegalPage from '@/components/LegalPage'
import { consentDocumentPath } from '@/api/types'
import { useConsentDocument } from '@/hooks/useConsentDocument'
import NotFoundPage from '@/pages/NotFoundPage'

// Dokument dalšího souhlasu založeného v adminu (gdpr a marketing mají vlastní stránky)
export default function ConsentDocumentPage() {
  const { code = '' } = useParams()
  const { consent, loading, error } = useConsentDocument(code)
  // Seznam se načetl, ale souhlas s tímto kódem v něm není
  if (!loading && !error && !consent) return <NotFoundPage />
  return <LegalPage path={consentDocumentPath(code)} consent={consent} loading={loading} noindex />
}
