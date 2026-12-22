// SEO texty stránek a údaje o provozovně pro strukturovaná data
import type { Collection, Reference } from '@/api/types'
import { collectionAnchor } from '@/api/types'
import content from '@/content/content'

// Kanonická adresa webu – DOČASNÁ, doména zatím není potvrzená (www vs. bez www)
// Stejná hodnota je v index.html (og:image), public/robots.txt, scripts/generate-sitemap.mjs a vite.config.ts (UMAMI_DOMAINS)
export const SITE_ORIGIN = 'https://comforteo.cz'
export const BRAND = content.brand.name
export const TITLE_SEPARATOR = ' – '
// Výchozí obrázek pro sdílení (1200 × 630)
export const DEFAULT_OG_IMAGE = '/images/og_default.jpg'
// Titulek domovské stránky za názvem značky
const HOME_TITLE = 'Hotelové postele, matrace a nábytek'

export interface SeoMeta {
  // Bez značky; prázdné = výchozí titulek domovské stránky
  title?: string
  // Cca 120–160 znaků
  description: string
}

const { paths, contact } = content

// Stránky podle cesty
export const SEO = {
  [paths.home]: {
    description:
      'Comforteo – prémiové hotelové postele, matrace, čela postelí a čalouněný nábytek od evropského výrobce. Osobní zastoupení v ČR.',
  },
  [paths.collections]: {
    title: 'Kolekce',
    description:
      'Hotelové boxspringy, matrace ve třech řadách, čalouněná čela postelí a sedačky Comforteo. Rozměry, látky a barvy na míru.',
  },
  [paths.about]: {
    title: 'O nás',
    description:
      'Comforteo v České republice osobně: oficiální zastoupení evropského výrobce čalouněného nábytku pro hotely, od vzorku po předání pokojů.',
  },
  [paths.references]: {
    title: 'Reference',
    description:
      'Hotely a resorty, kde už se na Comforteo spí a sedí. Výběr referencí z vybavení hotelových pokojů a lobby v Česku i v Evropě.',
  },
  [paths.contact]: {
    title: 'Kontakt',
    description: `Napište nám pár řádků o projektu, do 24 hodin se ozveme. Comforteo, Břetislav Jirotka, tel. ${contact.phone}, ${contact.email}.`,
  },
  [paths.privacy]: {
    title: 'Zásady ochrany osobních údajů',
    description:
      'Jak Comforteo zpracovává osobní údaje z kontaktního formuláře: účely, právní základy, doba uchování, příjemci a vaše práva podle GDPR.',
  },
  [paths.marketingConsent]: {
    title: 'Souhlas se zasíláním obchodních sdělení',
    description:
      'Podmínky souhlasu se zasíláním nabídek a akcí Comforteo e-mailem: jaké údaje, účel, doba trvání a jak souhlas kdykoli odvolat.',
  },
  [paths.sent]: {
    title: 'Odesláno',
    description: 'Děkujeme, vaše zadání je u nás. Comforteo se vám ozve do 24 hodin v pracovní dny.',
  },
} satisfies Record<string, SeoMeta>

export const NOT_FOUND_SEO: SeoMeta = {
  title: 'Stránka nenalezena',
  description: 'Hledaná stránka na webu Comforteo neexistuje. Pokračujte na úvodní stránku s kolekcemi hotelového vybavení.',
}

// Celý titulek stránky: "Comforteo – Kontakt"
export const formatTitle = (title?: string) => `${BRAND}${TITLE_SEPARATOR}${title ?? HOME_TITLE}`

// Údaje o zastoupení pro strukturovaná data
const LOCAL_BUSINESS = {
  types: ['Organization', 'LocalBusiness'],
  legalName: content.brand.legalName,
  taxId: '44393253',
  address: {
    streetAddress: 'Veselí 145',
    addressLocality: 'Veselí',
    postalCode: '535 01',
    addressCountry: 'CZ',
  },
  areaServed: 'CZ',
}

export const localBusinessJsonLd = () => ({
  '@type': LOCAL_BUSINESS.types,
  '@id': `${SITE_ORIGIN}/#business`,
  name: BRAND,
  legalName: LOCAL_BUSINESS.legalName,
  taxID: LOCAL_BUSINESS.taxId,
  url: SITE_ORIGIN,
  logo: `${SITE_ORIGIN}/images/icons/logo.svg`,
  image: `${SITE_ORIGIN}${DEFAULT_OG_IMAGE}`,
  telephone: contact.phone,
  email: contact.email,
  address: { '@type': 'PostalAddress', ...LOCAL_BUSINESS.address },
  areaServed: LOCAL_BUSINESS.areaServed,
  employee: { '@type': 'Person', name: content.representative.name, jobTitle: content.representative.role },
})

// Drobečková navigace podstránky (Úvod › stránka)
export const breadcrumbJsonLd = (name: string, path: string) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Úvod', item: `${SITE_ORIGIN}/` },
    { '@type': 'ListItem', position: 2, name, item: `${SITE_ORIGIN}${path}` },
  ],
})

// Seznam kolekcí na stránce Kolekce
export const collectionsJsonLd = (collections: Collection[]) => ({
  '@type': 'ItemList',
  name: 'Kolekce Comforteo',
  itemListElement: collections.map((collection, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: collection.title,
    url: `${SITE_ORIGIN}${paths.collections}#${collectionAnchor(collection)}`,
  })),
})

// Seznam referencí na stránce Reference
export const referencesJsonLd = (references: Reference[]) => ({
  '@type': 'ItemList',
  name: 'Reference Comforteo',
  itemListElement: references.map((reference, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: reference.name,
    ...(reference.url ? { url: reference.url } : {}),
  })),
})
