import type { ReactNode } from 'react'
import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'
import { heroGrid, heroPadding } from '@/theme/layout'
import { desktopLineBreaks, text } from '@/theme/textStyles'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'

interface PageHeadingProps {
  // Název stránky nad nadpisem (v návrhu jen na mobilu)
  breadcrumb: string
  title: string
  // Textové stránky (zásady, souhlas) perex nemají
  perex?: string
  onPhoto?: boolean
}

// Drobečková navigace (mobil), nadpis H1 a perex (bez animace, podstránky se zobrazí rovnou)
export function PageHeading({ breadcrumb, title, perex, onPhoto = false }: PageHeadingProps) {
  return (
    <>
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
          // Zalomení nadpisu z návrhu platí i na mobilu (např. „Hosté si pamatují,⏎jak se u vás cítili.“)
          whiteSpace: 'pre-line',
          m: 0,
          mt: { xs: '8px', md: 0 },
          color: onPhoto ? colors.white : colors.beige,
        }}
      >
        {title}
      </Box>
      {perex && (
        <Box
          component="p"
          sx={{
            ...text.heroText,
            // Perex podstránek o stupeň slabší než na úvodu
            fontWeight: 300,
            ...desktopLineBreaks,
            m: 0,
            mt: { xs: '28px', md: fluid(28, 30) },
            maxWidth: '920px',
          }}
        >
          {perex}
        </Box>
      )}
    </>
  )
}

interface PageHeroProps extends PageHeadingProps {
  // light: béžové nadpisy na bílé, photo: bílé texty přes fotku
  variant?: 'light' | 'photo'
  // Fotka na pozadí
  background?: ReactNode
  // Obsah pod perexem
  children?: ReactNode
  // Pravý sloupec vedle nadpisu (desktop), na mobilu pod obsahem
  aside?: ReactNode
  sx?: SxProps<Theme>
}

// Úvod podstránky s nadpisem, perexem a volitelným pravým sloupcem
export default function PageHero({ breadcrumb, title, perex, variant = 'light', background, children, aside, sx }: PageHeroProps) {
  const onPhoto = variant === 'photo'
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        color: onPhoto ? colors.white : colors.beige,
        ...heroPadding,
        ...sx,
      }}
    >
      {background}
      <Box sx={aside ? { position: 'relative', ...heroGrid } : { position: 'relative' }}>
        <Box sx={{ minWidth: 0 }}>
          <PageHeading breadcrumb={breadcrumb} title={title} perex={perex} onPhoto={onPhoto} />
          {children}
        </Box>
        {aside}
      </Box>
    </Box>
  )
}
