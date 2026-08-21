import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './i18n';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { AiGuidePage } from './pages/AiGuidePage';
import { ExploreMapPage } from './pages/ExploreMapPage';
import { SearchPage } from './pages/SearchPage';
import { HeritageDetailPage } from './pages/HeritageDetailPage';
import { OralHistoryPage } from './pages/OralHistoryPage';
import { OralHistoryDetailPage } from './pages/OralHistoryDetailPage';
import { ContributePage } from './pages/ContributePage';
import { DashboardPage } from './pages/DashboardPage';

// Scroll to top helper component on route changes
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function MainAppLayout() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1C1917] font-sans antialiased selection:bg-[#7A1C28]/20 selection:text-[#7A1C28]">
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage currentLanguage={language as any} />} />
          <Route path="/explore" element={<ExploreMapPage currentLanguage={language as any} />} />
          <Route path="/ai-guide" element={<AiGuidePage currentLanguage={language as any} />} />
          <Route path="/search" element={<SearchPage currentLanguage={language as any} />} />
          <Route path="/heritage/:id" element={<HeritageDetailPage currentLanguage={language as any} />} />
          <Route path="/oral-history" element={<OralHistoryPage currentLanguage={language as any} />} />
          <Route path="/oral-history/:id" element={<OralHistoryDetailPage currentLanguage={language as any} />} />
          <Route path="/contribute" element={<ContributePage currentLanguage={language as any} />} />
          <Route path="/dashboard" element={<DashboardPage currentLanguage={language as any} />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <MainAppLayout />
      </BrowserRouter>
    </LanguageProvider>
  );
}
