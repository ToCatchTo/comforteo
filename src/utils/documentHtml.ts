import DOMPurify from 'dompurify'
import content from '@/content/content'

const isExternal = (href: string) => /^https?:\/\//i.test(href)

// Role jsou uvedené výslovně, aby čtečky tabulku poznaly i při display: block na mobilu (Safari jinak sémantiku zahodí)
function prepareTable(table: HTMLTableElement) {
  table.setAttribute('role', 'table')
  for (const group of [table.tHead, ...table.tBodies, table.tFoot]) group?.setAttribute('role', 'rowgroup')
  const labels = [...(table.tHead?.rows[0]?.cells ?? [])].map((cell) => cell.textContent ?? '')
  for (const row of table.rows) {
    row.setAttribute('role', 'row')
    const inHead = row.parentElement === table.tHead
    for (const [index, cell] of [...row.cells].entries()) {
      cell.setAttribute('role', cell.tagName === 'TD' ? 'cell' : inHead ? 'columnheader' : 'rowheader')
      // Název sloupce nad hodnotou, zobrazí se jen na mobilu (první buňka je nadpisem řádku)
      if (inHead || index === 0 || !labels[index]) continue
      const label = document.createElement('span')
      label.setAttribute('data-cell-label', '')
      label.setAttribute('aria-hidden', 'true')
      label.textContent = labels[index]
      cell.prepend(label)
    }
  }
}

// HTML dokumentu z adminu: odstranění nebezpečného obsahu a stylů editoru, doplnění odkazů a tabulek
export function prepareDocumentHtml(html: string): string {
  const root = document.createElement('div')
  root.innerHTML = DOMPurify.sanitize(html, {
    USE_PROFILES: { html: true },
    FORBID_TAGS: ['style', 'form', 'input', 'button', 'select', 'textarea'],
    FORBID_ATTR: ['style', 'class', 'id'],
  })
  for (const link of root.querySelectorAll('a')) {
    if (!isExternal(link.getAttribute('href') ?? '')) continue
    link.setAttribute('target', '_blank')
    link.setAttribute('rel', 'noopener noreferrer')
    const hint = document.createElement('span')
    hint.setAttribute('data-sr-only', '')
    hint.textContent = content.form.newTab
    link.append(hint)
  }
  root.querySelectorAll('table').forEach(prepareTable)
  return root.innerHTML
}
