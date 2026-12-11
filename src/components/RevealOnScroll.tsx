import type { ReactNode } from 'react'
import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'
import { useInView } from '@/hooks/useInView'
import { fadeUp } from '@/theme/interactions'

interface RevealOnScrollProps {
  children: ReactNode
  delay?: number
  component?: React.ElementType
  sx?: SxProps<Theme>
}

// Najetí obsahu zespodu při prvním zobrazení ve viewportu
export default function RevealOnScroll({ children, delay = 0, component = 'div', sx }: RevealOnScrollProps) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  return (
    <Box ref={ref} component={component} sx={{ ...fadeUp(delay, inView), ...sx } as SxProps<Theme>}>
      {children}
    </Box>
  )
}
