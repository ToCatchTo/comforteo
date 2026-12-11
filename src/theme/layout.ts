import { fluid } from '@/utils/fluid'

// Rozměry rozložení z návrhu (mobil 390 px, desktop 1920 px)
// Boční okraj obsahu na mobilu
export const mobileGutter = '35px'
// Šířka obsahu na mobilu (322 px na 390 px)
export const mobileWidth = `calc(100% - 2 * ${mobileGutter})`

export const layout = {
  // Hlavní obsah roztažený mezi hlavičku a patičku
  main: { flexGrow: 1, display: 'flex', flexDirection: 'column' } as const,
  // Boční okraj stránky (karty, menu, patička Matfix) – desktop 140 px
  pageGutter: { xs: mobileGutter, md: fluid(35, 140) },
  // Levý okraj textů – desktop 278 px
  contentGutter: { xs: mobileGutter, md: fluid(35, 278) },
  // Horní odsazení obsahu podstránek pod hlavičkou
  headerHeight: { xs: '190px', md: fluid(190, 285) },
  // Mřížka karet: 4 × 398 px, mezera 16 px
  cardGap: { xs: '24px', sm: '16px' },
  cardRadius: { xs: '24px', md: fluid(24, 43) },
  // Velké fotky se zaobleným rohem („kapka“)
  photoRadius: { xs: '60px', md: fluid(60, 174) },
  // Tlačítko 239 × 63 → 300 × 80
  button: { width: fluid(239, 300), height: fluid(63, 80) },
  // Logo v hlavičce: podstránky 83 → 138 px, úvod 154 → 281 px
  logo: { width: fluid(83, 138) },
  logoHome: { width: fluid(154, 281) },
  // Kotvy: odsazení pod horním okrajem okna
  anchorOffset: '96px',
}

// Mřížka úvodu podstránky: levý sloupec až 860 px, pravý 398 px (desktop)
export const heroGrid = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 860px) minmax(0, 398px)' },
  justifyContent: 'space-between',
  columnGap: fluid(24, 80),
}

// Odsazení úvodu podstránky (okraje a místo pro hlavičku)
export const heroPadding = {
  px: layout.contentGutter,
  pt: layout.headerHeight,
}
