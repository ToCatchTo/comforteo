import LegalPage from '@/components/LegalPage'
import content from '@/content/content'
import { useConsentDocument } from '@/hooks/useConsentDocument'
import { SEO } from '@/seo'

// Zásady ochrany osobních údajů (text z adminu, pokud ho klient vyplnil, jinak stálý text)
export default function PrivacyPage() {
  const { paths, privacy } = content
  const { consent } = useConsentDocument('gdpr')
  return <LegalPage path={paths.privacy} meta={SEO[paths.privacy]} page={privacy} html={consent?.documentHtml} />
}
