import type { ReactNode } from 'react'
import { Box } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import content from '@/content/content'
import { inlineLink, visuallyHidden } from '@/theme/textStyles'

interface NewTabLinkProps {
  // Stránka webu, nebo celá adresa souboru z adminu
  to: string
  children: ReactNode
}

// Podtržený odkaz do nového panelu s upozorněním pro čtečky
export default function NewTabLink({ to, children }: NewTabLinkProps) {
  return (
    <Box component={RouterLink} to={to} target="_blank" rel="noopener" sx={inlineLink}>
      {children}
      <Box component="span" sx={visuallyHidden}>
        {content.form.newTab}
      </Box>
    </Box>
  )
}
