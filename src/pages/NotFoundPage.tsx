import Seo from '@/components/Seo'
import content from '@/content/content'
import { NOT_FOUND_SEO } from '@/seo'

// Rozpracovaná stránka (kostra)
export default function NotFoundPage() {
  return (
    <main id="main">
      <Seo path="/404" title={NOT_FOUND_SEO.title} description={NOT_FOUND_SEO.description} noindex />
      <h1>{content.notFound.titleStrong}</h1>
    </main>
  )
}
