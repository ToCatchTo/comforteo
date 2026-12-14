import { lazy, Suspense } from 'react'
import type { Ref } from 'react'
import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'
import content from '@/content/content'
import { photoStyle } from '@/utils/photoPosition'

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
  const zoom = positions?.zoom ?? 1
  const zoomMobile = positions?.zoomMobile ?? zoom
  // Mobilní výřez platí tam, kde se načítá mobilní fotka (stejná hranice jako <source>)
  const desktopStyle = photoStyle(position, zoom)
  const mobileStyle = photoStyle(positionMobile, zoomMobile)
  const photoSx = mobileSrc ? { ...mobileStyle, '@media (min-width: 600px)': { transform: 'none', ...desktopStyle } } : desktopStyle

  const renderPicture = (pictureSx: SxProps<Theme> | undefined, currentPhotoSx: object, ref: Ref<HTMLImageElement> | undefined) => (
    // overflow: hidden ořízne přiblíženou fotku (zoom) na rozměr rámečku
    <Box component="picture" sx={{ display: 'block', overflow: 'hidden', ...pictureSx }}>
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
        sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', ...currentPhotoSx, ...imgSx }}
      />
    </Box>
  )

  if (PhotoPositionEditor && photo) {
    const variants = [{ src, label: photo, position, zoom }]
    if (mobileSrc) variants.push({ src: mobileSrc, label: `${photo} (mobil)`, position: positionMobile, zoom: zoomMobile })
    return (
      <Suspense fallback={renderPicture(sx, photoSx, imgRef)}>
        <PhotoPositionEditor variants={variants} sx={sx}>
          {({ position: edited, zoom: editedZoom, imgRef: editorRef }) =>
            renderPicture({ width: '100%', height: '100%' }, photoStyle(edited, editedZoom), (el: HTMLImageElement | null) => {
              editorRef(el)
              assignRef(imgRef, el)
            })
          }
        </PhotoPositionEditor>
      </Suspense>
    )
  }

  return renderPicture(sx, photoSx, imgRef)
}
