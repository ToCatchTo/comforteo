import Layout from '@/components/Layout'
import PageHero from '@/components/PageHero'
import Seo from '@/components/Seo'
import content from '@/content/content'
import { SEO } from '@/seo'

// Rozpracovaná stránka (kostra)
export default function AboutPage() {
  const page = content.about
  const meta = SEO[content.paths.about]
  return (
    <Layout header="light">
      <Seo path={content.paths.about} title={meta.title} description={meta.description} />
      <PageHero breadcrumb={page.breadcrumb} title={page.title} perex={page.perex} />
    </Layout>
  )
}
