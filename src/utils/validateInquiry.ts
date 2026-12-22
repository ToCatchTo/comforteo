import content from '@/content/content'

export type InquiryField = 'name' | 'project' | 'email' | 'phone' | 'message' | 'consents'

export interface InquiryValues {
  name: string
  project: string
  email: string
  phone: string
  message: string
  // Kódy zaškrtnutých souhlasů
  consents: string[]
}

export type InquiryErrors = Partial<Record<InquiryField, string>>

// Nejdelší zpráva podle API
export const MESSAGE_MAX_LENGTH = 5000

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// Číslice, mezery a +, aspoň 9 znaků (podle API)
const PHONE_PATTERN = /^\+?[\d\s]{9,}$/

// Klientská kontrola formuláře poptávky (stejná pravidla jako API), requiredConsents = kódy povinných souhlasů
export function validateInquiry(values: InquiryValues, requiredConsents: string[]): InquiryErrors {
  const { errors: messages } = content.form
  const errors: InquiryErrors = {}
  if (!values.name.trim()) errors.name = messages.nameRequired

  const email = values.email.trim()
  if (!email) errors.email = messages.emailRequired
  else if (!EMAIL_PATTERN.test(email)) errors.email = messages.emailInvalid

  const phone = values.phone.trim()
  if (!phone) errors.phone = messages.phoneRequired
  else if (!PHONE_PATTERN.test(phone) || phone.replace(/\D/g, '').length < 9) errors.phone = messages.phoneInvalid

  if (!values.message.trim()) errors.message = messages.messageRequired
  else if (values.message.length > MESSAGE_MAX_LENGTH) errors.message = messages.messageTooLong

  if (requiredConsents.some((code) => !values.consents.includes(code))) errors.consents = messages.consentRequired
  return errors
}
