import Layout from '@/components/Layout'
import PageHero from '@/components/PageHero'
import Seo from '@/components/Seo'
import content from '@/content/content'
import { SEO } from '@/seo'

// Rozpracovaná stránka (kostra)
export default function ReferencesPage() {
  const page = content.references
  const meta = SEO[content.paths.references]
  return (
    <Layout header="light">
      <Seo path={content.paths.references} title={meta.title} description={meta.description} />
      <PageHero breadcrumb={page.breadcrumb} title={page.title} perex={page.perex} />
    </Layout>
  )
}
