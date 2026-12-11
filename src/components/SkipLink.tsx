import { Box } from '@mui/material'
import content from '@/content/content'
import { colors } from '@/theme/theme'

// Odkaz „Přeskočit na obsah“, viditelný jen při ovládání klávesnicí
export default function SkipLink() {
  return (
    <Box
      component="a"
      href="#main"
      sx={{
        position: 'absolute',
        top: '8px',
        left: '8px',
        zIndex: 2000,
        px: '20px',
        py: '12px',
        borderRadius: '24px',
        bgcolor: colors.blue,
        color: colors.white,
        fontWeight: 600,
        textDecoration: 'none',
        transform: 'translateY(-200%)',
        '&:focus, &:focus-visible': { transform: 'none' },
      }}
    >
      {content.skipLink}
    </Box>
  )
}
