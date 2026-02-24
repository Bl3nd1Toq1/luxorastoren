import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Gallery from './components/Gallery';
import AboutSection from './components/AboutSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import AboutPage from './pages/AboutPage';
import ContactModal from './components/ContactModal';
import AdminUpload from './components/AdminUpload';
import { LanguageProvider } from './context/LanguageContext';
import { ContactProvider } from './context/ContactContext';

function App() {
  return (
    <LanguageProvider>
      <ContactProvider>
        <Router>
          <Routes>
            <Route path="/" element={
              <div className="app">
                <Header />
                <main>
                  <Hero />
                  <ProductGrid />
                  <Gallery />
                  <AboutSection />
                  <CTASection />
                  <Footer />
                </main>
              </div>
            } />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/admin-upload" element={<AdminUpload />} />
          </Routes>
          <ContactModal />
        </Router>
      </ContactProvider>
    </LanguageProvider>
  );
}

export default App;
