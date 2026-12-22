// Datové typy admin API (API.md v repozitáři)

export interface Collection {
  id: number
  // Nadpis kolekce (prostý text)
  title: string
  // HTML z editoru adminu (odstavce, tučné mezititulky, odrážky)
  text: string
  // PDF kolekce pro tlačítko „Prohlédnout kolekci“
  pdf: string | null
  image: string | null
  // Navrženo k doplnění do API: krátký název pro karty na úvodu a slug pro kotvu
  shortTitle?: string | null
  slug?: string | null
}

export interface Reference {
  id: number
  name: string
  // Web reference; null = název není odkaz
  url: string | null
  photo: string
}

// Souhlas pod formulářem (GET /api/consents), texty spravuje klient v adminu
export interface Consent {
  code: string
  // Text u políčka (prostý text)
  label: string
  required: boolean
  // Dokument k souhlasu: HTML text, nebo soubor (PDF), případně žádný
  documentTitle: string | null
  documentHtml: string | null
  documentUrl: string | null
  version: number
}

interface InquiryBase {
  name: string
  project: string
  email: string
  phone: string
  message: string
  recaptchaToken: string
  // Honeypot, musí zůstat prázdný
  website: string
}

// Souhlasy: kódy zaškrtnutých z GET /api/consents, nebo přechodný starší tvar (jen povinné souhlasy)
export type InquiryPayload = InquiryBase & ({ consents: string[] } | { consent: true })

// Chyba API ve tvaru {"title", "status", "detail", "violations"}
export interface ApiProblem {
  title?: string
  status: number
  detail?: string
  violations?: Record<string, string[]>
}

// Kotva sekce kolekce na stránce Kolekce
export const collectionAnchor = (collection: Collection) => collection.slug || `kolekce-${collection.id}`
// Krátký název kolekce (karty na úvodu, kotvy)
export const collectionShortTitle = (collection: Collection) => collection.shortTitle || collection.title
