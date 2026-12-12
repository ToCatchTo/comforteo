import { useId, useRef, useState, type ReactNode } from 'react'
import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'
import content from '@/content/content'
import { SolidArrowDownIcon } from '@/components/icons/Icons'
import { text } from '@/theme/textStyles'
import { colors } from '@/theme/theme'

interface ExpandableTextProps {
  children: ReactNode
  // Výška sbaleného textu na mobilu
  collapsedHeight?: number
  sx?: SxProps<Theme>
}

// Text sbalený na mobilu s tlačítkem „Více“ / „Méně“, na desktopu vždy celý
export default function ExpandableText({ children, collapsedHeight = 272, sx }: ExpandableTextProps) {
  const [expanded, setExpanded] = useState(false)
  const [fullHeight, setFullHeight] = useState<number | null>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const id = useId()
  const { more, less } = content.collections

  const toggle = () => {
    setFullHeight(innerRef.current?.scrollHeight ?? null)
    setExpanded((value) => !value)
  }

  return (
    <Box sx={sx}>
      <Box
        id={id}
        sx={{
          position: 'relative',
          overflow: { xs: 'hidden', md: 'visible' },
          maxHeight: { xs: expanded ? (fullHeight ? `${fullHeight}px` : 'none') : `${collapsedHeight}px`, md: 'none' },
          transition: 'max-height 0.45s ease',
          // Bílý závoj s krytím 0,72 nad tlačítkem „Více“ (podle návrhu)
          '&::after': {
            content: '""',
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '104px',
            bgcolor: 'rgba(255, 255, 255, 0.72)',
            pointerEvents: 'none',
            opacity: expanded ? 0 : 1,
            // Rozbalení: závoj hned plynule zmizí; sbalení: objeví se až po dojetí výšky, aby nebylo vidět, jak se posouvá
            transition: expanded ? 'opacity 0.25s ease' : 'opacity 0.35s ease 0.45s',
            display: { xs: 'block', md: 'none' },
          },
        }}
      >
        <div ref={innerRef}>{children}</div>
      </Box>
      <Box
        component="button"
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={toggle}
        sx={{
          ...text.more,
          display: { xs: 'inline-flex', md: 'none' },
          alignItems: 'center',
          gap: '16px',
          minHeight: '44px',
          mt: '17px',
          p: 0,
          border: 0,
          bgcolor: 'transparent',
          color: colors.blue,
          textDecoration: 'underline',
          textUnderlineOffset: '4px',
          cursor: 'pointer',
        }}
      >
        {expanded ? less : more}
        <SolidArrowDownIcon
          size="20px"
          sx={{ transform: expanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s ease' }}
        />
      </Box>
    </Box>
  )
}
