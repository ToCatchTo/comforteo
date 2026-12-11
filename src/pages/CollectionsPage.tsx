import Layout from '@/components/Layout'
import PageHero from '@/components/PageHero'
import Seo from '@/components/Seo'
import content from '@/content/content'
import { SEO } from '@/seo'

// Rozpracovaná stránka (kostra)
export default function CollectionsPage() {
  const page = content.collections
  const meta = SEO[content.paths.collections]
  return (
    <Layout header="photo">
      <Seo path={content.paths.collections} title={meta.title} description={meta.description} />
      <PageHero breadcrumb={page.breadcrumb} title={page.title} perex={page.perex} />
    </Layout>
  )
}
