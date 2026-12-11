import Seo from '@/components/Seo'
import StatusScreen from '@/components/StatusScreen'
import content from '@/content/content'
import { NOT_FOUND_SEO } from '@/seo'

// Neexistující stránka
export default function NotFoundPage() {
  const { notFound } = content
  return (
    <>
      <Seo path="/404" title={NOT_FOUND_SEO.title} description={NOT_FOUND_SEO.description} noindex />
      <StatusScreen titleStrong={notFound.titleStrong} titleRest={notFound.titleRest} button={notFound.backHome} />
    </>
  )
}
