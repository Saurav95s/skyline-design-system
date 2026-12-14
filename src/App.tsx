import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DocLayout } from './components/DocLayout'
import { ColourTokensPage } from './pages/ColourTokensPage'
import { ComponentPage } from './pages/ComponentPage'
import { ComponentsIndexPage } from './pages/ComponentsIndexPage'
import { FoundationPage } from './pages/FoundationPage'
import { FoundationsIndexPage } from './pages/FoundationsIndexPage'
import { HomePage } from './pages/HomePage'
import { PatternPage } from './pages/PatternPage'
import { PatternsIndexPage } from './pages/PatternsIndexPage'
import { PrinciplesPage } from './pages/PrinciplesPage'

export default function App() {
  return (
    <BrowserRouter basename="/skyline-design-system">
      <Routes>
        <Route element={<DocLayout />}>
          <Route index element={<HomePage />} />
          <Route path="principles" element={<PrinciplesPage />} />
          <Route path="foundations" element={<FoundationsIndexPage />} />
          <Route path="foundations/colour-tokens" element={<ColourTokensPage />} />
          <Route path="foundations/:slug" element={<FoundationPage />} />
          <Route path="patterns" element={<PatternsIndexPage />} />
          <Route path="patterns/:slug" element={<PatternPage />} />
          <Route path="components" element={<ComponentsIndexPage />} />
          <Route path="components/:slug" element={<ComponentPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
