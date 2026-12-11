import type { SxProps, Theme } from '@mui/material/styles'
import { keyframes } from '@emotion/react'

// Ztmavení klikatelných prvků při najetí myší
export const hoverDarken = {
  transition: 'filter 0.2s ease-out',
  '@media (hover: hover)': { '&:hover': { filter: 'brightness(0.88)' } },
} satisfies SxProps<Theme>

// Telefon, e-mail a odkazy patičky: podtržení
export const hoverUnderline = {
  color: 'inherit',
  textDecoration: 'none',
  textUnderlineOffset: '4px',
  '@media (hover: hover)': { '&:hover': { textDecoration: 'underline' } },
} satisfies SxProps<Theme>

// Najetí zespodu s prolnutím
const fadeUpKeyframes = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`

// Prolnutí
const fadeInKeyframes = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`

// Animace s volitelným zpožděním, vypnutá při omezení pohybu v systému
const animation = (frames: string, delay: number, duration: number, active: boolean) => ({
  opacity: active ? undefined : 0,
  animation: active ? `${frames} ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s both` : 'none',
  '@media (prefers-reduced-motion: reduce)': { opacity: 1, animation: 'none' },
})

export const fadeUp = (delay = 0, active = true) => animation(`${fadeUpKeyframes}`, delay, 0.8, active)
export const fadeIn = (delay = 0, active = true) => animation(`${fadeInKeyframes}`, delay, 0.9, active)

// Podtržení slova, které se vykreslí zleva doprava a cca po 5 s se opakuje
const underlineKeyframes = keyframes`
  0% { background-size: 0% 0.09em; background-position: 0 92%; }
  20% { background-size: 100% 0.09em; background-position: 0 92%; }
  80% { background-size: 100% 0.09em; background-position: 100% 92%; }
  96%, 100% { background-size: 0% 0.09em; background-position: 100% 92%; }
`

export const drawUnderline = {
  backgroundImage: 'linear-gradient(currentColor, currentColor)',
  backgroundRepeat: 'no-repeat',
  backgroundPosition: '0 92%',
  backgroundSize: '100% 0.09em',
  animation: `${underlineKeyframes} 5s ease-in-out 0.6s infinite both`,
  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
} satisfies SxProps<Theme>
