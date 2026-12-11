import { Box } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import type { ButtonLabel } from '@/content/content'
import content from '@/content/content'
import Logo from '@/components/Logo'
import MatfixBar from '@/components/MatfixBar'
import PillButton from '@/components/PillButton'
import SkipLink from '@/components/SkipLink'
import { fadeUp } from '@/theme/interactions'
import { mobileGutter } from '@/theme/layout'
import { desktopLineBreaks, text } from '@/theme/textStyles'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'

interface StatusScreenProps {
  titleStrong: string
  titleRest: string
  button?: ButtonLabel
}

// Celoobrazovkové béžové oznámení s logem (Odesláno, 404)
export default function StatusScreen({ titleStrong, titleRest, button }: StatusScreenProps) {
  const { paths, brand } = content
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: colors.beige }}>
      <SkipLink />
      <Box
        component="main"
        id="main"
        tabIndex={-1}
        sx={{
          flex: 1,
          display: 'flex',
          // Mobil: logo nad textem na střed; desktop: logo vlevo, text vpravo
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: 'center',
          justifyContent: 'center',
          gap: { xs: '40px', md: fluid(40, 155) },
          px: mobileGutter,
          py: { xs: '80px', md: fluid(80, 120) },
          textAlign: { xs: 'center', md: 'left' },
          '&:focus': { outline: 'none' },
        }}
      >
        <Box
          component={RouterLink}
          to={paths.home}
          aria-label={brand.homeLinkLabel}
          sx={{ display: 'block', flexShrink: 0, width: { xs: '154px', md: fluid(154, 282) }, ...fadeUp(0) }}
        >
          <Logo decorative />
        </Box>
        <Box>
          {/* Text je v návrhu bílý, kvůli kontrastu na béžové je modrý */}
          <Box component="h1" sx={{ ...text.thanks, ...desktopLineBreaks, m: 0, color: colors.blue, ...fadeUp(0.15) }}>
            <Box component="strong" sx={{ fontWeight: 700 }}>
              {titleStrong}
            </Box>
            {titleRest}
          </Box>
          {button && (
            <Box sx={{ mt: { xs: '40px', md: fluid(40, 48) }, ...fadeUp(0.3) }}>
              <PillButton label={button} to={paths.home} variant="dark" />
            </Box>
          )}
        </Box>
      </Box>
      <Box component="footer">
        <MatfixBar />
      </Box>
    </Box>
  )
}
