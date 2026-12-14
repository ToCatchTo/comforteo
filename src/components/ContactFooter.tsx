import { Box } from '@mui/material'
import content from '@/content/content'
import Logo from '@/components/Logo'
import MatfixBar from '@/components/MatfixBar'
import ResponsiveImage from '@/components/ResponsiveImage'
import contactFooter from '@/assets/images/contact_footer.webp'
import contactFooterMobile from '@/assets/images/contact_footer_mobile.webp'
import { layout, mobileGutter } from '@/theme/layout'
import { text } from '@/theme/textStyles'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'

// Konec stránky Kontakt: velká fotka s logem a právními údaji místo běžné patičky
export default function ContactFooter() {
  const { contactPage } = content
  return (
    <Box component="footer" sx={{ mt: { xs: '109px', md: fluid(109, 79) } }}>
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          minHeight: { xs: '502px', md: fluid(502, 909) },
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          color: colors.white,
          borderRadius: { xs: '60px 60px 0 0', md: 0 },
          bgcolor: colors.brown,
        }}
      >
        <ResponsiveImage
          src={contactFooter}
          photo="contactFooter"
          mobileSrc={contactFooterMobile}
          alt={contactPage.footerPhotoAlt}
          width={1920}
          height={909}
          sx={{ position: 'absolute', inset: 0 }}
        />
        <Box sx={{ position: 'relative', width: { xs: '155px', md: fluid(155, 488) }, mt: { xs: '133px', md: fluid(133, 160) } }}>
          <Logo variant="white" />
        </Box>
        <Box
          component="p"
          sx={{
            ...text.legal,
            position: 'relative',
            alignSelf: { xs: 'stretch', md: 'flex-end' },
            // Desktop: text zarovnaný vlevo v rámečku 398 px u pravého okraje (podle návrhu)
            width: { md: fluid(322, 398) },
            boxSizing: 'content-box',
            m: 0,
            mt: '32px',
            px: { xs: mobileGutter, md: 0 },
            pr: { md: layout.pageGutter.md },
            pb: { xs: '20px', md: fluid(20, 34) },
            whiteSpace: 'pre-line',
          }}
        >
          {contactPage.legal}
        </Box>
      </Box>
      <MatfixBar />
    </Box>
  )
}
