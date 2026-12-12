// Plynulé škálování pixelové hodnoty podle šířky viewportu pomocí CSS clamp().
// fluid(minPx, maxPx): minPx platí na MIN_VIEWPORT, maxPx na MAX_VIEWPORT, mezi tím lineárně.
// fluid(minPx, maxPx, fromViewport): minPx platí až od jiné šířky (např. 900 px pro prvky jen na desktopu).

// Referenční šířky viewportu podle návrhu (mobil → desktop)
const MIN_VIEWPORT = 390
const MAX_VIEWPORT = 1920

// Zaokrouhlení na 3 desetinná místa
const round = (n: number) => Math.round(n * 1000) / 1000

export function fluid(minPx: number, maxPx: number, fromViewport = MIN_VIEWPORT): string {
  // Stejné hodnoty není co interpolovat
  if (minPx === maxPx) return `${minPx}px`

  // Lineární funkce hodnota(šířka) = sklon * šířka + průsečík
  const slope = (maxPx - minPx) / (MAX_VIEWPORT - fromViewport)
  const interceptPx = minPx - slope * fromViewport
  const slopeVw = slope * 100

  // clamp() vyžaduje MIN ≤ MAX
  const lower = Math.min(minPx, maxPx)
  const upper = Math.max(minPx, maxPx)

  return `clamp(${lower}px, calc(${round(interceptPx)}px + ${round(slopeVw)}vw), ${upper}px)`
}

export default fluid
