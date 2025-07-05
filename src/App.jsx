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
      <div className="min-h-screen bg-black text-white font-sans flex flex-col">
        <nav className="bg-gray-900 p-4">
          <div className="container mx-auto flex space-x-4">
            <Link to="/" className="text-purple-400 hover:underline">Home</Link>
            <Link to="/about" className="text-purple-400 hover:underline">About</Link>
            <Link to="/books" className="text-purple-400 hover:underline">Books</Link>
            <Link to="/journals" className="text-purple-400 hover:underline">Journals</Link>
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