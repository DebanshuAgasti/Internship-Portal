import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AIRecommendations from './components/AIRecommendations'
import CertificateVerification from './components/CertificateVerification'
import Dashboard from './components/Dashboard'
import Marketplace from './components/Marketplace'
import Courses from './components/Courses'
import Footer from './components/Footer'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  return (
    <div className="App">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <Hero />
      <AIRecommendations />
      <CertificateVerification />
      <Dashboard />
      <Marketplace />
      <Courses />
      <Footer />
    </div>
  )
}

export default App