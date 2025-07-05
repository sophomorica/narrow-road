// src/App.jsx
import React from 'react'
import HeroSection from './components/HeroSection'
import BooksSection from './components/BooksSection'
import JournalsSection from './components/JournalsSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <HeroSection />
      <BooksSection />
      <JournalsSection />
      <Footer />
    </div>
  )
}

export default App


// TODO:
// - Integrate Stripe or preferred paywall solution in PaywallButton
// - Add global styles and Tailwind config
// - Replace placeholder images and refine animations