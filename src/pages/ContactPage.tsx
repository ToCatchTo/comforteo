import { Box } from '@mui/material'
import ContactDetails from '@/components/ContactDetails'
import ContactFooter from '@/components/ContactFooter'
import InquiryForm from '@/components/InquiryForm'
import JsonLd from '@/components/JsonLd'
import Layout from '@/components/Layout'
import { PageHeading } from '@/components/PageHero'
import Seo from '@/components/Seo'
import content from '@/content/content'
import portrait from '@/assets/images/representative_portrait.webp'
import { SEO, breadcrumbJsonLd, localBusinessJsonLd } from '@/seo'
import { heroGrid, heroPadding } from '@/theme/layout'
import { text } from '@/theme/textStyles'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'

export default function ContactPage() {
  const { contactPage, representative, paths } = content
  const meta = SEO[paths.contact]
  return (
    <Layout header="light" footer={<ContactFooter />}>
      <Seo path={paths.contact} title={meta.title} description={meta.description} />
      <JsonLd data={localBusinessJsonLd()} />
      <JsonLd data={breadcrumbJsonLd(contactPage.breadcrumb, paths.contact)} />
      <Box
        sx={{
          ...heroPadding,
          ...heroGrid,
          // Mobil: nadpis, kontakt na zástupce, formulář; desktop: nadpis a formulář vlevo, zástupce vpravo
          gridTemplateAreas: { xs: '"heading" "aside" "form"', md: '"heading aside" "form aside"' },
          gridTemplateRows: { md: 'auto 1fr' },
          color: colors.beigeText,
        }}
      >
        <Box sx={{ gridArea: 'heading', minWidth: 0 }}>
          <PageHeading breadcrumb={contactPage.breadcrumb} title={contactPage.title} perex={contactPage.perex} />
        </Box>

        <Box component="section" aria-labelledby="contact-person" sx={{ gridArea: 'aside', mt: { xs: '24px', md: fluid(24, 102) }, color: colors.blue }}>
          <Box
            component="img"
            src={portrait}
            alt={representative.portraitAlt}
            width={341}
            height={341}
            sx={{
              display: 'block',
              width: { xs: '153px', md: fluid(153, 341) },
              height: 'auto',
              aspectRatio: '1',
              mx: { xs: 'auto', md: 0 },
              borderRadius: '50%',
              objectFit: 'cover',
            }}
          />
          <Box sx={{ pl: { md: fluid(0, 20) } }}>
            <Box component="h2" id="contact-person" sx={{ ...text.personName, m: 0, mt: { xs: '20px', md: fluid(20, 26) }, textAlign: { xs: 'center', md: 'left' } }}>
              {representative.name}
            </Box>
            <ContactDetails sx={{ mt: { xs: '20px', md: '8px' } }} />
          </Box>
        </Box>

        <Box component="section" aria-labelledby="contact-form-title" sx={{ gridArea: 'form', minWidth: 0, maxWidth: { md: '674px' }, mt: { xs: '64px', md: fluid(40, 56) } }}>
          {/* Nadpis formuláře je v návrhu jen na mobilu, na desktopu ho čtou jen čtečky */}
          <Box
            component="h2"
            id="contact-form-title"
            sx={{
              ...text.heroTitle,
              m: 0,
              mb: '40px',
              color: colors.beigeTextLarge,
              '@media (min-width: 900px)': {
                position: 'absolute',
                width: '1px',
                height: '1px',
                overflow: 'hidden',
                clip: 'rect(0 0 0 0)',
                whiteSpace: 'nowrap',
                m: 0,
              },
            }}
          >
            {contactPage.formTitle}
          </Box>
          <InquiryForm />
        </Box>
      </Box>
    </Layout>
  )
}
