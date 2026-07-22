import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Packages from './pages/Packages';
import CarRental from './pages/CarRental';
import AdminDashboard from './pages/AdminDashboard';
import Header from './components/Header';
import Footer from './components/Footer';
import AdminSlidePanel from './components/AdminSlidePanel';
import Lightbox from './components/Lightbox';
import BackToTop from './components/BackToTop';
import WhatsAppFloat from './components/WhatsAppFloat';

// Importing existing CSS
import './css/style.css';
import './css/admin.css';

import { LanguageProvider } from './LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Routes>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={
            <>
              <Header />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/packages" element={<Packages />} />
                <Route path="/car-rental" element={<CarRental />} />
              </Routes>
              <Footer />
              <AdminSlidePanel />
              <Lightbox />
              <BackToTop />
              <WhatsAppFloat />
            </>
          } />
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App;
