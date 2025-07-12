// src/App.jsx
import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import BooksSection from './components/BooksSection'
import JournalsSection from './components/JournalsSection'
import BookDetail from './components/BookDetail'
import JournalDetail from './components/JournalDetail'
import Footer from './components/Footer'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-stone-50 text-stone-800 font-sans flex flex-col">
        <nav className="bg-stone-100 border-b-2 border-orange-500 p-4 shadow-sm">
          <div className="container mx-auto flex space-x-4">
            <Link to="/" className="text-emerald-700 hover:text-orange-600 hover:underline transition-colors font-medium">Home</Link>
            <Link to="/about" className="text-emerald-700 hover:text-orange-600 hover:underline transition-colors font-medium">About</Link>
            <Link to="/books" className="text-emerald-700 hover:text-orange-600 hover:underline transition-colors font-medium">Books</Link>
            <Link to="/journals" className="text-emerald-700 hover:text-orange-600 hover:underline transition-colors font-medium">Journals</Link>
          </div>
        </nav>
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={
              <>
                <HeroSection />
                <AboutSection />
                <BooksSection />
                <JournalsSection />
              </>
            } />
            <Route path="/about" element={<AboutSection standalone />} />
            <Route path="/books" element={<BooksSection />} />
            <Route path="/books/:slug" element={<BookDetail />} />
            <Route path="/journals" element={<JournalsSection />} />
            <Route path="/journals/:slug" element={<JournalDetail />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  )
}

export default App