import Seo from '@/components/Seo'
import content from '@/content/content'
import { SEO } from '@/seo'

// Rozpracovaná stránka (kostra)
export default function SentPage() {
  const meta = SEO[content.paths.sent]
  return (
    <main id="main">
      <Seo path={content.paths.sent} title={meta.title} description={meta.description} noindex />
      <h1>{content.sent.titleStrong}</h1>
    </main>
  )
}
