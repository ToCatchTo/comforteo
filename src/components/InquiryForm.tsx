import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'
import { Link as RouterLink, useNavigate, useSearchParams } from 'react-router-dom'
import { ApiError } from '@/api/client'
import { endpoints, sendInquiry } from '@/api/endpoints'
import type { Consent } from '@/api/types'
import FieldError from '@/components/FieldError'
import FormField from '@/components/FormField'
import PillButton from '@/components/PillButton'
import content, { type Interest } from '@/content/content'
import { useFetch } from '@/hooks/useFetch'
import { useRecaptcha } from '@/hooks/useRecaptcha'
import { hoverUnderline } from '@/theme/interactions'
import { inlineLink, text, visuallyHidden } from '@/theme/textStyles'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'
import {
  MESSAGE_MAX_LENGTH,
  validateInquiry,
  type InquiryErrors,
  type InquiryField,
  type InquiryValues,
} from '@/utils/validateInquiry'

// Pořadí polí pro přesun focusu na první chybu
const FIELD_ORDER: InquiryField[] = ['name', 'project', 'email', 'phone', 'message', 'consents']

// Úvodní věta zprávy podle tlačítka, ze kterého návštěvník přišel (?zajem=…)
function initialMessage(interest: string | null) {
  const { interests } = content
  return interest && interest in interests ? `${interests[interest as Interest]} ` : ''
}

// Souhlas, když se seznam z API nenačte (nebo ho backend ještě nemá): jen povinný, posílá se jako consent: true
const FALLBACK_CONSENTS: Consent[] = [
  {
    code: 'gdpr',
    label: content.form.consentFallbackLabel,
    required: true,
    documentTitle: null,
    documentHtml: null,
    documentUrl: null,
    version: 0,
  },
]

const consentInputId = (code: string) => `field-consent-${code}`

// Adresa dokumentu: soubor z adminu, stránka webu, nebo text z adminu na obecné stránce
function documentHref({ code, documentUrl, documentHtml }: Consent) {
  if (documentUrl) return documentUrl
  const { form } = content
  return form.consentDetails[code]?.path ?? (documentHtml ? `${form.consentDocumentPath}/${encodeURIComponent(code)}` : null)
}

// Odkaz z popisku souhlasu: otevře se v novém panelu, aby se neztratil rozepsaný formulář
function NewTabLink({ to, children }: { to: string; children: ReactNode }) {
  const body = (
    <>
      {children}
      <Box component="span" sx={visuallyHidden}>
        {content.form.newTab}
      </Box>
    </>
  )
  // Soubor z adminu má celou adresu, stránky webu jdou přes router
  return to.startsWith('/') ? (
    <Box component={RouterLink} to={to} target="_blank" rel="noopener" sx={inlineLink}>
      {body}
    </Box>
  ) : (
    <Box component="a" href={to} target="_blank" rel="noopener" sx={inlineLink}>
      {body}
    </Box>
  )
}

// Popisek z adminu s odkazem na dokument: na slovech podle návrhu, jinak za popiskem
function ConsentLabel({ consent }: { consent: Consent }) {
  const { label, documentTitle } = consent
  const href = documentHref(consent)
  if (!href) return label
  const linkText = content.form.consentDetails[consent.code]?.linkText
  const index = linkText ? label.indexOf(linkText) : -1
  if (!linkText || index < 0) {
    return (
      <>
        {label} <NewTabLink to={href}>{documentTitle || content.form.consentDocument}</NewTabLink>
      </>
    )
  }
  return (
    <>
      {label.slice(0, index)}
      <NewTabLink to={href}>{linkText}</NewTabLink>
      {label.slice(index + linkText.length)}
    </>
  )
}

interface ConsentCheckboxProps {
  code: string
  checked: boolean
  onChange: (checked: boolean) => void
  required?: boolean
  error?: string
  children: ReactNode
  // Úprava zalomení a odsazení textu
  textSx?: SxProps<Theme>
  sx?: SxProps<Theme>
}

// Zaškrtávací políčko souhlasu: kulaté podle návrhu, nativní input (klávesnice, čtečky)
function ConsentCheckbox({ code, checked, onChange, required = false, error, children, textSx, sx }: ConsentCheckboxProps) {
  const id = consentInputId(code)
  const errorId = `${id}-error`
  return (
    <Box sx={sx}>
      <Box component="label" htmlFor={id} sx={{ ...text.consent, display: 'flex', alignItems: 'flex-start', gap: '11px', cursor: 'pointer' }}>
        <Box
          component="input"
          type="checkbox"
          id={id}
          name="consents"
          value={code}
          checked={checked}
          onChange={(event) => onChange((event.target as HTMLInputElement).checked)}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          sx={{
            appearance: 'none',
            flexShrink: 0,
            width: '26px',
            height: '26px',
            m: 0,
            mt: { xs: '4px', md: '-3px' },
            border: `1px solid ${error ? colors.error : colors.blue}`,
            borderRadius: '50%',
            bgcolor: colors.grey,
            cursor: 'pointer',
            display: 'grid',
            placeContent: 'center',
            // Dotykový cíl 44 × 44 px kolem 26px kroužku
            position: 'relative',
            '&::after': { content: '""', position: 'absolute', inset: '-9px' },
            '&::before': {
              content: '""',
              width: '12px',
              height: '7px',
              border: `2px solid ${colors.white}`,
              borderTop: 0,
              borderRight: 0,
              transform: 'translateY(-2px) rotate(-45deg)',
              opacity: 0,
            },
            '&:checked': { bgcolor: colors.blue, borderColor: colors.blue },
            '&:checked::before': { opacity: 1 },
            '&:focus-visible': { outline: `3px solid ${colors.blue}`, outlineOffset: '3px' },
          }}
        />
        <Box component="span" sx={textSx}>
          {children}
        </Box>
      </Box>
      <FieldError id={errorId} message={error} />
    </Box>
  )
}

