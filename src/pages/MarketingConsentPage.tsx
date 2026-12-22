import LegalPage from '@/components/LegalPage'
import content from '@/content/content'
import { useConsentDocument } from '@/hooks/useConsentDocument'
import { SEO } from '@/seo'

// Souhlas se zasíláním obchodních sdělení = dokument souhlasu marketing z adminu
export default function MarketingConsentPage() {
  const { paths } = content
  const { consent, loading } = useConsentDocument('marketing')
  return <LegalPage path={paths.marketingConsent} meta={SEO[paths.marketingConsent]} consent={consent} loading={loading} />
}
