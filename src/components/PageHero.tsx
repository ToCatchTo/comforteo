import type { ReactNode } from 'react'
import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'
import { fadeUp } from '@/theme/interactions'
import { layout } from '@/theme/layout'
import { desktopLineBreaks, text } from '@/theme/textStyles'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'

interface PageHeroProps {
  // Název stránky nad nadpisem (v návrhu jen na mobilu)
  breadcrumb: string
  title: string
  perex: string
  // light: béžové nadpisy na bílé, photo: bílé texty přes fotku
  variant?: 'light' | 'photo'
  // Fotka na pozadí a obsah pod perexem (kotvy)
  background?: ReactNode
  children?: ReactNode
  sx?: SxProps<Theme>
}

// Úvod podstránky: drobečková navigace (mobil), nadpis H1 a perex
export default function PageHero({ breadcrumb, title, perex, variant = 'light', background, children, sx }: PageHeroProps) {
  const onPhoto = variant === 'photo'
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        color: onPhoto ? colors.white : colors.beigeText,
        px: layout.contentGutter,
        pt: layout.headerHeight,
        ...sx,
      }}
    >
      {background}
      <Box sx={{ position: 'relative' }}>
        <Box
          component="p"
          sx={{
            ...text.breadcrumb,
            display: { xs: 'block', md: 'none' },
            m: 0,
            textDecoration: 'underline',
            textUnderlineOffset: '3px',
          }}
        >
          {breadcrumb}
        </Box>
        <Box
          component="h1"
          sx={{
            ...text.heroTitle,
            ...desktopLineBreaks,
            m: 0,
            mt: { xs: '6px', md: 0 },
            color: onPhoto ? colors.white : colors.beigeTextLarge,
            ...fadeUp(0),
          }}
        >
          {title}
        </Box>
        <Box
          component="p"
          sx={{ ...text.heroText, ...desktopLineBreaks, m: 0, mt: { xs: '20px', md: fluid(20, 30) }, maxWidth: '920px', ...fadeUp(0.15) }}
        >
          {perex}
        </Box>
        {children}
      </Box>
    </Box>
  )
}
