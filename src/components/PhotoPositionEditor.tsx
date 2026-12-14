import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react'
import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'
import { clearPosition, formatPosition, loadPosition, parsePosition, savePosition } from '@/utils/photoPosition'

// DOČASNÝ nástroj jen pro dev režim: ladění výřezu fotek (object-position) tažením myší.
// Načítá se přes lazy import jen při import.meta.env.DEV, do produkčního buildu se nedostane.
// Až budou hodnoty v content.ts, editor se zase odpojí.

export interface PhotoVariant {
  // Adresa fotky (u <picture> desktop a mobilní výřez zvlášť)
  src: string
  // Název do štítku, podle něj se hodnota zapíše do content.ts
  label: string
  // Výchozí hodnota z content.ts
  position: string
}

interface PhotoPositionEditorProps {
  variants: PhotoVariant[]
  // Styl obalu (přebírá roli původního obalu fotky)
  sx?: SxProps<Theme>
  // Vykreslí fotku: object-position a ref na <img> dodá editor
  children: (photo: { position: string; imgRef: (el: HTMLImageElement | null) => void }) => ReactNode
}

const absolute = (src: string) => new URL(src, window.location.href).href

// Varianta podle skutečně načtené fotky (currentSrc), před načtením podle šířky okna jako <source> v ResponsiveImage
function pickVariant(variants: PhotoVariant[], img: HTMLImageElement | null): PhotoVariant {
  const current = img?.currentSrc
  if (current) {
    const match = variants.find((variant) => absolute(variant.src) === current)
    if (match) return match
  }
  if (variants.length > 1 && window.matchMedia('(max-width: 599px)').matches) return variants[1]
  return variants[0]
}

export default function PhotoPositionEditor({ variants, sx, children }: PhotoPositionEditorProps) {
  // <img> jako stav: setter je stabilní ref callback, změnu fotky zachytí efekt
  const [img, setImg] = useState<HTMLImageElement | null>(null)
  const [variant, setVariant] = useState(() => pickVariant(variants, null))
  const [position, setPosition] = useState(() => loadPosition(variant.src) ?? variant.position)
  // Po tažení nespustit kliknutí (fotky v odkazech, např. karty kolekcí)
  const justDragged = useRef(false)
  const drag = useRef<{ moved: boolean; startX: number; startY: number; from: { x: number; y: number }; overflowX: number; overflowY: number } | null>(null)

  // Po načtení (i po přepnutí mobil/desktop) převezme hodnotu pro skutečně zobrazenou fotku
  useEffect(() => {
    if (!img) return
    const sync = () => {
      const next = pickVariant(variants, img)
      if (next.src === variant.src) return
      setVariant(next)
      setPosition(loadPosition(next.src) ?? next.position)
    }
    if (img.complete) sync()
    img.addEventListener('load', sync)
    return () => img.removeEventListener('load', sync)
  }, [img, variants, variant.src])

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!img || event.button !== 0 || !img.naturalWidth) return
    // Rozměry bez transformace (přiblížení při posunu na úvodu)
    const boxW = img.clientWidth
    const boxH = img.clientHeight
    const scale = Math.max(boxW / img.naturalWidth, boxH / img.naturalHeight)
    event.currentTarget.setPointerCapture(event.pointerId)
    event.preventDefault()
    drag.current = {
      moved: false,
      startX: event.clientX,
      startY: event.clientY,
      from: parsePosition(position),
      overflowX: img.naturalWidth * scale - boxW,
      overflowY: img.naturalHeight * scale - boxH,
    }
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const state = drag.current
    if (!state) return
    // Fotka jde za kurzorem: posun doprava zmenšuje procento (ukáže se víc z levé části)
    const dx = event.clientX - state.startX
    const dy = event.clientY - state.startY
    const x = state.overflowX > 0 ? state.from.x - (dx / state.overflowX) * 100 : state.from.x
    const y = state.overflowY > 0 ? state.from.y - (dy / state.overflowY) * 100 : state.from.y
    state.moved = true
    setPosition(formatPosition({ x, y }))
  }

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const state = drag.current
    if (!state) return
    drag.current = null
    event.currentTarget.releasePointerCapture(event.pointerId)
    // Jen kliknutí bez tažení nic neukládá
    if (state.moved) savePosition(variant.src, position)
    justDragged.current = state.moved
  }

  const reset = () => {
    clearPosition(variant.src)
    setPosition(variant.position)
  }

  return (
    <Box
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onDragStart={(event) => event.preventDefault()}
      onClickCapture={(event) => {
        if (!justDragged.current) return
        justDragged.current = false
        event.preventDefault()
        event.stopPropagation()
      }}
      sx={{
        position: 'relative',
        display: 'block',
        cursor: 'grab',
        '&:active': { cursor: 'grabbing' },
        touchAction: 'none',
        userSelect: 'none',
        outline: '2px dashed #FF2D95',
        outlineOffset: '-2px',
        ...sx,
      }}
    >
      {children({ position, imgRef: setImg })}
      <Box
        // Štítek: název fotky, aktuální hodnota a návrat na výchozí
        onPointerDown={(event) => event.stopPropagation()}
        sx={{
          position: 'absolute',
          top: '8px',
          left: '8px',
          zIndex: 30,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          px: '10px',
          py: '4px',
          borderRadius: '6px',
          bgcolor: 'rgba(0, 0, 0, 0.75)',
          color: '#fff',
          font: '12px/18px monospace',
          cursor: 'default',
          userSelect: 'text',
        }}
      >
        <span>
          {variant.label}: {position}
        </span>
        <Box
          component="button"
          type="button"
          onClick={reset}
          disabled={position === variant.position}
          sx={{ font: 'inherit', color: 'inherit', bgcolor: 'rgba(255,255,255,0.2)', border: 0, borderRadius: '4px', px: '6px', cursor: 'pointer', '&:disabled': { opacity: 0.4, cursor: 'default' } }}
        >
          zpět
        </Box>
      </Box>
    </Box>
  )
}
