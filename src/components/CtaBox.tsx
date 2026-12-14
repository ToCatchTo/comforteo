import { Box } from '@mui/material'
import content from '@/content/content'
import PillButton from '@/components/PillButton'
import ResponsiveImage from '@/components/ResponsiveImage'
// Desktop: široká fotka z patičky Kontaktu, aby šel výřez posouvat (object-position v content.photos.cta)
import ctaPhoto from '@/assets/images/contact_footer.webp'
import ctaPhotoMobile from '@/assets/images/cta_photo_mobile.webp'
import { drawUnderline } from '@/theme/interactions'
import { layout } from '@/theme/layout'
import { desktopLineBreaks, text } from '@/theme/textStyles'
import { colors } from '@/theme/theme'
import { fluid } from '@/utils/fluid'

// Výzva „Plánujete obnovu pokojů nebo nový hotel?“ – modrý blok s fotkou (Úvod, Kolekce, Reference)
// top: mezera nad výzvou [mobil, desktop] v px
export default function CtaBox({ top = [80, 167] }: { top?: [number, number] }) {
  const { cta } = content
  return (
    <Box
      component="section"
      aria-labelledby="cta-title"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 41.36%' },
        mt: { xs: `${top[0]}px`, md: fluid(top[0], top[1]) },
        bgcolor: { md: colors.blue },
        color: colors.white,
      }}
    >
      <Box
        data-surface="dark"
        sx={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          bgcolor: colors.blue,
          pl: layout.contentGutter,
          // Desktop: vždy mezera mezi textem a fotkou, aby se text při zúžení okna nenalepil na fotku
          pr: { xs: layout.contentGutter.xs, md: fluid(24, 48) },
          pt: { xs: '66px', md: fluid(66, 136) },
          pb: { xs: '40px', md: fluid(40, 68) },
        }}
      >
        <Box component="h2" id="cta-title" sx={{ ...text.ctaTitle, ...desktopLineBreaks, m: 0 }}>
          <Box component="span" sx={drawUnderline}>
            {cta.titleHighlight}
          </Box>
          {cta.titleRest}
        </Box>
        <Box component="p" sx={{ ...text.ctaText, ...desktopLineBreaks, m: 0, mt: { xs: '33px', md: fluid(33, 32) } }}>
          {cta.text}
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: { md: 'flex-end' },
            gap: { xs: '24px', md: fluid(16, 31) },
            // Tlačítka přesahují do fotky jako v návrhu jen na širokém desktopu: do 1500 px zůstávají v textovém sloupci
            // (i s mezerou před fotkou), na 1920 px přesahují 150 px do fotky (198 = 150 + 48 px mezery sloupce)
            mr: { md: 'calc(-1 * max(0px, (100vw - 1500px) * 198 / 420))' },
            mt: { xs: '53px', md: fluid(53, 103) },
          }}
        >
          {cta.buttons.map((button) => (
            <PillButton key={button.to} label={button.label} to={button.to} variant="light" />
          ))}
        </Box>
        <Box component="p" sx={{ ...text.note, fontWeight: 300, m: 0, mt: { xs: '40px', md: fluid(40, 50) }, textAlign: { xs: 'center', md: 'left' } }}>
          {cta.note}
        </Box>
      </Box>
      {/* Fotka: na mobilu pod textem se zaoblenými horními rohy, na desktopu vpravo se zaoblením vlevo */}
      <Box
        sx={{
          background: { xs: `linear-gradient(${colors.blue} 56px, transparent 56px)`, md: 'none' },
          minHeight: { md: fluid(560, 746) },
        }}
      >
        <ResponsiveImage
          src={ctaPhoto}
          photo="cta"
          mobileSrc={ctaPhotoMobile}
          alt={cta.photoAlt}
          width={1920}
          height={909}
          sx={{
            height: { xs: 'auto', md: '100%' },
            aspectRatio: { xs: '393 / 502', sm: '16 / 10', md: 'auto' },
            overflow: 'hidden',
            borderRadius: { xs: '60px 60px 0 0', md: `${fluid(60, 174)} 0 0 ${fluid(60, 174)}` },
            boxShadow: { xs: `0 3px 6px ${colors.shadow}`, md: 'none' },
          }}
        />
      </Box>
    </Box>
  )
}
