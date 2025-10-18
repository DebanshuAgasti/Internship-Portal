// src/App.js
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Recommendations from './components/Recommendations';
import CertificateVerifier from './components/CertificateVerifier';
import Dashboard from './components/Dashboard';
import Marketplace from './components/Marketplace';
import Courses from './components/Courses';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import OfflineIndicator from './components/OfflineIndicator';

// Import your stylesheet
import './styles.css';

function App() {
  return (
    <>
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>
      <Header />
      <main>
        <Hero />
        <Recommendations />
        <CertificateVerifier />
        <Dashboard />
        <Marketplace />
        <Courses />
      </main>
      <Footer />
      <WhatsAppButton />
      <OfflineIndicator />
    </>
  );
}

export default App;
