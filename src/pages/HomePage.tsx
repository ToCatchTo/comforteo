import { Box } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import { endpoints } from '@/api/endpoints'
import type { Collection } from '@/api/types'
import CollectionCard from '@/components/CollectionCard'
import CtaBox from '@/components/CtaBox'
import DataState from '@/components/DataState'
import JsonLd from '@/components/JsonLd'
import Layout from '@/components/Layout'
import Logo from '@/components/Logo'
import ResponsiveImage from '@/components/ResponsiveImage'
import RevealOnScroll from '@/components/RevealOnScroll'
import Seo from '@/components/Seo'
import content from '@/content/content'
import { nbsp } from '@/utils/typography'
import { useFetch } from '@/hooks/useFetch'
import { useScrollZoom } from '@/hooks/useScrollZoom'
import benefitsPhoto from '@/assets/images/benefits_photo.webp'
import homeHero from '@/assets/images/home_hero.webp'
import homeHeroMobile from '@/assets/images/home_hero_mobile.webp'
import { SEO, localBusinessJsonLd } from '@/seo'
import { fadeIn, fadeUp, hoverDarken } from '@/theme/interactions'
import { layout } from '@/theme/layout'
import { desktopLineBreaks, text, visuallyHidden } from '@/theme/textStyles'
import { colors, heroGradient, heroGradientMobile } from '@/theme/theme'
import { fluid } from '@/utils/fluid'

// Úvodní fotka s logem, nadpisem a perexem
function HomeHero() {
  const { home, paths, brand } = content
  return (
    <Box
      component="section"
      aria-labelledby="home-title"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: { xs: '648px', md: fluid(648, 795) },
        color: colors.white,
        bgcolor: colors.brown,
      }}
    >
      <ResponsiveImage
        src={homeHero}
        photo="homeHero"
        mobileSrc={homeHeroMobile}
        alt=""
        width={1920}
        height={795}
        priority
        sx={{ position: 'absolute', inset: 0, ...fadeIn(0) }}
      />
      <Box aria-hidden="true" sx={{ position: 'absolute', inset: 0, background: { xs: heroGradientMobile, md: heroGradient } }} />
      <Box
        sx={{
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: `${layout.logoHome.width} minmax(0, 800px)` },
          columnGap: fluid(24, 133),
          alignItems: 'start',
          px: layout.contentGutter,
          pr: { md: fluid(35, 140) },
          pt: { xs: '78px', md: fluid(160, 289) },
          pb: { xs: '37px', md: fluid(72, 120) },
        }}
      >
        <Box
          component={RouterLink}
          to={paths.home}
          aria-label={brand.homeLinkLabel}
          sx={{ display: 'block', width: { xs: '154px', md: layout.logoHome.width }, ...hoverDarken }}
        >
          <Logo variant="white" decorative />
        </Box>
        <Box>
          <Box
            component="h1"
            id="home-title"
            sx={{ ...text.heroTitle, ...desktopLineBreaks, m: 0, mt: { xs: '38px', md: fluid(0, 4) }, ...fadeUp(0.1) }}
          >
            {home.title}
          </Box>
          <Box
            component="p"
            sx={{ ...text.heroText, fontWeight: 300, ...desktopLineBreaks, m: 0, mt: { xs: '27px', md: fluid(27, 24) }, ...fadeUp(0.25) }}
          >
            {nbsp(home.perex)}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

// Karty kolekcí z adminu (odkazy na sekce stránky Kolekce)
function CollectionCards() {
  const { home, collections } = content
  const { data, loading, error } = useFetch<Collection[]>(endpoints.collections)
  return (
    <Box component="section" aria-labelledby="home-collections" sx={{ px: layout.pageGutter, mt: { xs: '60px', md: fluid(60, 92) } }}>
      <Box component="h2" id="home-collections" sx={visuallyHidden}>
        {home.collectionsHeading}
      </Box>
      <DataState
        loading={loading}
        error={error}
        empty={!!data && data.length === 0}
        texts={{ loading: collections.loading, error: collections.error, empty: collections.empty }}
      />
      {data && data.length > 0 && (
        <Box
          component="ul"
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))' },
            gap: layout.cardGap,
            rowGap: { xs: '34px', sm: '40px' },
            m: 0,
            p: 0,
            listStyle: 'none',
          }}
        >
          {data.map((collection, index) => (
            <RevealOnScroll key={collection.id} component="li" delay={index * 0.1}>
              <CollectionCard collection={collection} />
            </RevealOnScroll>
          ))}
        </Box>
      )}
    </Box>
  )
}

// Pět výhod s fotkou
function Benefits() {
  // Fotka se při posunu k výhodám plynule oddálí
  const zoomRef = useScrollZoom<HTMLImageElement>()
  const { home } = content
  return (
    <Box
      component="section"
      aria-labelledby="home-benefits"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '50% minmax(0, 1fr)' },
        alignItems: 'center',
        mt: { xs: '169px', md: fluid(88, 206) },
        mb: { xs: '148px', md: fluid(100, 215) },
      }}
    >
      <Box component="h2" id="home-benefits" sx={visuallyHidden}>
        {home.benefitsHeading}
      </Box>
      <Box
        component="ul"
        sx={{
          order: { xs: 0, md: 1 },
          position: 'relative',
          m: 0,
          px: { xs: layout.contentGutter.xs, md: 0 },
          pl: { md: fluid(40, 146) },
          pr: { md: fluid(35, 140) },
          listStyle: 'none',
          // Modrý pruh u levého okraje (jen mobil). Podle návrhu je to obdélník 527 px se zaoblením 60 px,
          // vysunutý za levý okraj, takže je vidět jen 11 px a konce jsou ploché (jen konec oblouku)
          '&::before': {
            content: '""',
            display: { xs: 'block', md: 'none' },
            position: 'absolute',
            left: '-516px',
            top: '-82px',
            bottom: '-82px',
            width: '527px',
            borderRadius: '0 60px 60px 0',
            bgcolor: colors.blue,
          },
        }}
      >
        {home.benefits.map((benefit, index) => (
          <Box component="li" key={benefit.title} sx={{ mt: index === 0 ? 0 : { xs: '45px', md: fluid(45, 54) }, maxWidth: '536px' }}>
            <Box component="h3" sx={{ ...text.benefitTitle, m: 0 }}>
              {benefit.title}
            </Box>
            <Box component="p" sx={{ ...text.bodyLarge, ...desktopLineBreaks, m: 0, mt: { xs: '4px', md: fluid(4, 10) }, minHeight: { md: '60px' } }}>
              {benefit.text}
            </Box>
          </Box>
        ))}
      </Box>
      <ResponsiveImage
        src={benefitsPhoto}
        photo="benefits"
        imgRef={zoomRef}
        alt={home.benefitsPhotoAlt}
        width={1007}
        height={909}
        sx={{
          order: { xs: 1, md: 0 },
          ml: { xs: '36px', md: 0 },
          mt: { xs: '99px', md: 0 },
          height: { xs: '476px', md: 'auto' },
          aspectRatio: { md: '960 / 1096' },
          overflow: 'hidden',
          borderRadius: { xs: '60px 0 0 60px', md: `0 ${fluid(60, 174)} ${fluid(60, 174)} 0` },
        }}
      />
    </Box>
  )
}

export default function HomePage() {
  const meta = SEO[content.paths.home]
  return (
    <Layout header="home">
      <Seo path={content.paths.home} description={meta.description} />
      <JsonLd data={localBusinessJsonLd()} />
      <HomeHero />
      <CollectionCards />
      <CtaBox />
      <Benefits />
    </Layout>
  )
}
