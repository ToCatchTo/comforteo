import { Fragment, type ReactNode } from 'react'
import { Box } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import content from '@/content/content'
import { inlineLink, visuallyHidden } from '@/theme/textStyles'

// Odkaz z textu: interní cesta přes router, e-mail přes mailto, web v novém panelu
function TextLink({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith('/')) {
    return (
      <Box component={RouterLink} to={href} sx={inlineLink}>
        {children}
      </Box>
    )
  }
  const external = href.startsWith('http')
  return (
    <Box component="a" href={href} sx={inlineLink} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
      {external && <Box component="span" sx={visuallyHidden}>{content.form.newTab}</Box>}
    </Box>
  )
}

// **tučně** nebo [popisek](adresa)
const TOKEN = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g

// Převod textu s jednoduchými značkami na prvky (bez HTML z obsahu)
export default function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = []
  let last = 0
  for (const match of text.matchAll(TOKEN)) {
    const index = match.index ?? 0
    if (index > last) parts.push(text.slice(last, index))
    if (match[1] !== undefined) {
      parts.push(
        <Box component="strong" key={index} sx={{ fontWeight: 700 }}>
          {match[1]}
        </Box>,
      )
    } else {
      parts.push(
        <TextLink key={index} href={match[3]}>
          {match[2]}
        </TextLink>,
      )
    }
    last = index + match[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <Fragment>{parts}</Fragment>
}
