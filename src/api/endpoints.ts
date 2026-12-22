import { apiPost } from '@/api/client'
import type { InquiryPayload } from '@/api/types'

// Cesty endpointů admin API
export const endpoints = {
  collections: '/collections',
  references: '/references',
  consents: '/consents',
  inquiries: '/inquiries',
} as const

// Odeslání poptávky z kontaktního formuláře
export const sendInquiry = (payload: InquiryPayload) => apiPost<{ status: string }>(endpoints.inquiries, payload)
