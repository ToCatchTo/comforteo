import { lazy, Suspense } from 'react'
import { Box } from '@mui/material'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ScrollToTop from '@/components/ScrollToTop'
import content from '@/content/content'

// Stránky se načítají až při prvním zobrazení
const HomePage = lazy(() => import('@/pages/HomePage'))
const CollectionsPage = lazy(() => import('@/pages/CollectionsPage'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const ReferencesPage = lazy(() => import('@/pages/ReferencesPage'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))
const SentPage = lazy(() => import('@/pages/SentPage'))
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage'))
const MarketingConsentPage = lazy(() => import('@/pages/MarketingConsentPage'))
const ConsentDocumentPage = lazy(() => import('@/pages/ConsentDocumentPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

export default function App() {
  const { paths } = content
  return (
    <BrowserRouter>
      <ScrollToTop />
      {/* Prázdná plocha na výšku okna, dokud se stránka nenačte */}
      <Suspense fallback={<Box sx={{ minHeight: '100vh' }} />}>
        <Routes>
          <Route path={paths.home} element={<HomePage />} />
          <Route path={paths.collections} element={<CollectionsPage />} />
          <Route path={paths.about} element={<AboutPage />} />
          <Route path={paths.references} element={<ReferencesPage />} />
          <Route path={paths.contact} element={<ContactPage />} />
          <Route path={paths.sent} element={<SentPage />} />
          <Route path={paths.privacy} element={<PrivacyPage />} />
          <Route path={paths.marketingConsent} element={<MarketingConsentPage />} />
          <Route path={`${content.form.consentDocumentPath}/:code`} element={<ConsentDocumentPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
