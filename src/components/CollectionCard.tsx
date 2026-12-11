import { Box } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import type { Collection } from '@/api/types'
import { collectionAnchor, collectionShortTitle } from '@/api/types'
import CardImage from '@/components/CardImage'
import { CircleArrowIcon } from '@/components/icons/Icons'
import content from '@/content/content'
import { text } from '@/theme/textStyles'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'

// Karta kolekce na úvodu: obrázek se šipkou a název, odkaz na sekci stránky Kolekce
export default function CollectionCard({ collection }: { collection: Collection }) {
  const { paths, collections } = content
  return (
    <Box
      component={RouterLink}
      to={`${paths.collections}#${collectionAnchor(collection)}`}
      sx={{
        display: 'block',
        color: colors.blue,
        textDecoration: 'none',
        '@media (hover: hover)': { '&:hover .card-image': { filter: 'brightness(0.85)' } },
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <CardImage src={collection.image} alt="" mobileRatio="322 / 105" placeholder={collections.imagePlaceholder} />
        <CircleArrowIcon
          size={{ xs: '50px', sm: fluid(40, 25) }}
          sx={{ position: 'absolute', right: { xs: '23px', md: fluid(20, 28) }, bottom: { xs: '28px', sm: fluid(20, 27) }, color: colors.white }}
        />
      </Box>
      <Box component="h3" sx={{ ...text.cardTitle, m: 0, mt: { xs: '22px', md: fluid(22, 29) }, textAlign: 'center' }}>
        {collectionShortTitle(collection)}
      </Box>
    </Box>
  )
}
