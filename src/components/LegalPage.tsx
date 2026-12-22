import { useMemo, type MouseEvent } from 'react'
import { Box, CircularProgress } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import type { Consent } from '@/api/types'
import Footer from '@/components/Footer'
import Layout from '@/components/Layout'
import NewTabLink from '@/components/NewTabLink'
import PageHero from '@/components/PageHero'
import Seo from '@/components/Seo'
import content from '@/content/content'
import type { SeoMeta } from '@/seo'
import { layout } from '@/theme/layout'
import { inlineLink, text, visuallyHidden } from '@/theme/textStyles'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'
import { prepareDocumentHtml } from '@/utils/documentHtml'

// Od této šířky je tabulka tabulkou, pod ní se řádky skládají pod sebe
const TABLE_BREAKPOINT = 'sm'
const rowLine = { xs: `1px solid ${colors.grey}`, [TABLE_BREAKPOINT]: 0 }

// Vzhled HTML z editoru v adminu
const documentStyles = {
  ...text.bodyLarge,
  '& p, & ul, & ol': { m: 0, mt: '16px' },
  '& ul, & ol': { pl: '1.2em' },
  '& li + li': { mt: '8px' },
  '& li > p': { mt: 0 },
  '& h1, & h2, & h3': { ...text.sectionTitle, m: 0, mt: { xs: '40px', md: fluid(40, 64) } },
  '& strong, & b': { fontWeight: 700 },
  '& a': { ...inlineLink, overflowWrap: 'anywhere' },
  '& img': { maxWidth: '100%', height: 'auto' },
  '& figure': { m: 0 },
  '& [data-sr-only], & caption': visuallyHidden,
  // Tabulka: na mobilu každý řádek jako blok s názvem sloupce před hodnotou
  '& table': { ...text.body, display: { xs: 'block', [TABLE_BREAKPOINT]: 'table' }, width: '100%', mt: '20px', borderCollapse: 'collapse' },
  '& thead': { display: { xs: 'none', [TABLE_BREAKPOINT]: 'table-header-group' } },
  '& tbody': { display: { xs: 'block', [TABLE_BREAKPOINT]: 'table-row-group' } },
  '& tr': { display: { xs: 'block', [TABLE_BREAKPOINT]: 'table-row' }, py: { xs: '14px', [TABLE_BREAKPOINT]: 0 }, borderTop: rowLine },
  '& tr:last-of-type': { borderBottom: rowLine },
  '& th, & td': {
    display: { xs: 'block', [TABLE_BREAKPOINT]: 'table-cell' },
    p: { xs: 0, [TABLE_BREAKPOINT]: '14px 16px' },
    textAlign: 'left',
    verticalAlign: 'top',
    borderBottom: { [TABLE_BREAKPOINT]: `1px solid ${colors.grey}` },
  },
  '& th': { fontWeight: 700 },
  '& thead th': { bgcolor: colors.grey },
  '& tbody th': { width: { [TABLE_BREAKPOINT]: '30%' } },
  // První sloupec je nadpisem řádku, i když je v editoru běžnou buňkou
  '& td:not(* + *)': { fontWeight: 700 },
  '& th + td, & td + td': { mt: { xs: '8px', [TABLE_BREAKPOINT]: 0 } },
  '& [data-cell-label]': { display: { xs: 'block', [TABLE_BREAKPOINT]: 'none' }, fontWeight: 300 },
  // První prvek bez horní mezery
  '&& > :not(* + *)': { mt: 0 },
}

function DocumentHtml({ html }: { html: string }) {
  const navigate = useNavigate()
  const safeHtml = useMemo(() => prepareDocumentHtml(html), [html])

  // Odkazy na stránky webu přes router (bez nového načtení); klávesnice vyvolá na odkazu také click
  const handleClick = (event: MouseEvent<HTMLElement>) => {
    const link = (event.target as HTMLElement).closest('a')
    const href = link?.getAttribute('href')
    if (!href || !/^\/(?!\/)/.test(href) || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(href)
  }

  return <Box onClick={handleClick} sx={documentStyles} dangerouslySetInnerHTML={{ __html: safeHtml }} />
}

interface LegalPageProps {
  path: string
  consent: Consent | null
  loading: boolean
  // Bez uvedení se popis vezme ze souhlasu
  meta?: SeoMeta
  noindex?: boolean
}

// Stránka dokumentu souhlasu: nadpis i text jsou z adminu (GET /api/consents)
export default function LegalPage({ path, consent, loading, meta, noindex = false }: LegalPageProps) {
  const { legal, form } = content
  const { documentHtml, documentUrl, documentTitle, label } = consent ?? {}
  const failed = !loading && !documentHtml && !documentUrl
  const title = failed ? legal.error : documentTitle || form.consentDocument
  const seo = meta ?? { title, description: label ?? '' }
  return (
    <Layout header="light" footer={<Footer sx={{ mt: { xs: '80px', md: fluid(80, 160) } }} />}>
      {/* Stránka bez dokumentu nepatří do vyhledávačů */}
      <Seo path={path} title={seo.title} description={seo.description} noindex={noindex || failed} />
      {loading ? (
        <Box component="output" sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', color: colors.blue }}>
          <CircularProgress size={24} aria-hidden="true" />
          <Box component="span" sx={visuallyHidden}>
            {legal.loading}
          </Box>
        </Box>
      ) : (
        <>
          <PageHero breadcrumb={title} title={title} />
          <Box sx={{ px: layout.contentGutter, maxWidth: '1000px', boxSizing: 'content-box', color: colors.blue }}>
            {/* Odstup od nadpisu stejný jako perex na ostatních podstránkách */}
            <Box sx={{ mt: { xs: '28px', md: fluid(28, 30) } }}>
              {failed && (
                <Box component="p" role="alert" sx={{ ...text.bodyLarge, m: 0 }}>
                  {legal.errorHint}
                </Box>
              )}
              {documentHtml && <DocumentHtml html={documentHtml} />}
              {!documentHtml && documentUrl && (
                <Box component="p" sx={{ ...text.bodyLarge, m: 0 }}>
                  <NewTabLink to={documentUrl}>
                    {title}
                  </NewTabLink>
                </Box>
              )}
            </Box>
          </Box>
        </>
      )}
    </Layout>
  )
}
