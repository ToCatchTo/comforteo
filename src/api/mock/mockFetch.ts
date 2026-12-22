// Náhrada fetch pro vývoj bez tokenu: odpovídá jako admin API
import { mockCollections, mockConsents, mockReferences } from '@/api/mock/data'

const DELAY_MS = 300

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

// Čekání s možností přerušení (AbortController)
const wait = (signal?: AbortSignal | null) =>
  new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, DELAY_MS)
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(new DOMException('Aborted', 'AbortError'))
    })
  })

export async function mockFetch(path: string, init: RequestInit = {}): Promise<Response> {
  await wait(init.signal)
  const method = (init.method ?? 'GET').toUpperCase()

  if (method === 'GET' && path === '/collections') return json(mockCollections)
  if (method === 'GET' && path === '/references') return json(mockReferences)
  if (method === 'GET' && path === '/consents') return json(mockConsents)
  if (method === 'GET' && path === '/ping') return json({ status: 'ok' })

  if (method === 'POST' && path === '/inquiries') {
    const body = JSON.parse(String(init.body ?? '{}')) as Record<string, unknown>
    // Serverová validace ve zkrácené podobě (pro vyzkoušení chybového stavu: e-mail na @chyba.cz)
    if (typeof body.email === 'string' && body.email.endsWith('@chyba.cz')) {
      return json(
        {
          title: 'Validation failed',
          status: 422,
          detail: 'Validation failed.',
          violations: { email: ['Tento e-mail nelze použít.'] },
        },
        422,
      )
    }
    // Povinné souhlasy musí být zaškrtnuté a kódy známé; starší consent: true znamená jen povinné souhlasy
    const codes = Array.isArray(body.consents) ? (body.consents as unknown[]) : null
    const valid = codes
      ? codes.every((code) => mockConsents.some((consent) => consent.code === code)) &&
        mockConsents.every((consent) => !consent.required || codes.includes(consent.code))
      : body.consent === true
    if (!valid) {
      const violations = { consents: ['Potvrďte prosím povinný souhlas.'] }
      return json({ title: 'Validation failed', status: 422, detail: 'Validation failed.', violations }, 422)
    }
    return json({ status: 'ok' }, 201)
  }

  return json({ title: 'Not Found', status: 404, detail: 'Neznámý endpoint.' }, 404)
}
