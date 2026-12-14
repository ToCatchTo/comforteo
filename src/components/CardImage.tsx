import { lazy, Suspense } from 'react'
import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'
import { layout } from '@/theme/layout'
import { colors } from '@/theme/theme'
import { photoStyle } from '@/utils/photoPosition'

// Ladění výřezu tažením jen v dev režimu; fotky z API nejsou v content.ts, hodnota slouží jen k vyzkoušení
const PhotoPositionEditor = import.meta.env.DEV ? lazy(() => import('@/components/PhotoPositionEditor')) : null

interface CardImageProps {
  src: string | null
  alt: string
  // Poměr stran na mobilu (desktop 398 × 265)
  mobileRatio: string
  placeholder?: string
  // Zaoblení rohů (výchozí karty kolekcí; reference mají v návrhu 43 px i na mobilu)
  radius?: string | Record<string, string>
  sx?: SxProps<Theme>
}

// Obrázek karty s pevným poměrem stran (obrázky z API nemají rozměry)
export default function CardImage({ src, alt, mobileRatio, placeholder, radius = layout.cardRadius, sx }: CardImageProps) {
  const renderImg = (imgSrc: string, position = 'center', ref?: (el: HTMLImageElement | null) => void, zoom = 1) => (
    <Box
      component="img"
      ref={ref}
      src={imgSrc}
      alt={alt}
      width={398}
      height={265}
      loading="lazy"
      decoding="async"
      draggable={false}
      className="card-image"
      sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', ...photoStyle(position, zoom), transition: 'transform 0.4s ease, filter 0.2s ease-out' }}
    />
  )
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        aspectRatio: { xs: mobileRatio, sm: '398 / 265' },
        borderRadius: radius,
        bgcolor: colors.grey,
        boxShadow: `0 3px 6px ${colors.shadow}`,
        // Starší Safari bez aspect-ratio
        '@supports not (aspect-ratio: 1)': { height: 0, paddingTop: '66.6%' },
        ...sx,
      }}
    >
      {src ? (
        PhotoPositionEditor ? (
          <Suspense fallback={renderImg(src)}>
            <PhotoPositionEditor variants={[{ src, label: `API: ${alt || src.split('/').pop()}`, position: 'center', zoom: 1 }]} sx={{ position: 'absolute', inset: 0 }}>
              {({ position, zoom, imgRef }) => renderImg(src, position, imgRef, zoom)}
            </PhotoPositionEditor>
          </Suspense>
        ) : (
          renderImg(src)
        )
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
