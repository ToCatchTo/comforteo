import { Box } from '@mui/material'
import Layout from '@/components/Layout'
import PageHero from '@/components/PageHero'
import Seo from '@/components/Seo'
import content from '@/content/content'
import { SEO } from '@/seo'
import { layout } from '@/theme/layout'
import { text } from '@/theme/textStyles'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'

// Zásady ochrany osobních údajů (zástupný text do dodání finálního znění)
export default function PrivacyPage() {
  const page = content.privacy
  const meta = SEO[content.paths.privacy]
  return (
    <Layout header="light">
      <Seo path={content.paths.privacy} title={meta.title} description={meta.description} />
      <PageHero breadcrumb={page.title} title={page.title} perex={page.placeholderNote} />
      <Box sx={{ px: layout.contentGutter, maxWidth: '1000px', boxSizing: 'content-box', color: colors.blue }}>
        {page.sections.map((section) => (
          <Box component="section" key={section.heading} sx={{ mt: { xs: '40px', md: fluid(40, 64) } }}>
            <Box component="h2" sx={{ ...text.sectionTitle, m: 0 }}>
              {section.heading}
            </Box>
            {section.paragraphs.map((paragraph) => (
              <Box component="p" key={paragraph} sx={{ ...text.bodyLarge, m: 0, mt: '16px' }}>
                {paragraph}
              </Box>
            ))}
          </Box>
        ))}
      </Box>
    </Layout>
  )
}
