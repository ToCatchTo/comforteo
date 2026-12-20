import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'
import { layout } from '@/theme/layout'
import { colors } from '@/theme/theme'


interface CardImageProps {
  src: string | null
  alt: string
  // Poměr stran na mobilu a od 600 px (výchozí karty 398 × 265)
  mobileRatio: string
  ratio?: string
  placeholder?: string
  // Zaoblení rohů (výchozí karty kolekcí; reference mají v návrhu 43 px i na mobilu)
  radius?: string | Record<string, string>
  sx?: SxProps<Theme>
}

// Obrázek karty s pevným poměrem stran (obrázky z API nemají rozměry)
export default function CardImage({ src, alt, mobileRatio, ratio = '398 / 265', placeholder, radius = layout.cardRadius, sx }: CardImageProps) {
  const renderImg = (imgSrc: string) => (
    <Box
      component="img"
      src={imgSrc}
      alt={alt}
      width={398}
      height={265}
      loading="lazy"
      decoding="async"
      className="card-image"
      sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease, filter 0.2s ease-out' }}
    />
  )
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        aspectRatio: { xs: mobileRatio, sm: ratio },
        borderRadius: radius,
        bgcolor: colors.grey,
        boxShadow: `0 3px 6px ${colors.shadow}`,
        // Starší Safari bez aspect-ratio
        '@supports not (aspect-ratio: 1)': { height: 0, paddingTop: '66.6%' },
        ...sx,
      }}
    >
      {src ? (
        renderImg(src)
      ) : (
        placeholder && (
          <Box sx={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', p: '16px', textAlign: 'center', fontSize: '14px' }}>
            {placeholder}
          </Box>
        )
      )}
    </Box>
  )
}
