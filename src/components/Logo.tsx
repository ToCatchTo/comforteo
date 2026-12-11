import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'
import content from '@/content/content'

interface LogoProps {
  variant?: 'blue' | 'white'
  // Logo jako obrázek uvnitř odkazu: alt nese název odkazu
  decorative?: boolean
  sx?: SxProps<Theme>
}

// Logo Comforteo HOTEL collection (SVG z návrhu, poměr 199,8 × 201,1)
export default function Logo({ variant = 'blue', decorative = false, sx }: LogoProps) {
  return (
    <Box
      component="img"
      src={variant === 'white' ? '/images/icons/logo_white.svg' : '/images/icons/logo.svg'}
      alt={decorative ? '' : content.brand.logoAlt}
      width={200}
      height={201}
      sx={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '199.8 / 201.1', ...sx }}
    />
  )
}
