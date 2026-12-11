import { Navigate, useLocation } from 'react-router-dom'
import Seo from '@/components/Seo'
import StatusScreen from '@/components/StatusScreen'
import content from '@/content/content'
import { SEO } from '@/seo'

// Poděkování po odeslání formuláře; bez odeslání vrací na Kontakt
export default function SentPage() {
  const { paths, sent } = content
  const location = useLocation()
  const meta = SEO[paths.sent]
  if (!(location.state as { sent?: boolean } | null)?.sent) return <Navigate to={paths.contact} replace />
  return (
    <>
      <Seo path={paths.sent} title={meta.title} description={meta.description} noindex />
      <StatusScreen titleStrong={sent.titleStrong} titleRest={sent.titleRest} button={sent.backHome} />
    </>
  )
}
