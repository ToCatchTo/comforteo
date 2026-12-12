import { Box } from '@mui/material'
import { endpoints } from '@/api/endpoints'
import type { Reference } from '@/api/types'
import CardImage from '@/components/CardImage'
import DataState from '@/components/DataState'
import JsonLd from '@/components/JsonLd'
import Layout from '@/components/Layout'
import PageHero from '@/components/PageHero'
import RevealOnScroll from '@/components/RevealOnScroll'
import Seo from '@/components/Seo'
import content from '@/content/content'
import { useFetch } from '@/hooks/useFetch'
import { SEO, breadcrumbJsonLd, referencesJsonLd } from '@/seo'
import { layout } from '@/theme/layout'
import { text, visuallyHidden } from '@/theme/textStyles'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'

// Karta reference: fotka a název, volitelně odkaz na web reference
function ReferenceCard({ reference }: { reference: Reference }) {
  const { references } = content
  const card = (
    <>
      <CardImage src={reference.photo} alt="" mobileRatio="322 / 214" radius="43px" />
      <Box component="h3" sx={{ ...text.referenceTitle, m: 0, mt: { xs: '27px', md: fluid(27, 30) }, mx: 'auto', maxWidth: '330px', textAlign: 'center' }}>
        {reference.name}
        {reference.url && (
          <Box component="span" sx={visuallyHidden}>
            {` ${references.newWindow}`}
          </Box>
        )}
      </Box>
    </>
  )

  if (!reference.url) return <Box>{card}</Box>
  return (
    <Box
      component="a"
      href={reference.url}
      target="_blank"
      rel="noopener noreferrer"
      sx={{
        display: 'block',
        color: colors.blue,
        textDecoration: 'none',
      }}
    >
      {card}
    </Box>
  )
}

export default function ReferencesPage() {
  const { references, paths } = content
  const meta = SEO[paths.references]
  const { data, loading, error } = useFetch<Reference[]>(endpoints.references)

  return (
    <Layout header="light" showCta ctaTop={[126, 184]}>
      <Seo path={paths.references} title={meta.title} description={meta.description} />
      <JsonLd data={breadcrumbJsonLd(references.breadcrumb, paths.references)} />
      {data && data.length > 0 && <JsonLd data={referencesJsonLd(data)} />}
      <PageHero breadcrumb={references.breadcrumb} title={references.title} perex={references.perex} />

      <Box component="section" aria-labelledby="references-list" sx={{ px: layout.pageGutter, mt: { xs: '81px', md: fluid(81, 101) } }}>
        <Box component="h2" id="references-list" sx={visuallyHidden}>
          {references.listHeading}
        </Box>
        <DataState
          loading={loading}
          error={error}
          empty={!!data && data.length === 0}
          texts={{ loading: references.loading, error: references.error, empty: references.empty }}
        />
        {data && data.length > 0 && (
          <Box
            component="ul"
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))' },
              columnGap: layout.cardGap,
              rowGap: { xs: '39px', md: fluid(39, 35) },
              m: 0,
              p: 0,
              listStyle: 'none',
              '& h3': { textUnderlineOffset: '5px' },
              // Přiblížení fotky a podtržení názvu při najetí myší (u všech referencí, i bez odkazu)
              '@media (hover: hover)': { '& li:hover .card-image': { transform: 'scale(1.05)' }, '& li:hover h3': { textDecoration: 'underline' } },
            }}
          >
            {data.map((reference, index) => (
              <RevealOnScroll key={reference.id} component="li" delay={(index % 4) * 0.08}>
                <ReferenceCard reference={reference} />
              </RevealOnScroll>
            ))}
          </Box>
        )}
      </Box>
    </Layout>
  )
}
