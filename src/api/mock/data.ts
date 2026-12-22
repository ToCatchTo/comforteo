// Zkušební data ve tvaru admin API (texty z návrhu), do napojení na admin
import type { Collection, Consent, Reference } from '@/api/types'
import gdprHtml from '@/api/mock/documents/gdpr.html?raw'
import marketingHtml from '@/api/mock/documents/marketing.html?raw'
import collectionBeds from '@/api/mock/images/collection_beds.webp'
import collectionHeadboards from '@/api/mock/images/collection_headboards.webp'
import collectionMattresses from '@/api/mock/images/collection_mattresses.webp'
import collectionSofas from '@/api/mock/images/collection_sofas.webp'
import reference1 from '@/api/mock/images/reference_1.webp'
import reference2 from '@/api/mock/images/reference_2.webp'
import reference3 from '@/api/mock/images/reference_3.webp'
import reference4 from '@/api/mock/images/reference_4.webp'
import reference5 from '@/api/mock/images/reference_5.webp'
import reference6 from '@/api/mock/images/reference_6.webp'

// Testovací PDF místo souborů z adminu
const TEST_PDF = '/files/collection_test.pdf'

export const mockCollections: Collection[] = [
  {
    id: 1,
    title: 'Hotelové postele, které\nhosté zmíní v recenzi',
    shortTitle: 'Hotelové postele',
    slug: 'postele',
    text:
      '<p>Kontinentální postele (boxspringy) Comforteo spojují pohodlí luxusních hotelů s odolností pro celoroční provoz. Vyrobíme je v rozměrech, látkách a barvách, které sedí právě k vašemu interiéru.</p>' +
      '<p><strong>Benefity</strong></p><ul>' +
      '<li>Twin, nebo double? Za pár minut. Spojovací systém změní dvě lůžka na manželskou postel podle rezervace.</li>' +
      '<li>Pohodlí pro každého hosta. Pružinová základna, matrace a topper podrží tělo hostů různé váhy i věku.</li>' +
      '<li>Látky do zátěže. Vysoká otěruvzdornost, snadné čištění, vodoodpudivá a nehořlavá úprava.</li>' +
      '<li>Přistýlky v jednotném designu. Extra lůžka, která nekazí dojem z pokoje.</li></ul>',
    pdf: TEST_PDF,
    image: collectionBeds,
  },
  {
    id: 2,
    title: 'Hotelové matrace pro\nkaždý standard ubytování',
    shortTitle: 'Hotelové matrace',
    slug: 'matrace',
    text:
      '<p>Matrace je to, co host opravdu cítí. Proto máme tři hotelové řady, které přesně odpovídají kategorii a rozpočtu vašeho ubytování.</p>' +
      '<p><strong>Tři řady</strong></p><ul>' +
      '<li>Standard – spolehlivý komfort pro penziony a manažerské hotely. Odolná, snadno udržovatelná.</li>' +
      '<li>Comfort – vyšší komfort pro 3–4hvězdičkové hotely, apartmány a wellness.</li>' +
      '<li>Premium – luxusní spánek pro hotely, které soutěží o nejvyšší hodnocení.</li></ul>' +
      '<p><strong>Benefity</strong></p><ul>' +
      '<li>Snímatelný a pratelný potah.</li>' +
      '<li>Hygienická úprava.</li>' +
      '<li>Delší životnost díky konstrukci pro hotelový provoz.</li></ul>',
    pdf: TEST_PDF,
    image: collectionMattresses,
  },
  {
    id: 3,
    title: 'Čalouněná postelová\nčela pro hotely',
    shortTitle: 'Hotelová čela postelí',
    slug: 'cela-posteli',
    text:
      '<p>Čelo postele je první, co host po vstupu do pokoje uvidí, a poslední, co si vyfotí. Navrhneme ho tak, aby se stalo podpisem vašeho interiéru.</p>' +
      '<p><strong>Benefity</strong></p><ul>' +
      '<li>Design na míru. Tvar, výška, šířka a prošívání podle vaší architektury.</li>' +
      '<li>Stovky látek a barev. Sjednotíte postel se záclonami, křesly i barvami značky hotelu.</li>' +
      '<li>Montáž na stěnu nebo k posteli. Řešení pro nové i rekonstruované pokoje.</li></ul>',
    pdf: TEST_PDF,
    image: collectionHeadboards,
  },
  {
    id: 4,
    title: 'Hotelové sedačky\na čalouněný nábytek',
    shortTitle: 'Čalouněný nábytek',
    slug: 'calouneny-nabytek',
    text:
      '<p>Pohodlné sezení dělá z pokoje místo, kde se host cítí doma. Sedačky, rozkládací pohovky, lavice a taburety vyrábíme ve stejné kvalitě a látkách jako postele, takže pokoj i lobby působí jednotně.</p>' +
      '<p><strong>Benefity</strong></p><ul>' +
      '<li>Rozkládací varianty. Sedačka přes den, lůžko pro dalšího hosta v noci. Víc lůžek bez přestavby.</li>' +
      '<li>Jednotný design. Lavice k posteli, taburety a sedačky v jedné látce.</li>' +
      '<li>Odolnost pro lobby. Materiály, které vydrží stovky hostů měsíčně.</li></ul>',
    pdf: TEST_PDF,
    image: collectionSofas,
  },
]

export const mockReferences: Reference[] = [
  { id: 1, name: 'Aurelia Residence', url: null, photo: reference1 },
  { id: 2, name: 'Grand Hotel Vltava Prague', url: 'https://www.example.com', photo: reference2 },
  { id: 3, name: 'Hotel Březina', url: null, photo: reference3 },
  { id: 4, name: 'Wellness Resort Krkonošská louka', url: 'https://www.example.com', photo: reference4 },
  { id: 5, name: 'Horský hotel Javorník', url: null, photo: reference5 },
  { id: 6, name: 'Château Belcourt Spa & Conference Hotel', url: null, photo: reference6 },
]

// Bez textu dokumentu, odkazy tak vedou na stránky webu
export const mockConsents: Consent[] = [
  {
    code: 'gdpr',
    label: 'Souhlasím se zpracováním osobních údajů.',
    required: true,
    documentTitle: 'Zásady ochrany osobních údajů',
    documentHtml: gdprHtml,
    documentUrl: null,
    version: 1,
  },
  {
    code: 'marketing',
    label: 'Souhlasím se zasíláním nabídek a akcí Comforteo e-mailem.',
    required: false,
    documentTitle: 'Souhlas se zasíláním obchodních sdělení',
    documentHtml: marketingHtml,
    documentUrl: null,
    version: 1,
  },
]
