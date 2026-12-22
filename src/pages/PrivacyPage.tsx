import LegalPage from '@/components/LegalPage'
import content from '@/content/content'

// Zásady ochrany osobních údajů
export default function PrivacyPage() {
  return <LegalPage path={content.paths.privacy} page={content.privacy} />
}
