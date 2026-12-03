import { BrowserRouter, Routes, Route } from 'react-router';
import { ProductsPage } from './pages/ProductsPage';
import { KangarobePage } from './pages/KangarobePage';
import { VigilPage } from './pages/VigilPage';
import { EvidenceRedirect } from './components/EvidenceRedirect';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ImpactStoriesPage } from './pages/ImpactStoriesPage';
import { DonatePage } from './pages/DonatePage';
import { InternshipsPage } from './pages/InternshipsPage';
import { ContactPage } from './pages/ContactPage';
import { ForParentsPage } from './pages/ForParentsPage';
import { ScrollToHash } from './components/ScrollToHash';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <div className="min-h-screen">
        <Header />
        <main className="pt-[81px]">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/kangarobe" element={<KangarobePage />} />
            <Route path="/products/vigil" element={<VigilPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/for-parents" element={<ForParentsPage />} />
            <Route path="/evidence" element={<EvidenceRedirect />} />
            <Route path="/impact-stories" element={<ImpactStoriesPage />} />
            <Route path="/donate" element={<DonatePage />} />
            <Route path="/internships" element={<InternshipsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/partner" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}