import { Box } from '@mui/material'
import content from '@/content/content'
import { hoverDarken } from '@/theme/interactions'
import { layout } from '@/theme/layout'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'

// Aktuální rok pro copyright (při načtení stránky)
const year = new Date().getFullYear()

// Černá lišta Matfix pod patičkou (rok dynamicky)
export default function MatfixBar() {
  const { matfix } = content
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        minHeight: '50px',
        pl: { xs: '18px', md: layout.pageGutter.md },
        pr: { xs: '22px', md: fluid(22, 151) },
        bgcolor: colors.black,
        color: colors.white,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: '8px', md: '12px' } }}>
        <Box component="img" src="/images/icons/copyright_icon.svg" alt="" width={20} height={20} sx={{ width: '20px', height: '20px' }} />
        <Box component="span" sx={{ fontSize: '10px', lineHeight: '14px', fontWeight: 300 }}>
          <Box component="span" sx={{ display: { xs: 'inline', md: 'none' } }}>
            {matfix.madeByMobile(year)}
          </Box>
          <Box component="span" sx={{ display: { xs: 'none', md: 'inline' } }}>
            {matfix.madeBy}
          </Box>
        </Box>
      </Box>
      <Box
        component="a"
        href={matfix.url}
        target="_blank"
        rel="noopener"
        aria-label={matfix.linkLabel}
        sx={{ display: 'flex', alignItems: 'flex-end', gap: '9px', minHeight: '44px', py: '12px', boxSizing: 'border-box', ...hoverDarken }}
      >
        <Box component="img" src="/images/icons/matfix_logo.svg" alt="" width={58} height={15} sx={{ width: '57.6px', height: '15px' }} />
        <Box component="img" src="/images/icons/matfix_link_icon.svg" alt="" width={20} height={20} sx={{ width: '19.5px', height: '20px' }} />
      </Box>
    </Box>
  )
}
