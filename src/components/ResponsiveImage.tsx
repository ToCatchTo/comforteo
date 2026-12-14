import { useEffect, useState } from 'react'
import type { CSSProperties, Ref } from 'react'
import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'
import content from '@/content/content'

interface ResponsiveImageProps {
  src: string
  // Výřez pro telefony do 600 px
  mobileSrc?: string
  // Klíč výřezu a přiblížení v content.photos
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

interface Focus {
  x: number
  y: number
  zoom: number
}

// Nastaví ref, ať je funkce, nebo objekt
function assignRef<T>(ref: Ref<T> | undefined, value: T | null) {
  if (typeof ref === 'function') ref(value)
  else if (ref) (ref as { current: T | null }).current = value
}

// Výřez (object-position) a přiblížení (scale kolem stejného bodu, přesah ořízne overflow obalu)
const photoStyle = (position: string, zoom: number) => ({
  objectPosition: position,
  transform: zoom > 1 ? `scale(${zoom})` : 'none',
  transformOrigin: position,
})

const DESKTOP = '(min-width: 900px)'

// Desktopový rámeček mění poměr stran se šířkou okna, procenta by ukázala pokaždé jiný kus fotky.
// Bod fotky focus (zlomek šířky a výšky) se proto drží ve středu rámečku při daném přiblížení;
// u okraje fotky se posun zastaví, aby nevznikl prázdný pruh.
function useDesktopFocus(img: HTMLImageElement | null, focus: Focus | undefined) {
  const [style, setStyle] = useState<CSSProperties | undefined>(undefined)
  useEffect(() => {
    if (!img || !focus) return
    const media = window.matchMedia(DESKTOP)
    const update = () => {
      if (!media.matches || !img.naturalWidth) {
        setStyle(undefined)
        return
      }
      const boxW = img.clientWidth
      const boxH = img.clientHeight
      // Fotka vykreslená přes cover (bez přiblížení); scale kolem 0 0 pak zvětší levou horní část img na celý rámeček
      const cover = Math.max(boxW / img.naturalWidth, boxH / img.naturalHeight)
      const w = img.naturalWidth * cover
      const h = img.naturalHeight * cover
      const clamp = (value: number, min: number) => Math.min(0, Math.max(min, value))
      // object-position v px: bod focus po zvětšení přesně ve středu rámečku, u okraje fotky se posun zastaví
      const x = clamp(boxW / (2 * focus.zoom) - focus.x * w, boxW / focus.zoom - w)
      const y = clamp(boxH / (2 * focus.zoom) - focus.y * h, boxH / focus.zoom - h)
      setStyle({ objectPosition: `${x.toFixed(1)}px ${y.toFixed(1)}px`, transformOrigin: '0 0', transform: `scale(${focus.zoom})` })
    }
    const observer = new ResizeObserver(update)
    observer.observe(img)
    img.addEventListener('load', update)
    media.addEventListener('change', update)
    return () => {
      observer.disconnect()
      img.removeEventListener('load', update)
      media.removeEventListener('change', update)
    }
  }, [img, focus])
  return focus ? style : undefined
}

// Fotka s mobilní variantou (<picture>), rozměry proti posunu obsahu, líné načítání pod přehybem
export default function ResponsiveImage({ src, mobileSrc, photo, alt, width, height, priority = false, sx, imgSx, imgRef }: ResponsiveImageProps) {
  const p = photo ? content.photos[photo] : undefined
  const [img, setImg] = useState<HTMLImageElement | null>(null)
  const focusStyle = useDesktopFocus(img, p?.focus)
  // Tři pásma: mobil do 599 px (xs), tablet 600–899 px (sm), desktop od 900 px (md); chybějící pásmo převezme hodnotu širšího
  const desktop = photoStyle(p?.position ?? 'center', p?.zoom ?? 1)
  const tablet = photoStyle(p?.positionTablet ?? p?.position ?? 'center', p?.zoomTablet ?? p?.zoom ?? 1)
  const mobile = photoStyle(p?.positionMobile ?? p?.positionTablet ?? p?.position ?? 'center', p?.zoomMobile ?? p?.zoomTablet ?? p?.zoom ?? 1)
  const photoSx = {
    ...mobile,
    '@media (min-width: 600px)': tablet,
    [`@media ${DESKTOP}`]: desktop,
  }

  return (
    // overflow: hidden ořízne přiblíženou fotku na rozměr rámečku
    <Box component="picture" sx={{ display: 'block', overflow: 'hidden', ...sx }}>
      {mobileSrc && <source media="(max-width: 599px)" srcSet={mobileSrc} />}
      <Box
        component="img"
        ref={(el: HTMLImageElement | null) => {
          setImg(el)
          assignRef(imgRef, el)
        }}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : undefined}
        style={focusStyle}
        sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', ...photoSx, ...imgSx }}
      />
    </Box>
  )
}
