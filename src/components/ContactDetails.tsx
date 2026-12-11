import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'
import content from '@/content/content'
import { hoverUnderline } from '@/theme/interactions'
import { text } from '@/theme/textStyles'

// Telefon a e-mail s popisky (patička, Kontakt)
export default function ContactDetails({ sx }: { sx?: SxProps<Theme> }) {
  const { contact } = content
  const items = [
    { label: contact.phoneLabel, value: contact.phone, href: contact.phoneHref },
    { label: contact.emailLabel, value: contact.email, href: contact.emailHref },
  ]
  return (
    <Box component="dl" sx={{ m: 0, ...sx }}>
      {items.map((item, index) => (
        <Box key={item.href} sx={{ mt: index === 0 ? 0 : '18px' }}>
          <Box component="dt" sx={{ ...text.contactLabel, mb: '-2px' }}>
            {item.label}
          </Box>
          <Box component="dd" sx={{ m: 0 }}>
            <Box
              component="a"
              href={item.href}
              sx={{ ...text.contactValue, ...hoverUnderline, display: 'inline-block', overflowWrap: 'anywhere', whiteSpace: { md: 'nowrap' } }}
            >
              {item.value}
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  )
}
