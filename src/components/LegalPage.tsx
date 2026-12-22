import { Box } from '@mui/material'
import Footer from '@/components/Footer'
import Layout from '@/components/Layout'
import PageHero from '@/components/PageHero'
import RichText from '@/components/RichText'
import Seo from '@/components/Seo'
import type { LegalBlock, LegalPageContent } from '@/content/content'
import { SEO, type SeoMeta } from '@/seo'
import { layout } from '@/theme/layout'
import { text, visuallyHidden } from '@/theme/textStyles'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'

// Od této šířky je tabulka tabulkou, pod ní se řádky skládají pod sebe
const TABLE_BREAKPOINT = 'sm'

// Tabulka: na mobilu každý řádek jako blok s popiskem sloupce před buňkou.
// Role jsou uvedené výslovně, aby čtečky tabulku poznaly i při display: block (Safari jinak sémantiku tabulky zahodí).
/* oxlint-disable jsx-a11y/prefer-tag-over-role */
function LegalTable({ block }: { block: Extract<LegalBlock, { type: 'table' }> }) {
  const { head, rows, caption } = block
  const stacked = { xs: 'block', [TABLE_BREAKPOINT]: 'table-cell' }
  const cell = {
    display: stacked,
    p: { xs: 0, [TABLE_BREAKPOINT]: '14px 16px' },
    textAlign: 'left',
    verticalAlign: 'top',
    borderBottom: { [TABLE_BREAKPOINT]: `1px solid ${colors.grey}` },
  } as const
  return (
    <Box
      component="table"
      role="table"
      sx={{ ...text.body, display: { xs: 'block', [TABLE_BREAKPOINT]: 'table' }, width: '100%', mt: '20px', borderCollapse: 'collapse' }}
    >
      <Box component="caption" sx={visuallyHidden}>
        {caption}
      </Box>
      {head && (
        <Box component="thead" role="rowgroup" sx={{ display: { xs: 'none', [TABLE_BREAKPOINT]: 'table-header-group' } }}>
          <Box component="tr" role="row">
            {head.map((label) => (
              <Box component="th" role="columnheader" scope="col" key={label} sx={{ ...cell, fontWeight: 700, bgcolor: colors.grey }}>
                {label}
              </Box>
            ))}
          </Box>
        </Box>
      )}
      <Box component="tbody" role="rowgroup" sx={{ display: { xs: 'block', [TABLE_BREAKPOINT]: 'table-row-group' } }}>
        {rows.map((row) => (
          <Box
            component="tr"
            role="row"
            key={row[0]}
            sx={{
              display: { xs: 'block', [TABLE_BREAKPOINT]: 'table-row' },
              py: { xs: '14px', [TABLE_BREAKPOINT]: 0 },
              borderTop: { xs: `1px solid ${colors.grey}`, [TABLE_BREAKPOINT]: 0 },
              '&:last-of-type': { borderBottom: { xs: `1px solid ${colors.grey}`, [TABLE_BREAKPOINT]: 0 } },
            }}
          >
            {row.map((value, index) => {
              // Bez záhlaví je první sloupec záhlavím řádku (Správce, IČO, …)
              if (!head && index === 0) {
                return (
                  <Box component="th" role="rowheader" scope="row" key={index} sx={{ ...cell, fontWeight: 700, width: { [TABLE_BREAKPOINT]: '30%' } }}>
                    {value}
                  </Box>
                )
              }
              return (
                <Box
                  component="td"
                  role="cell"
                  key={index}
                  sx={{ ...cell, mt: { xs: index > 0 ? '8px' : 0, [TABLE_BREAKPOINT]: 0 }, fontWeight: head && index === 0 ? { xs: 700, [TABLE_BREAKPOINT]: 'inherit' } : undefined }}
                >
                  {/* Na mobilu název sloupce nad hodnotou (kromě prvního sloupce, ten je nadpisem řádku) */}
                  {head && index > 0 && (
                    <Box component="span" aria-hidden="true" sx={{ display: { xs: 'block', [TABLE_BREAKPOINT]: 'none' }, fontWeight: 300 }}>
                      {head[index]}
                    </Box>
                  )}
                  <RichText text={value} />
                </Box>
              )
            })}
          </Box>
        ))}
      </Box>
    </Box>
  )
}

/* oxlint-enable jsx-a11y/prefer-tag-over-role */

function Block({ block }: { block: LegalBlock }) {
  if (block.type === 'table') return <LegalTable block={block} />
  if (block.type === 'ul') {
    return (
      <Box component="ul" sx={{ ...text.bodyLarge, m: 0, mt: '16px', pl: '1.2em' }}>
        {block.items.map((item) => (
          <Box component="li" key={item} sx={{ '& + &': { mt: '8px' } }}>
            <RichText text={item} />
          </Box>
        ))}
      </Box>
    )
  }
  return (
    <Box component="p" sx={{ ...text.bodyLarge, m: 0, mt: '16px' }}>
      <RichText text={block.text} />
    </Box>
  )
}

// Textová stránka (zásady ochrany osobních údajů, souhlas s obchodními sděleními)
export default function LegalPage({ path, page }: { path: keyof typeof SEO; page: LegalPageContent }) {
  const meta: SeoMeta = SEO[path]
  return (
    <Layout header="light" footer={<Footer sx={{ mt: { xs: '80px', md: fluid(80, 160) } }} />}>
      <Seo path={path} title={meta.title} description={meta.description} />
      <PageHero breadcrumb={page.title} title={page.title} />
      <Box sx={{ px: layout.contentGutter, maxWidth: '1000px', boxSizing: 'content-box', color: colors.blue }}>
        {/* Odstup od nadpisu stejný jako perex na ostatních podstránkách */}
        <Box sx={{ mt: { xs: '28px', md: fluid(28, 30) }, '& > :first-of-type': { mt: 0 } }}>
          {page.intro.map((block, index) => (
            <Block key={index} block={block} />
          ))}
        </Box>
        {page.sections.map((section) => (
          <Box component="section" key={section.heading} sx={{ mt: { xs: '40px', md: fluid(40, 64) } }}>
            <Box component="h2" sx={{ ...text.sectionTitle, m: 0 }}>
              {section.heading}
            </Box>
            {section.blocks.map((block, index) => (
              <Block key={index} block={block} />
            ))}
          </Box>
        ))}
      </Box>
    </Layout>
  )
}
