import LegalPage from '@/components/LegalPage'
import content from '@/content/content'
import { useConsentDocument } from '@/hooks/useConsentDocument'
import { SEO } from '@/seo'

// Zásady ochrany osobních údajů = dokument souhlasu gdpr z adminu
export default function PrivacyPage() {
  const { paths } = content
  const { consent, loading } = useConsentDocument('gdpr')
  return <LegalPage path={paths.privacy} meta={SEO[paths.privacy]} consent={consent} loading={loading} />
}
