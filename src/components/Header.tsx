import { useState } from 'react'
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

export type HeaderVariant = 'home' | 'photo' | 'light'

interface HeaderProps {
  // home: logo je v hero, photo: bílé logo přes fotku, light: modré logo na bílé
  variant: HeaderVariant
}

// Hlavička: logo, navigační „pilulka“ (desktop) a pevné kruhové tlačítko menu (mobil a tablet)
export default function Header({ variant }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { nav, paths, brand } = content
  const overPhoto = variant !== 'light'

  return (
    <Box component="header" sx={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 }}>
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
            display: 'block',
            ...hoverDarken,
          }}
        >
          <Logo variant={overPhoto ? 'white' : 'blue'} decorative />
        </Box>
      )}

      {/* Desktop: navigace v pilulce vpravo nahoře */}
      <Box
        component="nav"
        aria-label={nav.label}
        sx={{
          display: { xs: 'none', lg: 'block' },
          position: 'absolute',
          top: fluid(40, 80),
          right: layout.pageGutter,
          borderRadius: '48px',
          // Podklad pilulky podle návrhu; text v modré kvůli kontrastu (bílá na béžové nevyhoví WCAG)
          bgcolor: overPhoto ? 'rgba(208, 197, 183, 0.9)' : colors.beige,
        }}
      >
        <Box
          component="ul"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: fluid(20, 103),
            height: fluid(72, 96),
            m: 0,
            px: fluid(40, 89),
            listStyle: 'none',
          }}
        >
          {nav.items.map((item) => (
            <li key={item.to}>
              <Box
                component={NavLink}
                to={item.to}
                end
                sx={{
                  ...text.nav,
                  display: 'inline-block',
                  py: '8px',
                  color: colors.blue,
                  textDecoration: 'none',
                  textUnderlineOffset: '6px',
                  textDecorationThickness: '1px',
                  whiteSpace: 'nowrap',
                  '&[aria-current="page"]': { textDecoration: 'underline' },
                  '@media (hover: hover)': { '&:hover': { textDecoration: 'underline' } },
                }}
              >
                {item.label}
              </Box>
            </li>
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
          display: { xs: 'flex', lg: 'none' },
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
