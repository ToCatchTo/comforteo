import { lazy, Suspense } from 'react'
import type { Ref } from 'react'
import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'
import content from '@/content/content'

// Ladění výřezu tažením jen v dev režimu (v produkci je null a editor se do buildu nedostane)
const PhotoPositionEditor = import.meta.env.DEV ? lazy(() => import('@/components/PhotoPositionEditor')) : null

interface ResponsiveImageProps {
  src: string
  // Výřez pro telefony do 600 px
  mobileSrc?: string
  // Klíč výřezu (object-position) v content.photos
  photo?: string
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

// Nastaví ref, ať je funkce, nebo objekt
function assignRef<T>(ref: Ref<T> | undefined, value: T | null) {
  if (typeof ref === 'function') ref(value)
  else if (ref) (ref as { current: T | null }).current = value
}

// Fotka s mobilní variantou (<picture>), rozměry proti posunu obsahu, líné načítání pod přehybem
export default function ResponsiveImage({ src, mobileSrc, photo, alt, width, height, priority = false, sx, imgSx, imgRef }: ResponsiveImageProps) {
  const positions = photo ? content.photos[photo] : undefined
  const position = positions?.position ?? 'center'
  const positionMobile = positions?.positionMobile ?? position
  // Mobilní výřez platí tam, kde se načítá mobilní fotka (stejná hranice jako <source>)
  const objectPosition = mobileSrc ? { xs: positionMobile, sm: position } : position

  const renderPicture = (pictureSx: SxProps<Theme> | undefined, currentPosition: typeof objectPosition, ref: Ref<HTMLImageElement> | undefined) => (
    <Box component="picture" sx={{ display: 'block', ...pictureSx }}>
      {mobileSrc && <source media="(max-width: 599px)" srcSet={mobileSrc} />}
      <Box
        component="img"
        ref={ref}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : undefined}
        draggable={false}
        sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: currentPosition, ...imgSx }}
      />
    </Box>
  )

  if (PhotoPositionEditor && photo) {
    const variants = [{ src, label: photo, position }]
    if (mobileSrc) variants.push({ src: mobileSrc, label: `${photo} (mobil)`, position: positionMobile })
    return (
      <Suspense fallback={renderPicture(sx, objectPosition, imgRef)}>
        <PhotoPositionEditor variants={variants} sx={sx}>
          {({ position: edited, imgRef: editorRef }) =>
            renderPicture({ width: '100%', height: '100%' }, edited, (el: HTMLImageElement | null) => {
              editorRef(el)
              assignRef(imgRef, el)
            })
          }
        </PhotoPositionEditor>
      </Suspense>
    )
  }

  return renderPicture(sx, objectPosition, imgRef)
}
