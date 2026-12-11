import type { SxProps, Theme } from '@mui/material/styles'
import { fonts } from '@/theme/theme'
import { fluid } from '@/utils/fluid'

// Vizuálně skrytý prvek dostupný pro čtečky a roboty
export const visuallyHidden = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
} satisfies SxProps<Theme>

// Řez písma s plynulou velikostí a výškou řádku (mobil → desktop)
const style = (weight: number, size: [number, number], line: [number, number]) => ({
  fontFamily: fonts.sans,
  fontWeight: weight,
  fontSize: fluid(size[0], size[1]),
  lineHeight: fluid(line[0], line[1]),
})

// Typografické styly z návrhu (mobil 390 px → desktop 1920 px)
export const text = {
  heroTitle: style(700, [40, 83], [45, 105]),
  ctaTitle: style(700, [40, 50], [45, 70]),
  collectionTitle: style(700, [24, 56], [35, 70]),
  sectionTitle: style(700, [24, 30], [35, 46]),
  benefitTitle: style(700, [20, 30], [30, 46]),
  checkItem: style(700, [20, 30], [25, 55]),
  heroText: style(400, [16, 20], [25, 30]),
  ctaText: { ...style(500, [16, 24], [25, 35]), fontWeight: { xs: 400, md: 500 } },
  bodyLarge: style(500, [16, 20], [25, 30]),
  body: style(500, [16, 16], [25, 25]),
  cardTitle: style(500, [20, 30], [20, 46]),
  referenceTitle: style(500, [20, 30], [30, 46]),
  button: style(400, [15, 20], [23, 30]),
  nav: style(400, [20, 25], [30, 38]),
  mobileMenu: style(600, [20, 20], [55, 55]),
  breadcrumb: style(400, [16, 16], [25, 25]),
  quote: { ...style(600, [16, 20], [25, 30]), fontStyle: 'italic' },
  personName: { ...style(600, [24, 40], [35, 60]), fontWeight: { xs: 600, md: 300 } },
  personRole: style(400, [16, 20], [25, 30]),
  contactValue: style(300, [30, 30], [46, 46]),
  contactLabel: style(300, [16, 16], [20, 20]),
  footerHeading: style(600, [16, 16], [25, 25]),
  footerText: style(300, [16, 16], [25, 25]),
  footerLinks: style(300, [16, 16], [35, 40]),
  note: style(400, [16, 16], [25, 25]),
  input: style(400, [16, 16], [25, 25]),
  consent: style(400, [12, 14], [18, 21]),
  legal: style(300, [12, 14], [18, 21]),
  thanks: style(400, [28, 49], [36, 57]),
  more: style(500, [20, 20], [30, 30]),
} satisfies Record<string, SxProps<Theme>>

// Zalomení řádků z návrhu (\n) jen na desktopu, na mobilu text plyne
export const desktopLineBreaks = {
  whiteSpace: { xs: 'normal', md: 'pre-line' },
} satisfies SxProps<Theme>

// Podtržený odkaz v barvě textu
export const inlineLink = {
  color: 'inherit',
  textDecoration: 'underline',
  textUnderlineOffset: '2px',
  '@media (hover: hover)': { '&:hover': { textDecorationThickness: '2px' } },
} satisfies SxProps<Theme>
