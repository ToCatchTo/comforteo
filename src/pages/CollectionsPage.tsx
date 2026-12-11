import { Box } from '@mui/material'
import { endpoints } from '@/api/endpoints'
import type { Collection } from '@/api/types'
import { collectionAnchor, collectionShortTitle } from '@/api/types'
import CardImage from '@/components/CardImage'
import DataState from '@/components/DataState'
import ExpandableText from '@/components/ExpandableText'
import JsonLd from '@/components/JsonLd'
import Layout from '@/components/Layout'
import PageHero from '@/components/PageHero'
import PillButton from '@/components/PillButton'
import ResponsiveImage from '@/components/ResponsiveImage'
import Seo from '@/components/Seo'
import { CircleArrowDownIcon } from '@/components/icons/Icons'
import content from '@/content/content'
import { useFetch } from '@/hooks/useFetch'
import collectionsHero from '@/assets/images/collections_hero.webp'
import collectionsHeroMobile from '@/assets/images/collections_hero_mobile.webp'
import { SEO, breadcrumbJsonLd, collectionsJsonLd } from '@/seo'
import { fadeIn, fadeUp, hoverUnderline } from '@/theme/interactions'
import { layout } from '@/theme/layout'
import { text } from '@/theme/textStyles'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'

// Text kolekce z adminu (HTML z editoru: odstavce, tučné mezititulky, odrážky)
const richText = {
  ...text.body,
  '& p': { m: 0 },
  '& p + p, & ul + p': { mt: '25px' },
  '& strong, & b': { fontWeight: 700 },
  '& ul': { m: 0, pl: '1.1em', listStyle: 'none' },
  '& li': { position: 'relative' },
  '& li::before': { content: '"•"', position: 'absolute', left: '-1.1em' },
  '& a': { color: 'inherit', textDecoration: 'underline' },
}

// Jedna kolekce: nadpis, text a obrázek s tlačítkem na PDF
function CollectionSection({ collection, index }: { collection: Collection; index: number }) {
  const { collections } = content
  const titleId = `collection-title-${collection.id}`
  return (
    <Box
      component="section"
      id={collectionAnchor(collection)}
      aria-labelledby={titleId}
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 749px) minmax(0, 398px)' },
        gridTemplateAreas: { xs: '"title" "media" "text"', md: '"title media" "text media"' },
        gridTemplateRows: { md: 'auto 1fr' },
        justifyContent: 'space-between',
        columnGap: fluid(24, 80),
        px: layout.contentGutter,
        mt: index === 0 ? { xs: '64px', md: fluid(64, 110) } : { xs: '64px', md: fluid(64, 120) },
        scrollMarginTop: layout.anchorOffset,
      }}
    >
      <Box component="h2" id={titleId} sx={{ ...text.collectionTitle, gridArea: 'title', m: 0 }}>
        {collection.title}
      </Box>
      <Box sx={{ gridArea: 'media', position: 'relative', mt: { xs: '16px', md: 0 }, mb: { xs: '56px', md: 0 } }}>
        <CardImage src={collection.image} alt={collection.title} mobileRatio="322 / 130" placeholder={collections.imagePlaceholder} />
        {collection.pdf && (
          <PillButton
            label={collections.viewCollection}
            href={collection.pdf}
            newWindow
            srHint={collections.pdfHint}
            variant="dark"
            sx={{
              position: 'absolute',
              // Mobil: přes spodní okraj obrázku uprostřed; desktop: přes levý okraj obrázku
              left: { xs: '50%', md: `calc(-1 * ${fluid(100, 138)})` },
              top: { xs: 'auto', md: '50%' },
              bottom: { xs: '-31px', md: 'auto' },
              transform: { xs: 'translateX(-50%)', md: 'translateY(-50%)' },
              whiteSpace: 'nowrap',
            }}
          />
        )}
      </Box>
      <ExpandableText sx={{ gridArea: 'text', mt: { xs: '24px', md: fluid(24, 34) } }}>
        {/* Obsah z administrace */}
        <Box sx={richText} dangerouslySetInnerHTML={{ __html: collection.text }} />
      </ExpandableText>
    </Box>
  )
}

export default function CollectionsPage() {
  const { collections, paths } = content
  const meta = SEO[paths.collections]
  const { data, loading, error } = useFetch<Collection[]>(endpoints.collections)

  return (
    <Layout header="photo" showCta>
      <Seo path={paths.collections} title={meta.title} description={meta.description} />
      <JsonLd data={breadcrumbJsonLd(collections.breadcrumb, paths.collections)} />
      {data && data.length > 0 && <JsonLd data={collectionsJsonLd(data)} />}
      <PageHero
        variant="photo"
        breadcrumb={collections.breadcrumb}
        title={collections.title}
        perex={collections.perex}
        sx={{ minHeight: { xs: '550px', md: fluid(550, 717) }, pb: { xs: '48px', md: fluid(40, 44) }, bgcolor: colors.blue }}
        background={
          <>
            <ResponsiveImage
              src={collectionsHero}
              mobileSrc={collectionsHeroMobile}
              alt=""
              width={1920}
              height={909}
              priority
              sx={{ position: 'absolute', inset: 0, ...fadeIn(0) }}
            />
            {/* Ztmavení pro čitelnost bílého textu */}
            <Box aria-hidden="true" sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(24, 33, 72, 0.55), rgba(24, 33, 72, 0.1))' }} />
          </>
        }
      >
        {data && data.length > 0 && (
          <Box
            component="nav"
            aria-label={collections.anchorsLabel}
            sx={{ display: { xs: 'none', md: 'block' }, mt: fluid(48, 98), ...fadeUp(0.3) }}
          >
            <Box component="ul" sx={{ display: 'flex', flexWrap: 'wrap', columnGap: fluid(32, 88), rowGap: '12px', m: 0, p: 0, listStyle: 'none' }}>
              {data.map((collection) => (
                <li key={collection.id}>
                  <Box
                    component="a"
                    href={`#${collectionAnchor(collection)}`}
                    sx={{ ...text.heroText, ...hoverUnderline, display: 'inline-flex', alignItems: 'center', gap: '12px', color: colors.white }}
                  >
                    {collectionShortTitle(collection)}
                    <CircleArrowDownIcon size="25px" />
                  </Box>
                </li>
              ))}
            </Box>
          </Box>
        )}
      </PageHero>

      <Box sx={{ px: layout.contentGutter, '&:empty': { display: 'none' } }}>
        <DataState
          loading={loading}
          error={error}
          empty={!!data && data.length === 0}
          texts={{ loading: collections.loading, error: collections.error, empty: collections.empty }}
        />
      </Box>
      {data?.map((collection, index) => (
        <CollectionSection key={collection.id} collection={collection} index={index} />
      ))}
    </Layout>
  )
}
