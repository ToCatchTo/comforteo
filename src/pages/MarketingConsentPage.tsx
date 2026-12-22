import LegalPage from '@/components/LegalPage'
import content from '@/content/content'

// Souhlas se zasíláním obchodních sdělení (odkaz z nepovinného políčka ve formuláři)
export default function MarketingConsentPage() {
  return <LegalPage path={content.paths.marketingConsent} page={content.marketingConsent} />
}