// Kontaktní formulář poptávky (POST /api/inquiries, reCAPTCHA v3, honeypot)
export default function InquiryForm() {
  const { form, paths, contact } = content
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const getRecaptchaToken = useRecaptcha('inquiry')
  const formRef = useRef<HTMLFormElement>(null)
  const summaryRef = useRef<HTMLDivElement>(null)

  const [values, setValues] = useState<InquiryValues>(() => ({
    name: '',
    project: '',
    email: '',
    phone: '',
    message: initialMessage(searchParams.get('zajem')),
    consents: [],
  }))
  const [website, setWebsite] = useState('')
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [submitError, setSubmitError] = useState<'recaptcha' | 'tooManyRequests' | 'server' | null>(null)
  const [rateLimitDetail, setRateLimitDetail] = useState<string | null>(null)
  const [sending, setSending] = useState(false)

  // Souhlasy z adminu; než se načtou a při chybě jen povinný souhlas
  const { data: loadedConsents } = useFetch<Consent[]>(endpoints.consents)
  const consents = loadedConsents ?? FALLBACK_CONSENTS
  const requiredConsents = consents.filter((consent) => consent.required).map((consent) => consent.code)
  const missingConsents = requiredConsents.filter((code) => !values.consents.includes(code))

  const toggleConsent = (code: string) => (checked: boolean) => {
    const next = values.consents.filter((item) => item !== code)
    if (checked) next.push(code)
    setValues((prev) => ({ ...prev, consents: next }))
    // Chyba zmizí, až jsou zaškrtnuté všechny povinné
    if (errors.consents && requiredConsents.every((item) => next.includes(item))) setErrors((prev) => ({ ...prev, consents: undefined }))
  }

  const setField = (field: Exclude<InquiryField, 'consents'>) => (value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    // Chyba pole zmizí při opravě
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  // Focus na první chybné pole
  const focusFirstError = (fieldErrors: InquiryErrors) => {
    const first = FIELD_ORDER.find((field) => fieldErrors[field])
    const selector = first === 'consents' && missingConsents.length > 0 ? `[name="consents"][value="${missingConsents[0]}"]` : `[name="${first}"]`
    if (first) formRef.current?.querySelector<HTMLElement>(selector)?.focus()
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (sending) return
    setSubmitError(null)

    const fieldErrors = validateInquiry(values, requiredConsents)
    setErrors(fieldErrors)
    if (Object.keys(fieldErrors).length > 0) {
      focusFirstError(fieldErrors)
      return
    }

    setSending(true)
    let recaptchaToken: string
    try {
      recaptchaToken = await getRecaptchaToken()
    } catch {
      setSending(false)
      setSubmitError('recaptcha')
      return
    }

    try {
      const { consents: checked, ...fieldValues } = values
      await sendInquiry({
        ...fieldValues,
        name: values.name.trim(),
        email: values.email.trim(),
        // Bez seznamu z API přechodný starší tvar (API.md), jinak kódy zaškrtnutých souhlasů
        ...(loadedConsents
          ? { consents: loadedConsents.map((consent) => consent.code).filter((code) => checked.includes(code)) }
          : { consent: true as const }),
        recaptchaToken,
        website,
      })
      window.umami?.track('formular-odeslan')
      navigate(paths.sent, { state: { sent: true } })
    } catch (error) {
      setSending(false)
      if (error instanceof ApiError && error.status === 422 && error.problem?.violations) {
        const { recaptchaToken: recaptchaErrors, ...violations } = error.problem.violations
        const serverErrors: InquiryErrors = {}
        for (const [field, messages] of Object.entries(violations)) {
          if (FIELD_ORDER.includes(field as InquiryField)) serverErrors[field as InquiryField] = messages[0]
        }
        setErrors(serverErrors)
        if (recaptchaErrors?.length) setSubmitError('recaptcha')
        focusFirstError(serverErrors)
        if (Object.keys(serverErrors).length === 0 && !recaptchaErrors?.length) setSubmitError('server')
      } else if (error instanceof ApiError && error.status === 429) {
        setRateLimitDetail(error.problem?.detail ?? null)
        setSubmitError('tooManyRequests')
      } else {
        setSubmitError('server')
      }
    }
  }

  const hasFieldErrors = Object.values(errors).some(Boolean)
  const { fields } = form

  return (
    <Box component="form" ref={formRef} noValidate onSubmit={handleSubmit} aria-busy={sending || undefined} sx={{ color: colors.blue }}>
      {/* Souhrn chyb jen pro čtečky (vizuálně stačí chyby u polí) */}
      <Box ref={summaryRef} aria-live="assertive" sx={visuallyHidden}>
        {hasFieldErrors && form.errors.summary}
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: '1fr', lg: 'repeat(2, minmax(0, 1fr))' },
          columnGap: '22px',
          rowGap: { xs: '17px', md: '21px' },
        }}
      >
        <FormField
          name="name"
          label={fields.name.label}
          value={values.name}
          onChange={setField('name')}
          required
          error={errors.name}
          autoComplete="name"
        />
        <FormField
          name="project"
          label={fields.project.label}
          value={values.project}
          onChange={setField('project')}
          error={errors.project}
          autoComplete="organization"
        />
        <FormField
          name="email"
          label={fields.email.label}
          value={values.email}
          onChange={setField('email')}
          required
          error={errors.email}
          type="email"
          autoComplete="email"
          inputMode="email"
        />
        <FormField
          name="phone"
          label={fields.phone.label}
          value={values.phone}
          onChange={setField('phone')}
          required
          error={errors.phone}
          type="tel"
          autoComplete="tel"
          inputMode="tel"
        />
        <FormField
          name="message"
          label={fields.message.label}
          value={values.message}
          onChange={setField('message')}
          required
          error={errors.message}
          multiline
          placeholder={fields.message.placeholder}
          maxLength={MESSAGE_MAX_LENGTH}
          sx={{ gridColumn: '1 / -1' }}
        />
      </Box>

      {/* Ochrana proti robotům: pole, které člověk nevidí a nevyplní */}
      <Box
        component="input"
        name="website"
        value={website}
        onChange={(event) => setWebsite((event.target as HTMLInputElement).value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        sx={{ position: 'absolute', left: '-10000px', width: '1px', height: '1px', opacity: 0 }}
      />

      {/* Souhlasy z adminu, vzhled podle návrhu */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: { xs: '10px', md: '20px' } }}>
        <Box>
          {consents.map((consent, index) => {
            const { code, required } = consent
            const requiredMessage = code === 'gdpr' ? form.errors.consentRequired : form.errors.consentRequiredOther
            return (
              <ConsentCheckbox
                key={code}
                code={code}
                checked={values.consents.includes(code)}
                onChange={toggleConsent(code)}
                required={required}
                error={errors.consents && missingConsents.includes(code) ? requiredMessage : undefined}
                // Další řádky odsazené pod text za hvězdičkou jako v návrhu
                textSx={{
                  maxWidth: { xs: '274px', md: 'none' },
                  whiteSpace: { lg: 'pre-line' },
                  pl: { lg: '10px' },
                  textIndent: { lg: required ? '-10px' : 0 },
                }}
                sx={index > 0 ? { mt: { xs: '17px', md: '21px' } } : undefined}
              >
                {required && <span aria-hidden="true">{form.required} </span>}
                {form.consentDetails[code]?.intro}
                <ConsentLabel consent={consent} />
              </ConsentCheckbox>
            )
          })}
          {/* Chyba souhlasů z API, která nepatří k nezaškrtnutému políčku */}
          <FieldError id="field-consents-error" message={missingConsents.length === 0 ? errors.consents : undefined} />
        </Box>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'center', mt: { xs: '81px', md: fluid(81, 64) } }}>
        {/* Odeslat: text 90 → 110 px od levého okraje, šipka u pravého okraje (podle návrhu) */}
        <PillButton
          label={{ strong: sending ? form.sending : form.submit }}
          type="submit"
          variant="dark"
          loading={sending}
          sx={{ pl: fluid(90, 110), pr: fluid(8, 28) }}
        />
      </Box>

      {/* Chyby odeslání */}
      <Box aria-live="assertive" sx={{ '&:empty': { display: 'none' }, mt: '20px', textAlign: 'center' }}>
        {submitError && (
          <Box sx={{ color: colors.error, fontSize: '15px', lineHeight: '22px', fontWeight: 500 }}>
            {submitError === 'recaptcha' && form.errors.recaptcha}
            {submitError === 'tooManyRequests' && (rateLimitDetail || form.errors.tooManyRequests)}
            {submitError === 'server' && (
              <>
                {form.errors.server}{' '}
                <Box component="a" href={contact.phoneHref} sx={{ ...hoverUnderline, color: 'inherit', fontWeight: 700 }}>
                  {contact.phone}
                </Box>
                {', '}
                <Box component="a" href={contact.emailHref} sx={{ ...hoverUnderline, color: 'inherit', fontWeight: 700 }}>
                  {contact.email}
                </Box>
              </>
            )}
          </Box>
        )}
      </Box>

    </Box>
  )
}
