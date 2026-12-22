// Náhrada fetch pro vývoj bez tokenu: odpovídá jako admin API
import { mockCollections, mockReferences } from '@/api/mock/data'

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
    // Souhlas se zpracováním je povinný, souhlas s obchodními sděleními je boolean
    if (body.consent !== true || typeof body.marketingConsent !== 'boolean') {
      const violations: Record<string, string[]> = {}
      if (body.consent !== true) violations.consent = ['Souhlas je povinný.']
      if (typeof body.marketingConsent !== 'boolean') violations.marketingConsent = ['Hodnota musí být true nebo false.']
      return json({ title: 'Validation failed', status: 422, detail: 'Validation failed.', violations }, 422)
    }
    return json({ status: 'ok' }, 201)
  }

  return json({ title: 'Not Found', status: 404, detail: 'Neznámý endpoint.' }, 404)
}
