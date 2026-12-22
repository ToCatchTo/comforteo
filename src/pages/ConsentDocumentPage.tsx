import { Box } from '@mui/material'
import { useParams } from 'react-router-dom'
import LegalPage from '@/components/LegalPage'
import content from '@/content/content'
import { useConsentDocument } from '@/hooks/useConsentDocument'
import NotFoundPage from '@/pages/NotFoundPage'

// Dokument dalšího souhlasu založeného v adminu (gdpr a marketing mají vlastní stránky)
export default function ConsentDocumentPage() {
  const { code = '' } = useParams()
  const { consent, loading } = useConsentDocument(code)
  if (loading) return <Box sx={{ minHeight: '100vh' }} />
  if (!consent?.documentHtml) return <NotFoundPage />
  const title = consent.documentTitle || content.form.consentDocument
  return (
    <LegalPage
      path={`${content.form.consentDocumentPath}/${encodeURIComponent(code)}`}
      meta={{ title, description: consent.label }}
      page={{ title, intro: [], sections: [] }}
      html={consent.documentHtml}
      noindex
    />
  )
}
