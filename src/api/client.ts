import type { ApiProblem } from '@/api/types'

// Adresa backend API a přístupový token z prostředí (vkládají se při buildu)
export const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')
const API_TOKEN = import.meta.env.VITE_API_TOKEN ?? ''

// Bez tokenu web používá zkušební data ve tvaru API (src/api/mock)
export const USE_MOCK = !API_TOKEN

// Chyba odpovědi API s kódem a případnými chybami polí
export class ApiError extends Error {
  status: number
  problem: ApiProblem | null
  retryAfter: number | null

  constructor(status: number, problem: ApiProblem | null, retryAfter: number | null = null) {
    super(problem?.detail || `API ${status}`)
    this.name = 'ApiError'
    this.status = status
    this.problem = problem
    this.retryAfter = retryAfter
  }
}

// Požadavek na API s autentizační hlavičkou (cesta bez /api, např. /collections)
export async function apiFetch(path: string, init: RequestInit = {}): Promise<Response> {
  if (USE_MOCK) {
    const { mockFetch } = await import('@/api/mock/mockFetch')
    return mockFetch(path, init)
  }
  const headers = new Headers(init.headers)
  headers.set('X-AUTH-TOKEN', API_TOKEN)
  if (!headers.has('Accept')) headers.set('Accept', 'application/json')
  return fetch(`${API_URL}/api${path}`, { ...init, headers })
}

// Převod neúspěšné odpovědi na ApiError
async function toError(res: Response): Promise<ApiError> {
  let problem: ApiProblem | null = null
  try {
    problem = (await res.json()) as ApiProblem
  } catch {
    problem = null
  }
  const retry = Number(res.headers.get('Retry-After'))
  return new ApiError(res.status, problem, Number.isFinite(retry) && retry > 0 ? retry : null)
}

export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  const res = await apiFetch(path, { signal })
  if (!res.ok) throw await toError(res)
  return (await res.json()) as T
}

export async function apiPost<T>(path: string, body: unknown, signal?: AbortSignal): Promise<T> {
  const res = await apiFetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  })
  if (!res.ok) throw await toError(res)
  return (await res.json()) as T
}
