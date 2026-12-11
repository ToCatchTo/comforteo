import { Box } from '@mui/material'
import ExpandableText from '@/components/ExpandableText'
import JsonLd from '@/components/JsonLd'
import Layout from '@/components/Layout'
import PageHero from '@/components/PageHero'
import PillButton from '@/components/PillButton'
import ResponsiveImage from '@/components/ResponsiveImage'
import RevealOnScroll from '@/components/RevealOnScroll'
import Seo from '@/components/Seo'
import { CheckCircleIcon } from '@/components/icons/Icons'
import content from '@/content/content'
import aboutProduction from '@/assets/images/about_production.webp'
import aboutStory from '@/assets/images/about_story.webp'
import portrait from '@/assets/images/representative_portrait.webp'
import { SEO, breadcrumbJsonLd } from '@/seo'
import { layout } from '@/theme/layout'
import { text } from '@/theme/textStyles'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'

// Portrét zástupce s citací a tlačítkem na schůzku
function RepresentativeAside() {
  const { about, representative } = content
  return (
    <Box component="aside" aria-label={representative.name} sx={{ mt: { xs: '88px', md: fluid(60, 102) }, color: colors.blue }}>
      <Box
        component="img"
        src={portrait}
        alt={representative.portraitAlt}
        width={341}
        height={341}
        loading="lazy"
        decoding="async"
        sx={{
          display: 'block',
          width: { xs: '190px', md: fluid(190, 341) },
          height: 'auto',
          aspectRatio: '1',
          mx: { xs: 'auto', md: 0 },
          borderRadius: '50%',
          objectFit: 'cover',
        }}
      />
      <Box component="figure" sx={{ m: 0, mt: { xs: '32px', md: fluid(32, 44) }, maxWidth: '349px' }}>
        <Box component="blockquote" sx={{ ...text.quote, m: 0 }}>
          {about.quote}
        </Box>
        <Box component="figcaption" sx={{ ...text.personRole, mt: { xs: '20px', md: fluid(20, 30) } }}>
          {representative.name}
          <br />
          {representative.role}
        </Box>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: { xs: 'center', md: 'flex-start' }, mt: { xs: '40px', md: fluid(40, 52) } }}>
        <PillButton label={about.meetingButton.label} to={about.meetingButton.to} variant="dark" />
      </Box>
    </Box>
  )
}

interface PhotoTextSectionProps {
  id: string
  title: string
  paragraphs: string[]
  photo: string
  photoAlt: string
  // Strana fotky na desktopu
  photoSide: 'left' | 'right'
}

// Sekce s fotkou přes okraj stránky a textem (na mobilu sbalitelným)
function PhotoTextSection({ id, title, paragraphs, photo, photoAlt, photoSide }: PhotoTextSectionProps) {
  const photoLeft = photoSide === 'left'
  const radius = fluid(60, 174)
  return (
    <Box
      component="section"
      aria-labelledby={id}
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: photoLeft ? '49.6% minmax(0, 1fr)' : 'minmax(0, 1fr) 49.6%' },
        alignItems: 'center',
      }}
    >
      <ResponsiveImage
        src={photo}
        alt={photoAlt}
        width={1400}
        height={1097}
        sx={{
          order: { xs: 0, md: photoLeft ? 0 : 1 },
          height: { xs: '476px', md: 'auto' },
          aspectRatio: { md: '952 / 746' },
          overflow: 'hidden',
          // Mobil: fotka přetéká přes jeden okraj obrazovky
          ml: { xs: photoLeft ? 0 : '35px', md: 0 },
          mr: { xs: photoLeft ? '36px' : 0, md: 0 },
          borderRadius: {
            xs: photoLeft ? '0 60px 60px 0' : '60px 0 0 60px',
            md: photoLeft ? `0 ${radius} ${radius} 0` : `${radius} 0 0 ${radius}`,
          },
          boxShadow: `0 3px 6px ${colors.shadow}`,
        }}
      />
      <Box
        sx={{
          order: { xs: 1, md: photoLeft ? 1 : 0 },
          px: { xs: layout.contentGutter.xs, md: 0 },
          pl: { md: photoLeft ? fluid(40, 154) : layout.contentGutter.md },
          pr: { md: photoLeft ? layout.contentGutter.md : fluid(40, 154) },
          pt: { xs: '56px', md: 0 },
        }}
      >
        <Box sx={{ maxWidth: '536px' }}>
          <Box component="h2" id={id} sx={{ ...text.sectionTitle, m: 0 }}>
            {title}
          </Box>
          <ExpandableText sx={{ mt: { xs: '24px', md: fluid(24, 10) } }}>
            {paragraphs.map((paragraph, index) => (
              <Box component="p" key={paragraph.slice(0, 24)} sx={{ ...text.bodyLarge, m: 0, mt: index === 0 ? 0 : { xs: '25px', md: '30px' } }}>
                {paragraph}
              </Box>
            ))}
          </ExpandableText>
        </Box>
      </Box>
    </Box>
  )
}

export default function AboutPage() {
  const { about, paths } = content
  const meta = SEO[paths.about]
  return (
    <Layout header="light">
      <Seo path={paths.about} title={meta.title} description={meta.description} />
      <JsonLd data={breadcrumbJsonLd(about.breadcrumb, paths.about)} />
      <PageHero breadcrumb={about.breadcrumb} title={about.title} perex={about.perex} aside={<RepresentativeAside />}>
        <Box sx={{ color: colors.blue, mt: { xs: '40px', md: fluid(40, 50) } }}>
          {about.text.map((paragraph, index) => (
            <Box component="p" key={paragraph.slice(0, 24)} sx={{ ...text.body, m: 0, mt: index === 0 ? 0 : '25px' }}>
              {paragraph}
            </Box>
          ))}
        </Box>
        <Box component="ul" sx={{ m: 0, mt: { xs: '40px', md: fluid(40, 50) }, p: 0, listStyle: 'none', color: colors.blue }}>
          {about.points.map((point, index) => (
            <RevealOnScroll
              key={point}
              component="li"
              delay={0.2 + index * 0.15}
              sx={{ display: 'flex', alignItems: 'center', gap: { xs: '16px', md: fluid(16, 16) }, mt: index === 0 ? 0 : { xs: '16px', md: 0 } }}
            >
              <CheckCircleIcon size={{ xs: '30px', md: fluid(30, 30.6) }} />
              <Box component="span" sx={text.checkItem}>
                {point}
              </Box>
            </RevealOnScroll>
          ))}
        </Box>
      </PageHero>

      <Box sx={{ mt: { xs: '96px', md: fluid(96, 130) }, mb: { xs: '96px', md: fluid(96, 150) }, display: 'flex', flexDirection: 'column', gap: { xs: '96px', md: 0 } }}>
        <PhotoTextSection
          id="about-story"
          title={about.story.title}
          paragraphs={about.story.text}
          photo={aboutStory}
          photoAlt={about.story.photoAlt}
          photoSide="right"
        />
        <PhotoTextSection
          id="about-production"
          title={about.production.title}
          paragraphs={about.production.text}
          photo={aboutProduction}
          photoAlt={about.production.photoAlt}
          photoSide="left"
        />
      </Box>
    </Layout>
  )
}
