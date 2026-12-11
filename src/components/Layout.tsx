import type { ReactNode } from 'react'
import { Box } from '@mui/material'
import CtaBox from '@/components/CtaBox'
import Footer from '@/components/Footer'
import Header, { type HeaderVariant } from '@/components/Header'
import SkipLink from '@/components/SkipLink'
import { layout } from '@/theme/layout'

interface LayoutProps {
  header: HeaderVariant
  children: ReactNode
  // Výzva „Plánujete obnovu pokojů…“ nad patičkou
  showCta?: boolean
  // Mezera nad výzvou [mobil, desktop] v px (v návrhu se liší podle stránky)
  ctaTop?: [number, number]
  // Vlastní konec stránky místo běžné patičky (Kontakt)
  footer?: ReactNode
}

// Kostra stránky: přeskočení na obsah, hlavička, obsah, výzva a patička
export default function Layout({ header, children, showCta = false, ctaTop, footer }: LayoutProps) {
  return (
    <Box sx={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SkipLink />
      <Header variant={header} />
      <Box component="main" id="main" tabIndex={-1} sx={{ ...layout.main, '&:focus': { outline: 'none' } }}>
        {children}
        {showCta && <CtaBox top={ctaTop} />}
      </Box>
      {footer ?? <Footer />}
    </Box>
  )
}
