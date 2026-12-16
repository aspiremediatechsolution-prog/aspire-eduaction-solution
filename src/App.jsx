import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { BackToTop } from './components/BackToTop';
import { CursorGlow } from './components/CursorGlow';
import { EnquiryPopupModal } from './components/EnquiryPopupModal';
import { Footer } from './components/Footer';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { ScrollManager } from './components/ScrollManager';
import { ScrollProgress } from './components/ScrollProgress';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';
import { MbbsPage } from './pages/MbbsPage';
import { NeetPgPage } from './pages/NeetPgPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';

export function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <ScrollProgress />
      <LoadingScreen />
      <CursorGlow />
      <Navbar />
      <EnquiryPopupModal />

      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/mbbs" element={<MbbsPage />} />
          <Route path="/neet-pg" element={<NeetPgPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
          <Route path="/about.html" element={<Navigate to="/about" replace />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
      <BackToTop />
    </BrowserRouter>
  );
}

export default App;
