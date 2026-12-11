import { Box, CircularProgress } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'
import { Link as RouterLink } from 'react-router-dom'
import type { ButtonLabel } from '@/content/content'
import { CircleArrowIcon } from '@/components/icons/Icons'
import { hoverDarken } from '@/theme/interactions'
import { layout } from '@/theme/layout'
import { text, visuallyHidden } from '@/theme/textStyles'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'

interface PillButtonProps {
  label: ButtonLabel
  // Interní odkaz (React Router)
  to?: string
  // Externí odkaz (např. PDF)
  href?: string
  newWindow?: boolean
  // Doplňující text jen pro čtečky (např. „PDF, otevře se v novém okně“)
  srHint?: string
  type?: 'button' | 'submit'
  variant?: 'light' | 'dark'
  centered?: boolean
  loading?: boolean
  disabled?: boolean
  sx?: SxProps<Theme>
}

// Zaoblené tlačítko s tučným začátkem textu a šipkou v kruhu
export default function PillButton({
  label,
  to,
  href,
  newWindow = false,
  srHint,
  type = 'button',
  variant = 'light',
  centered = false,
  loading = false,
  disabled = false,
  sx,
}: PillButtonProps) {
  const isLight = variant === 'light'
  // Šipka na mobilu podle návrhu: bílá tlačítka (CTA box, menu) 20 px, modrá (Kolekce, O nás, Kontakt) 50 px; desktop 25 px
  const mobileArrow = isLight ? 20 : 50
  const style = {
    ...text.button,
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: centered ? 'center' : 'space-between',
    gap: '8px',
    boxSizing: 'border-box',
    minWidth: layout.button.width,
    maxWidth: '100%',
    minHeight: layout.button.height,
    // Odsazení podle návrhu (text 16 → 20 px od okraje, šipka 12 px od pravého okraje)
    pl: centered ? fluid(44, 56) : fluid(16, 20),
    pr: '12px',
    // Modrá tlačítka mají na mobilu šipku 50 px, tlačítko musí zůstat 63 px vysoké
    py: isLight ? '8px' : '6px',
    border: 0,
    borderRadius: '40px',
    bgcolor: isLight ? colors.white : colors.blue,
    color: isLight ? colors.blue : colors.white,
    boxShadow: `0 3px 6px ${colors.shadow}`,
    textAlign: 'left',
    textDecoration: 'none',
    cursor: 'pointer',
    ...hoverDarken,
    '&:disabled': { cursor: 'default', filter: 'none' },
    ...sx,
  } as SxProps<Theme>

  const inner = (
    <>
      <Box component="span" sx={{ flex: centered ? '0 1 auto' : '1 1 auto' }}>
        <Box component="strong" sx={{ fontWeight: 700 }}>
          {label.strong}
        </Box>
        {label.rest}
        {srHint && (
          <Box component="span" sx={visuallyHidden}>
            {` ${srHint}`}
          </Box>
        )}
      </Box>
      {loading ? (
        <CircularProgress size={isLight ? 20 : 30} thickness={5} sx={{ color: 'inherit', flexShrink: 0 }} aria-hidden="true" />
      ) : (
        <CircleArrowIcon size={fluid(mobileArrow, 25)} sx={{ flexShrink: 0, ...(centered ? { ml: fluid(20, 28) } : {}) }} />
      )}
    </>
  )

  if (to) {
    return (
      <Box component={RouterLink} to={to} sx={style}>
        {inner}
      </Box>
    )
  }
  if (href) {
    return (
      <Box component="a" href={href} target={newWindow ? '_blank' : undefined} rel={newWindow ? 'noopener' : undefined} sx={style}>
        {inner}
      </Box>
    )
  }
  return (
    <Box component="button" type={type} disabled={disabled || loading} aria-busy={loading || undefined} sx={style}>
      {inner}
    </Box>
  )
}
