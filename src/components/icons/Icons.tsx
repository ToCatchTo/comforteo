import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'

// Ikony z návrhu (vektory z XD), barva podle currentColor, pro čtečky skryté

interface IconProps {
  size?: number | string | Record<string, number | string>
  sx?: SxProps<Theme>
}

const Svg = ({ size = 25, sx, viewBox, children }: IconProps & { viewBox: string; children: React.ReactNode }) => (
  <Box
    component="svg"
    viewBox={viewBox}
    aria-hidden="true"
    focusable="false"
    sx={{ width: size, height: size, flexShrink: 0, display: 'block', fill: 'currentColor', ...sx }}
  >
    {children}
  </Box>
)

// Šipka doprava v kruhu (tlačítka, karty)
const ARROW_CIRCLE =
  'M12.5.78C18.97.78 24.22 6.03 24.22 12.5S18.97 24.22 12.5 24.22.78 18.97.78 12.5 6.03.78 12.5.78ZM12.5 25C19.4 25 25 19.4 25 12.5S19.4 0 12.5 0 0 5.6 0 12.5 5.6 25 12.5 25Zm1.06-8.71 3.52-3.51a.39.39 0 0 0 0-.55l-3.52-3.52a.39.39 0 0 0-.55 0 .39.39 0 0 0 0 .55l2.85 2.85H8.2a.39.39 0 0 0-.39.39c0 .21.18.39.39.39h7.65l-2.85 2.85a.39.39 0 0 0 0 .55c.15.15.4.15.55 0Z'

export const CircleArrowIcon = (props: IconProps) => (
  <Svg viewBox="0 0 25 25" {...props}>
    <path d={ARROW_CIRCLE} />
  </Svg>
)

// Šipka dolů v kruhu (kotvy v hero Kolekcí)
export const CircleArrowDownIcon = (props: IconProps) => (
  <Svg viewBox="0 0 25 25" {...props}>
    <path d={ARROW_CIRCLE} transform="rotate(90 12.5 12.5)" />
  </Svg>
)

// Plná šipka dolů v kruhu („Více“ na mobilu)
export const SolidArrowDownIcon = (props: IconProps) => (
  <Svg viewBox="0 0 20 20" {...props}>
    <path d="M10 20c5.52 0 10-4.48 10-10S15.52 0 10 0 0 4.48 0 10s4.48 10 10 10Zm-.66-5.27L6.21 11.6a.94.94 0 0 1 0-1.32.94.94 0 0 1 1.32 0l1.53 1.52V5.94a.94.94 0 0 1 1.87 0v5.86l1.53-1.52a.94.94 0 0 1 1.32 0 .94.94 0 0 1 0 1.32l-3.13 3.13a.94.94 0 0 1-1.32 0Z" />
  </Svg>
)

// Fajfka v kruhu (body na stránce O nás)
export const CheckCircleIcon = (props: IconProps) => (
  <Svg viewBox="0 0 30.59 30.59" {...props}>
    <path d="M15.3 30.59C6.85 30.59 0 23.74 0 15.3S6.85 0 15.3 0s15.29 6.85 15.29 15.3-6.85 15.29-15.29 15.29Zm0-29.63C7.38.96.96 7.38.96 15.3s6.42 14.34 14.34 14.34 14.34-6.42 14.34-14.34S23.21.96 15.3.96Zm5.82 8.62a.48.48 0 0 1 .67-.1c.21.14.26.45.1.66l-8.12 11.17a.48.48 0 0 1-.72.06l-4.3-4.3a.48.48 0 0 1 0-.68.48.48 0 0 1 .67 0l3.9 3.9 7.8-10.71Z" />
  </Svg>
)

// Ikona menu (tři čáry) pro kruhové tlačítko
export const MenuIcon = (props: IconProps) => (
  <Svg viewBox="0 0 27 20" {...props}>
    <rect width="27" height="2" rx="1" />
    <rect y="9" width="23" height="2" rx="1" />
    <rect y="18" width="19" height="2" rx="1" />
  </Svg>
)

// Křížek v kruhu (zavření mobilního menu)
export const CloseCircleIcon = (props: IconProps) => (
  <Svg viewBox="0 0 60 60" {...props}>
    <path d="M30 1.88C45.53 1.88 58.13 14.47 58.13 30S45.53 58.13 30 58.13 1.88 45.53 1.88 30 14.47 1.88 30 1.88ZM30 60c16.57 0 30-13.43 30-30S46.57 0 30 0 0 13.43 0 30s13.43 30 30 30ZM19.02 19.02a.95.95 0 0 0 0 1.32l9.64 9.65-9.64 9.64a.95.95 0 0 0 0 1.32.95.95 0 0 0 1.32 0l9.65-9.64 9.64 9.64a.95.95 0 0 0 1.32 0 .95.95 0 0 0 0-1.32l-9.64-9.64 9.64-9.65a.95.95 0 0 0 0-1.32.95.95 0 0 0-1.32 0l-9.64 9.64-9.65-9.64a.95.95 0 0 0-1.32 0Z" />
  </Svg>
)
