import Layout from '@/components/Layout'
import PageHero from '@/components/PageHero'
import Seo from '@/components/Seo'
import content from '@/content/content'
import { SEO } from '@/seo'

// Rozpracovaná stránka (kostra)
export default function PrivacyPage() {
  const page = content.privacy
  const meta = SEO[content.paths.privacy]
  return (
    <Layout header="light">
      <Seo path={content.paths.privacy} title={meta.title} description={meta.description} />
      <PageHero breadcrumb={page.title} title={page.title} perex={page.placeholderNote} />
    </Layout>
  )
}
