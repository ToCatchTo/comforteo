import { Box, CircularProgress } from '@mui/material'
import { text } from '@/theme/textStyles'

interface DataStateProps {
  loading: boolean
  error: Error | null
  empty: boolean
  texts: { loading: string; error: string; empty: string }
}

// Stav načítání dat z API: načítání, chyba, prázdný seznam
export default function DataState({ loading, error, empty, texts }: DataStateProps) {
  if (loading) {
    return (
      // Kolečko s popiskem uprostřed prostoru, kam se obsah načítá
      <Box component="output" sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', minHeight: '120px', textAlign: 'center', ...text.body }}>
        <CircularProgress size={24} aria-hidden="true" />
        {texts.loading}
      </Box>
    )
  }
  if (error || empty) {
    return (
      <Box component="p" role={error ? 'alert' : 'status'} sx={{ ...text.body, m: 0, py: '24px' }}>
        {error ? texts.error : texts.empty}
      </Box>
    )
  }
  return null
}
