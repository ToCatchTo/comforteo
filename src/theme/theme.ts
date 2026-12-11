import { createTheme } from '@mui/material/styles'

// Barvy podle XD návrhu
export const colors = {
  blue: '#183F60',
  beige: '#D0C5B7',
  // Tmavší odstíny béžové jen pro text na bílé (kontrast WCAG)
  beigeTextLarge: '#A28F77',
  beigeText: '#7F6E57',
  brown: '#6A5F50',
  grey: '#EAEAEA',
  white: '#FFFFFF',
  black: '#000000',
  shadow: 'rgba(0, 0, 0, 0.16)',
  error: '#B3261E',
}

// Překryv úvodní fotky zleva doprava
export const heroGradient = 'linear-gradient(90deg, rgba(208, 197, 183, 0) 0%, rgba(106, 95, 80, 0.85) 100%)'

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
        // Odznak reCAPTCHA je skrytý, pod formulářem je povinný text o reCAPTCHA
        '.grecaptcha-badge': { visibility: 'hidden' },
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
