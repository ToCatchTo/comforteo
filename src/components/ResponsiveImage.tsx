import type { Ref } from 'react'
import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'

interface ResponsiveImageProps {
  src: string
  // Výřez pro telefony do 600 px
  mobileSrc?: string
  alt: string
  width: number
  height: number
  // Hlavní obrázek stránky: načíst hned a s vysokou prioritou
  priority?: boolean
  sx?: SxProps<Theme>
  imgSx?: SxProps<Theme>
  // Odkaz na samotný <img> (např. pro přiblížení při posunu)
  imgRef?: Ref<HTMLImageElement>
}

// Fotka s mobilní variantou (<picture>), rozměry proti posunu obsahu, líné načítání pod přehybem
export default function ResponsiveImage({ src, mobileSrc, alt, width, height, priority = false, sx, imgSx, imgRef }: ResponsiveImageProps) {
  return (
    <Box component="picture" sx={{ display: 'block', ...sx }}>
      {mobileSrc && <source media="(max-width: 599px)" srcSet={mobileSrc} />}
      <Box
        component="img"
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : undefined}
        sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', ...imgSx }}
      />
    </Box>
  )
}
