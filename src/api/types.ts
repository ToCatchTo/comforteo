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

export interface InquiryPayload {
  name: string
  project: string
  email: string
  phone: string
  message: string
  // Povinný souhlas se zpracováním osobních údajů (vždy true)
  consent: boolean
  // Nepovinný souhlas se zasíláním obchodních sdělení (true / false); backend zatím nepřijímá, viz DOC.md
  marketingConsent: boolean
  recaptchaToken: string
  // Honeypot, musí zůstat prázdný
  website: string
}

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
