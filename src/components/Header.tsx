import { Fragment, useState } from 'react'
import { Box } from '@mui/material'
import { Link as RouterLink, NavLink } from 'react-router-dom'
import content from '@/content/content'
import Logo from '@/components/Logo'
import MobileMenu, { MENU_ID } from '@/components/MobileMenu'
import { MenuIcon } from '@/components/icons/Icons'
import { hoverDarken } from '@/theme/interactions'
import { layout } from '@/theme/layout'
import { text } from '@/theme/textStyles'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'

// Odsazení a výška pilulky (stejné hodnoty má scroll-padding v theme.ts)
const NAV_TOP = fluid(40, 80)
const NAV_HEIGHT = fluid(72, 96)

export type HeaderVariant = 'home' | 'photo' | 'light'

interface HeaderProps {
  // home: logo je v hero, photo: bílé logo přes fotku, light: modré logo na bílé
  variant: HeaderVariant
}

// Pilulka navigace (desktop): pevná pozice vpravo nahoře. Šířka podle obsahu s mezerami z návrhu, doleva se roztáhne,
// kolik potřebuje; jen kde je v hlavičce logo, smí sahat nejvýš k logu (pak se zmenší mezery mezi položkami, ne pod 20 px)
const pillPosition = { position: 'fixed', top: NAV_TOP, right: layout.pageGutter } as const
const pillList = (withLogo: boolean) =>
  ({
    display: 'flex',
    alignItems: 'center',
    width: 'max-content',
    maxWidth: withLogo
      ? `calc(100% - ${layout.pageGutter.md} - ${layout.contentGutter.md} - ${layout.logo.width} - 32px)`
      : `calc(100% - 2 * ${layout.pageGutter.md})`,
    height: NAV_HEIGHT,
    m: 0,
    pl: fluid(40, 89),
    pr: fluid(40, 98),
    listStyle: 'none',
  }) as const
// Mezera mezi položkami: podle návrhu, smrskne se jen při nedostatku místa
const pillGap = { flexShrink: 1, width: fluid(20, 103), minWidth: '20px' } as const
const pillItem = { ...text.nav, display: 'inline-block', py: '8px', whiteSpace: 'nowrap' } as const

// Hlavička: logo, navigační „pilulka“ (desktop) a pevné kruhové tlačítko menu (mobil a tablet)
export default function Header({ variant }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { nav, paths, brand } = content
  const overPhoto = variant !== 'light'
  // Na úvodu je logo v hero, v hlavičce ne
  const withLogo = variant !== 'home'

  // Hlavička bez z-indexu: nesmí být samostatná vrstva, aby se pilulka mohla násobit (multiply) s fotkou pod ní
  return (
    <Box component="header" sx={{ position: 'absolute', top: 0, left: 0, right: 0 }}>
      {variant !== 'home' && (
        <Box
          component={RouterLink}
          to={paths.home}
          aria-label={brand.homeLinkLabel}
          sx={{
            position: 'absolute',
            top: { xs: '78px', md: fluid(78, 58) },
            left: layout.contentGutter,
            width: layout.logo.width,
            zIndex: 10,
            display: 'block',
            ...hoverDarken,
          }}
        >
          <Logo variant={overPhoto ? 'white' : 'blue'} decorative />
        </Box>
      )}

      {/* Desktop: navigace v pilulce vpravo nahoře, při posunu stránky zůstává na místě */}
      <Box component="nav" aria-label={nav.label} sx={{ display: { xs: 'none', md: 'block' } }}>
        {/* Podklad pilulky podle návrhu: béžová s krytím 0,75 v režimu násobení (multiply); text je bílý nad ním (kontrast nesplňuje WCAG AA, viz DOC.md).
            Podklad je samostatná pevná vrstva s neviditelnou kopií položek (stejná velikost jako seznam): pevná pozice dělá vlastní vrstvu,
            takže násobení musí mít přímo ten prvek, ne jeho rodič */}
        <Box
          aria-hidden="true"
          sx={{
            ...pillPosition,
            ...pillList(withLogo),
            zIndex: 20,
            borderRadius: '48px',
            bgcolor: colors.beigePill,
            mixBlendMode: 'multiply',
            '& > *': { visibility: 'hidden' },
          }}
        >
          {nav.items.map((item, index) => (
            <Fragment key={item.to}>
              {index > 0 && <Box sx={pillGap} />}
              <Box component="span" sx={pillItem}>
                {item.label}
              </Box>
            </Fragment>
          ))}
        </Box>
        <Box component="ul" sx={{ ...pillPosition, ...pillList(withLogo), zIndex: 21 }}>
          {nav.items.map((item, index) => (
            <Fragment key={item.to}>
              {index > 0 && <Box component="li" aria-hidden="true" sx={pillGap} />}
              <li>
                <Box
                  component={NavLink}
                  to={item.to}
                  end
                  sx={{
                    ...pillItem,
                    color: colors.white,
                    textDecoration: 'none',
                    textUnderlineOffset: '3px',
                    textDecorationThickness: '1px',
                    // Prostor pro podklad při najetí myší (záporný okraj, rozložení pilulky se nemění)
                    px: '12px',
                    mx: '-12px',
                    borderRadius: '48px',
                    transition: 'background-color 0.2s ease-out',
                    // Najetí myší: podtržení a jemný tmavší zaoblený podklad; text zůstává bílý a čitelný na světlém i tmavém pozadí
                    '@media (hover: hover)': { '&:hover': { textDecoration: 'underline', bgcolor: 'rgba(0, 0, 0, 0.18)' } },
                  }}
                >
                  {item.label}
                </Box>
              </li>
            </Fragment>
          ))}
        </Box>
      </Box>

      {/* Mobil a tablet: pevné tlačítko menu */}
      <Box
        component="button"
        type="button"
        aria-label={nav.openMenu}
        aria-expanded={menuOpen}
        aria-controls={MENU_ID}
        onClick={() => setMenuOpen(true)}
        sx={{
          display: { xs: 'flex', md: 'none' },
          position: 'fixed',
          top: '90px',
          right: { xs: '49px', md: layout.pageGutter.md },
          zIndex: 20,
          alignItems: 'center',
          justifyContent: 'center',
          width: '60px',
          height: '60px',
          p: 0,
          border: `1px solid ${colors.white}`,
          borderRadius: '50%',
          bgcolor: colors.blue,
          color: colors.white,
          cursor: 'pointer',
          ...hoverDarken,
          '@media (max-width: 359px)': { right: '20px' },
        }}
      >
        <MenuIcon size="27px" sx={{ height: '20px' }} />
      </Box>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </Box>
  )
}
