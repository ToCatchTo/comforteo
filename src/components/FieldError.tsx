import { Box } from '@mui/material'
import { colors } from '@/theme/theme'

// Chybová hláška u pole formuláře (propojená přes aria-describedby)
export default function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <Box id={id} sx={{ mt: '6px', px: '20px', color: colors.error, fontSize: '14px', lineHeight: '20px', fontWeight: 500 }}>
      {message}
    </Box>
  )
}
