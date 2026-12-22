import LegalPage from '@/components/LegalPage'
import content from '@/content/content'
import { useConsentDocument } from '@/hooks/useConsentDocument'
import { SEO } from '@/seo'

// Souhlas se zasíláním obchodních sdělení (odkaz z nepovinného políčka ve formuláři; text z adminu, jinak stálý)
export default function MarketingConsentPage() {
  const { paths, marketingConsent } = content
  const { consent } = useConsentDocument('marketing')
  return <LegalPage path={paths.marketingConsent} meta={SEO[paths.marketingConsent]} page={marketingConsent} html={consent?.documentHtml} />
}
