import { Fragment } from 'react'
import { Box } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import content from '@/content/content'
import ContactDetails from '@/components/ContactDetails'
import Logo from '@/components/Logo'
import MatfixBar from '@/components/MatfixBar'
import { hoverDarken, hoverUnderline } from '@/theme/interactions'
import { layout } from '@/theme/layout'
import { text } from '@/theme/textStyles'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'

// Šedá patička: logo, text o zastoupení, kontakty a odkazy; pod ní lišta Matfix
export default function Footer() {
  const { footer, paths, brand } = content
  return (
    <Box component="footer">
      <Box
        sx={{
          display: 'grid',
          // Mobil: kontakty, odkazy, logo, text; desktop: logo | text | kontakty a odkazy
          gridTemplateAreas: {
            xs: '"contacts" "links" "logo" "about"',
            md: '"logo about contacts" "logo about links"',
          },
          gridTemplateColumns: { xs: '1fr', md: `${fluid(120, 200)} minmax(0, 536px) minmax(260px, 1fr)` },
          gridTemplateRows: { md: 'auto 1fr' },
          columnGap: { md: fluid(24, 76) },
          px: layout.contentGutter,
          pr: { md: fluid(35, 278) },
          pt: { xs: '62px', md: fluid(62, 95) },
          pb: { xs: '80px', md: fluid(62, 95) },
          bgcolor: colors.grey,
          color: colors.blue,
        }}
      >
        <Box
          component={RouterLink}
          to={paths.home}
          aria-label={brand.homeLinkLabel}
          sx={{ gridArea: 'logo', justifySelf: { xs: 'center', md: 'start' }, width: { xs: '157px', md: fluid(120, 200) }, mt: { xs: '72px', md: 0 }, ...hoverDarken }}
        >
          <Logo decorative />
        </Box>
        <Box sx={{ gridArea: 'about', mt: { xs: '38px', md: fluid(0, 13) } }}>
          <Box component="p" sx={{ ...text.footerHeading, m: 0 }}>
            {footer.heading}
          </Box>
          <Box component="p" sx={{ ...text.footerText, m: 0, mt: '12px' }}>
            {footer.text}
          </Box>
        </Box>
        <ContactDetails sx={{ gridArea: 'contacts', mt: { md: fluid(0, 13) }, pl: { md: fluid(0, 78) } }} />
        <Box component="nav" aria-label={footer.navLabel} sx={{ gridArea: 'links', mt: { xs: '40px', md: '20px' }, pl: { md: fluid(0, 78) }, alignSelf: 'end' }}>
          <Box component="ul" sx={{ ...text.footerLinks, display: 'flex', flexWrap: 'wrap', m: 0, p: 0, listStyle: 'none' }}>
            {footer.links.map((link, index) => (
              <Fragment key={link.to}>
                {/* Na mobilu zalomení po třetím odkazu jako v návrhu */}
                {index === 3 && <Box component="li" aria-hidden="true" sx={{ display: { xs: 'block', md: 'none' }, flexBasis: '100%', height: 0 }} />}
                <Box
                  component="li"
                  sx={{
                    whiteSpace: 'nowrap',
                    '&::before': {
                      content: index === 0 ? 'none' : '"/"',
                      display: index === 3 ? { xs: 'none', md: 'inline' } : 'inline',
                      px: { xs: '12px', md: fluid(12, 8) },
                    },
                  }}
                >
                  <Box component={RouterLink} to={link.to} sx={{ ...hoverUnderline, display: 'inline-block', py: { xs: '4px', md: 0 } }}>
                    {link.label}
                  </Box>
                </Box>
              </Fragment>
            ))}
          </Box>
          <Box component={RouterLink} to={footer.privacyLink.to} sx={{ ...text.footerLinks, ...hoverUnderline, display: 'inline-block', mt: { xs: '8px', md: 0 } }}>
            {footer.privacyLink.label}
          </Box>
        </Box>
      </Box>
      <MatfixBar />
    </Box>
  )
}
