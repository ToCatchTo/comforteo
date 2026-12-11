import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Box } from '@mui/material'
import { Link as RouterLink, NavLink, useLocation } from 'react-router-dom'
import content from '@/content/content'
import Logo from '@/components/Logo'
import MatfixBar from '@/components/MatfixBar'
import PillButton from '@/components/PillButton'
import { CloseCircleIcon } from '@/components/icons/Icons'
import { useModalFocus } from '@/hooks/useModalFocus'
import { hoverDarken } from '@/theme/interactions'
import { layout } from '@/theme/layout'
import { text } from '@/theme/textStyles'
import { colors } from '@/theme/theme'

export const MENU_ID = 'mobile-menu'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

// Celoobrazovkové modré menu pro mobil a tablet
export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const { pathname, search } = useLocation()
  const { nav, paths, brand } = content
  useModalFocus(open, panelRef, onClose)

  // Zavření po změně stránky
  const lastLocation = useRef(pathname + search)
  useEffect(() => {
    if (lastLocation.current !== pathname + search) {
      lastLocation.current = pathname + search
      onClose()
    }
  }, [pathname, search, onClose])

  // Pozadí neaktivní a bez posouvání, dokud je menu otevřené
  useEffect(() => {
    if (!open) return
    const root = document.getElementById('root')
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    root?.setAttribute('inert', '')
    root?.setAttribute('aria-hidden', 'true')
    return () => {
      document.body.style.overflow = overflow
      root?.removeAttribute('inert')
      root?.removeAttribute('aria-hidden')
    }
  }, [open])

  if (!open) return null

  return createPortal(
    <Box
      ref={panelRef}
      id={MENU_ID}
      // Vlastní modální panel (focus, Escape, inert pozadí řeší useModalFocus)
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
      role="dialog"
      aria-modal="true"
      aria-label={nav.mobileMenuLabel}
      tabIndex={-1}
      data-surface="dark"
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 1300,
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        '@supports (height: 100dvh)': { minHeight: '100dvh' },
        overflowY: 'auto',
        bgcolor: colors.blue,
        color: colors.white,
        '@keyframes menuIn': { from: { opacity: 0, transform: 'translateY(-12px)' }, to: { opacity: 1, transform: 'none' } },
        animation: 'menuIn 0.25s ease-out',
        '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        '&:focus': { outline: 'none' },
      }}
    >
      <Box sx={{ position: 'relative', flexGrow: 1, pb: '48px' }}>
        <Box
          component={RouterLink}
          to={paths.home}
          aria-label={brand.homeLinkLabel}
          sx={{ position: 'absolute', top: '78px', left: layout.contentGutter.xs, width: '83px', display: 'block' }}
        >
          <Logo variant="white" decorative />
        </Box>
        <Box
          component="button"
          type="button"
          aria-label={nav.closeMenu}
          onClick={onClose}
          sx={{
            position: 'absolute',
            top: '90px',
            right: { xs: '49px', md: layout.pageGutter.md },
            width: '60px',
            height: '60px',
            p: 0,
            border: 0,
            borderRadius: '50%',
            bgcolor: 'transparent',
            color: colors.white,
            cursor: 'pointer',
            ...hoverDarken,
            '@media (max-width: 359px)': { right: '20px' },
          }}
        >
          <CloseCircleIcon size="60px" />
        </Box>

        <Box component="nav" aria-label={nav.label} sx={{ pt: '240px' }}>
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', textAlign: 'center' }}>
            {nav.items.map((item) => (
              <li key={item.to}>
                <Box
                  component={NavLink}
                  to={item.to}
                  end
                  sx={{
                    ...text.mobileMenu,
                    display: 'inline-block',
                    minWidth: '44px',
                    color: colors.white,
                    textDecoration: 'none',
                    textUnderlineOffset: '6px',
                    '&[aria-current="page"]': { textDecoration: 'underline' },
                  }}
                >
                  {item.label}
                </Box>
              </li>
            ))}
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: '90px', px: layout.contentGutter.xs }}>
          <PillButton label={nav.mobileCta.label} to={nav.mobileCta.to} variant="light" />
        </Box>
      </Box>
      <MatfixBar />
    </Box>,
    document.body,
  )
}
