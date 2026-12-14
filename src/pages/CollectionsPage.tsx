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
import { hoverUnderline } from '@/theme/interactions'
import { layout } from '@/theme/layout'
import { desktopLineBreaks, text } from '@/theme/textStyles'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'
import { nbsp } from '@/utils/typography'

// Text kolekce z adminu (HTML z editoru: odstavce, tučné mezititulky, odrážky)
const richText = {
  ...text.body,
  '& p': { m: 0 },
  '& p + p, & ul + p': { mt: '25px' },
  '& strong, & b': { fontWeight: 700 },
  // Odrážky: na mobilu bez předsazení (pokračování řádku pod odrážkou), na desktopu předsazené
  '& ul': { m: 0, pl: { xs: 0, md: '1.1em' }, listStyle: 'none' },
  '& li': { position: 'relative' },
  '& li::before': { content: { xs: '"•\\00a0"', md: '"•"' }, position: { xs: 'static', md: 'absolute' }, left: '-1.1em' },
  '& a': { color: 'inherit', textDecoration: 'underline' },
}

// Kolekce jsou ve dvou sloupcích (text | obrázek) až nad 1100 px, do té šířky pod sebou jako na mobilu
const TWO_COLUMNS = '@media (min-width: 1101px)'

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
        gridTemplateColumns: '1fr',
        gridTemplateAreas: '"title" "media" "text"',
        justifyContent: 'space-between',
        px: layout.contentGutter,
        mt: index === 0 ? { xs: '64px', md: fluid(64, 114) } : { xs: '64px', md: fluid(64, 134) },
        scrollMarginTop: layout.anchorOffset,
        [TWO_COLUMNS]: {
          gridTemplateColumns: 'minmax(0, 749px) minmax(0, 398px)',
          gridTemplateAreas: '"title media" "text media"',
          gridTemplateRows: 'auto 1fr',
          // Mezera mezi sloupci aspoň o 24 px větší než přesah tlačítka „Prohlédnout kolekci“ přes levý okraj obrázku,
          // aby tlačítko nikdy nepřekrylo text (na 1920 px zůstává rozvržení podle návrhu díky space-between)
          columnGap: `calc(${fluid(100, 138)} + 24px)`,
        },
      }}
    >
      {/* Nadpis smí zasahovat do mezery mezi sloupci (návrh: „každý standard ubytování“ na jeden řádek), ale až od 1600 px (na 1920 px 80 px),
          aby ho na užších oknech nepřekrylo tlačítko kolekce; zalomení z adminu (\n) od lg */}
      <Box
        component="h2"
        id={titleId}
        sx={{ ...text.collectionTitle, ...desktopLineBreaks, gridArea: 'title', m: 0, [TWO_COLUMNS]: { mr: 'calc(-1 * max(0px, (100vw - 1600px) * 80 / 320))' } }}
      >
        {nbsp(collection.title)}
      </Box>
      <Box
        sx={{
          gridArea: 'media',
          position: 'relative',
          mt: { xs: '16px', md: fluid(16, 24) },
          mb: '31px',
          [TWO_COLUMNS]: { alignSelf: 'start', mb: 0 },
        }}
      >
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
              // Pod sebou: přes spodní okraj obrázku uprostřed; dva sloupce: přes levý okraj obrázku
              left: '50%',
              bottom: '-31px',
              transform: 'translateX(-50%)',
              whiteSpace: 'nowrap',
              pl: fluid(16, 40),
              [TWO_COLUMNS]: { left: `calc(-1 * ${fluid(100, 138)})`, top: '50%', bottom: 'auto', transform: 'translateY(-50%)' },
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
    <Layout header="photo" showCta ctaTop={[127, 167]}>
      <Seo path={paths.collections} title={meta.title} description={meta.description} />
      <JsonLd data={breadcrumbJsonLd(collections.breadcrumb, paths.collections)} />
      {data && data.length > 0 && <JsonLd data={collectionsJsonLd(data)} />}
      <PageHero
        variant="photo"
        breadcrumb={collections.breadcrumb}
        title={collections.title}
        perex={collections.perex}
        sx={{ minHeight: { xs: '550px', md: fluid(550, 717) }, pb: { xs: '48px', md: fluid(40, 37) }, bgcolor: colors.blue }}
        background={
          <>
            <ResponsiveImage
              src={collectionsHero}
              photo="collectionsHero"
              mobileSrc={collectionsHeroMobile}
              alt=""
              width={1920}
              height={909}
              priority
              sx={{ position: 'absolute', inset: 0 }}
            />
          </>
        }
      >
        {data && data.length > 0 && (
          <Box
            component="nav"
            aria-label={collections.anchorsLabel}
            sx={{ display: { xs: 'none', md: 'block' }, mt: fluid(48, 98) }}
          >
            <Box component="ul" sx={{ display: 'flex', flexWrap: 'wrap', columnGap: fluid(32, 73), rowGap: '12px', m: 0, p: 0, listStyle: 'none' }}>
              {data.map((collection) => (
                <li key={collection.id}>
                  <Box
                    component="a"
                    href={`#${collectionAnchor(collection)}`}
                    sx={{ ...text.heroText, fontWeight: 300, ...hoverUnderline, display: 'inline-flex', alignItems: 'center', gap: '12px', color: colors.white }}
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
