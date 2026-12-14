// Výřez fotky (object-position): převod mezi textem a procenty, uložení při ladění v dev režimu

export interface PhotoPosition {
  // Vodorovně a svisle v procentech (0 = vlevo / nahoře, 100 = vpravo / dole)
  x: number
  y: number
}

const AXIS_X: Record<string, number> = { left: 0, right: 100 }
const AXIS_Y: Record<string, number> = { top: 0, bottom: 100 }

const clamp = (value: number) => Math.min(100, Math.max(0, value))

// Text object-position na procenta: umí klíčová slova v libovolném pořadí („center top“, „bottom left“)
// i procenta („30% 70%“); chybějící osa je center
export function parsePosition(value: string | null | undefined): PhotoPosition {
  const tokens = (value ?? '').trim().toLowerCase().split(/\s+/).filter(Boolean)
  let x: number | undefined
  let y: number | undefined
  // Hodnoty bez určené osy (procenta, center) se doplní v pořadí x, y
  const positional: number[] = []
  for (const token of tokens) {
    if (token in AXIS_X) x = AXIS_X[token]
    else if (token in AXIS_Y) y = AXIS_Y[token]
    else if (token === 'center') positional.push(50)
    else {
      const match = /^(-?\d+(?:\.\d+)?)%$/.exec(token)
      if (match) positional.push(Number(match[1]))
    }
  }
  for (const value of positional) {
    if (x === undefined) x = value
    else if (y === undefined) y = value
  }
  return { x: clamp(x ?? 50), y: clamp(y ?? 50) }
}

// Procenta na text pro CSS a pro content.ts (celá procenta)
export function formatPosition({ x, y }: PhotoPosition): string {
  return `${Math.round(clamp(x))}% ${Math.round(clamp(y))}%`
}

// Uložení v prohlížeči podle adresy fotky, aby nastavení přežilo obnovení stránky
const storageKey = (src: string) => `photo-position:${src}`

export function loadPosition(src: string): string | null {
  try {
    return localStorage.getItem(storageKey(src))
  } catch {
    return null
  }
}

export function savePosition(src: string, position: string): void {
  try {
    localStorage.setItem(storageKey(src), position)
  } catch {
    // Úložiště nedostupné: hodnota platí jen do obnovení stránky
  }
}

export function clearPosition(src: string): void {
  try {
    localStorage.removeItem(storageKey(src))
  } catch {
    // Úložiště nedostupné
  }
}

// Přiblížení fotky (CSS transform: scale s transform-origin podle výřezu): 1 až 3, krok 0,05
export const ZOOM_MIN = 1
export const ZOOM_MAX = 3
export const ZOOM_STEP = 0.05

export function parseZoom(value: string | number | null | undefined): number {
  const number = typeof value === 'number' ? value : Number.parseFloat(String(value ?? '').replace(',', '.'))
  if (!Number.isFinite(number)) return 1
  return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Number((Math.round(number / ZOOM_STEP) * ZOOM_STEP).toFixed(2))))
}

// Zoom na text (bez zbytečných nul: 1, 1.35)
export const formatZoom = (zoom: number): string => String(Number(parseZoom(zoom).toFixed(2)))

const zoomKey = (src: string) => `photo-zoom:${src}`

export function loadZoom(src: string): number | null {
  try {
    const value = localStorage.getItem(zoomKey(src))
    return value === null ? null : parseZoom(value)
  } catch {
    return null
  }
}

export function saveZoom(src: string, zoom: number): void {
  try {
    localStorage.setItem(zoomKey(src), formatZoom(zoom))
  } catch {
    // Úložiště nedostupné
  }
}

export function clearZoom(src: string): void {
  try {
    localStorage.removeItem(zoomKey(src))
  } catch {
    // Úložiště nedostupné
  }
}

// Styl <img> pro výřez a přiblížení: stejný v editoru (dev) i v produkci
export function photoStyle(position: string, zoom = 1) {
  return zoom > 1 ? { objectPosition: position, transform: `scale(${formatZoom(zoom)})`, transformOrigin: position } : { objectPosition: position }
}
