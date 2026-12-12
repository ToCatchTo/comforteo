import { createTheme } from '@mui/material/styles'
import { fluid } from '@/utils/fluid'

// Barvy podle XD návrhu
export const colors = {
  blue: '#183F60',
  beige: '#D0C5B7',
  // Podklad navigační pilulky (béžová s krytím 0,75 podle návrhu)
  beigePill: 'rgba(208, 197, 183, 0.75)',
  brown: '#6A5F50',
  grey: '#EAEAEA',
  white: '#FFFFFF',
  black: '#000000',
  shadow: 'rgba(0, 0, 0, 0.16)',
  error: '#B3261E',
}

// Překryv úvodní fotky podle návrhu: desktop zleva doprava do plné #6A5F50 (XD míchá bez přednásobení, proto mezistupně)
export const heroGradient = 'linear-gradient(90deg, rgba(184, 173, 159, 0.23) 0%, rgba(145, 134, 120, 0.62) 50%, #6A5F50 100%)'
// Mobil: plná #6A5F50 vlevo, od 80 % šířky průhledná
export const heroGradientMobile = 'linear-gradient(270deg, rgba(208, 197, 183, 0) 19.5%, #6A5F50 100%)'

export const fonts = {
  sans: '"Poppins", "Segoe UI", Arial, sans-serif',
}

// Viditelný focus pro ovládání klávesnicí
const focusRing = {
  outline: `3px solid ${colors.blue}`,
  outlineOffset: '3px',
  boxShadow: `0 0 0 6px ${colors.white}`,
}

const theme = createTheme({
  palette: {
    primary: { main: colors.blue, contrastText: colors.white },
    secondary: { main: colors.beige },
    error: { main: colors.error },
    background: { default: colors.white },
    text: { primary: colors.blue },
  },
  typography: {
    fontFamily: fonts.sans,
  },
  breakpoints: {
    values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          WebkitTextSizeAdjust: '100%',
          '@media (prefers-reduced-motion: no-preference)': { scrollBehavior: 'smooth' },
          // Desktop: kotvy nezajedou pod pevnou pilulku navigace (horní odsazení + výška pilulky + 24 px)
          '@media (min-width: 1200px)': { scrollPaddingTop: `calc(${fluid(40, 80)} + ${fluid(72, 96)} + 24px)` },
        },
        body: {
          color: colors.blue,
          overflowX: 'hidden',
          WebkitTapHighlightColor: 'transparent',
        },
        'img, svg': { maxWidth: '100%' },
        ':focus': { outline: 'none' },
        ':focus-visible': focusRing,
        // Prvky na tmavém podkladu mají bílý focus
        '[data-surface="dark"] :focus-visible': { outlineColor: colors.white, boxShadow: `0 0 0 6px ${colors.blue}` },
        // Odznak reCAPTCHA zůstává viditelný (Google dovoluje skrýt ho jen s textem pod formulářem, ten byl odebrán)
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            animationDuration: '0.01ms !important',
            animationIterationCount: '1 !important',
            transitionDuration: '0.01ms !important',
            scrollBehavior: 'auto !important',
          },
        },
      },
    },
  },
})

export default theme
