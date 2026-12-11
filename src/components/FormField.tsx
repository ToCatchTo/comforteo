import type { ChangeEvent, InputHTMLAttributes } from 'react'
import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'
import FieldError from '@/components/FieldError'
import content from '@/content/content'
import { text } from '@/theme/textStyles'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'

interface FormFieldProps {
  name: string
  label: string
  value: string
  onChange: (value: string) => void
  required?: boolean
  error?: string
  // Text pod polem (počítadlo znaků)
  hint?: string
  multiline?: boolean
  placeholder?: string
  maxLength?: number
  type?: InputHTMLAttributes<HTMLInputElement>['type']
  autoComplete?: string
  inputMode?: InputHTMLAttributes<HTMLInputElement>['inputMode']
  sx?: SxProps<Theme>
}

// Pole formuláře v šedé „pilulce“: popisek uvnitř pole, při vyplnění se zmenší nahoru
export default function FormField({
  name,
  label,
  value,
  onChange,
  required = false,
  error,
  hint,
  multiline = false,
  placeholder,
  maxLength,
  type = 'text',
  autoComplete,
  inputMode,
  sx,
}: FormFieldProps) {
  const id = `field-${name}`
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined
  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(event.target.value)

  const fieldStyle = {
    ...text.input,
    display: 'block',
    width: '100%',
    boxSizing: 'border-box',
    m: 0,
    border: 0,
    borderRadius: '30px',
    bgcolor: colors.grey,
    color: colors.blue,
    // Chyba: červený rámeček uvnitř pilulky
    boxShadow: error ? `inset 0 0 0 2px ${colors.error}` : 'none',
    appearance: 'none',
    transition: 'box-shadow 0.2s ease',
    '&::placeholder': { color: colors.blue, opacity: 1 },
    '@media (hover: hover)': { '&:hover': { boxShadow: error ? `inset 0 0 0 2px ${colors.error}` : `inset 0 0 0 1px ${colors.blue}` } },
    '&:focus-visible': { outline: `3px solid ${colors.blue}`, outlineOffset: '2px', boxShadow: 'none' },
  }

  return (
    <Box sx={{ position: 'relative', ...sx }}>
      {multiline ? (
        <>
          {/* Víceřádkové pole: popisek nahoře, nápověda jako placeholder pod ním */}
          <Box
            component="label"
            htmlFor={id}
            sx={{
              ...text.input,
              // Mobil: popisek 14/21 a vnitřní okraj 25 px podle návrhu
              fontSize: { xs: '14px', md: '16px' },
              lineHeight: { xs: '21px', md: '25px' },
              position: 'absolute',
              top: { xs: '22px', md: '18px' },
              left: { xs: '25px', md: '36px' },
              right: { xs: '25px', md: '36px' },
              zIndex: 1,
              pointerEvents: 'none',
            }}
          >
            {required && <span aria-hidden="true">{content.form.required}</span>}
            {label}
          </Box>
          <Box
            component="textarea"
            id={id}
            name={name}
            value={value}
            onChange={handleChange}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            placeholder={placeholder}
            maxLength={maxLength}
            rows={6}
            sx={{
              ...fieldStyle,
              minHeight: '238px',
              resize: 'vertical',
              pt: { xs: '43px', md: '46px' },
              px: { xs: '25px', md: '36px' },
              pb: '18px',
              fontSize: { xs: '14px', md: '16px' },
              lineHeight: { xs: '21px', md: '25px' },
            }}
          />
        </>
      ) : (
        <>
          <Box
            component="input"
            id={id}
            name={name}
            type={type}
            value={value}
            onChange={handleChange}
            required={required}
            autoComplete={autoComplete}
            inputMode={inputMode}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            // Mezera jako placeholder: CSS pozná prázdné pole (:placeholder-shown)
            placeholder=" "
            sx={{
              ...fieldStyle,
              height: '59px',
              pt: '22px',
              pb: '4px',
              px: fluid(30, 32),
              // Popisek se zmenší nahoru při focusu nebo vyplnění
              '&:focus + label, &:not(:placeholder-shown) + label': { top: '9px', fontSize: '12px', lineHeight: '16px' },
            }}
          />
          <Box
            component="label"
            htmlFor={id}
            sx={{
              ...text.input,
              position: 'absolute',
              top: '17px',
              left: fluid(30, 32),
              right: '24px',
              overflow: 'hidden',
              whiteSpace: 'nowrap',
              textOverflow: 'ellipsis',
              pointerEvents: 'none',
              transition: 'top 0.15s ease, font-size 0.15s ease',
              '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
            }}
          >
            {required && <span aria-hidden="true">{content.form.required}</span>}
            {label}
          </Box>
        </>
      )}
      {hint && (
        <Box id={hintId} sx={{ mt: '6px', px: '32px', fontSize: '12px', lineHeight: '18px', textAlign: 'right' }}>
          {hint}
        </Box>
      )}
      <FieldError id={errorId} message={error} />
    </Box>
  )
}
