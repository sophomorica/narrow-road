// src/components/BooksSection.jsx
import React from 'react'
import { motion } from 'framer-motion'
import BookCard from './BookCard'

const books = [
  { title: 'The Wish', cover: '/images/the-wish.jpg', slug: 'the-wish' },
  { title: 'The Arrow', cover: '/images/the-arrow.jpg', slug: 'the-arrow' },
  { title: 'The Clock', cover: '/images/the-clock.jpg', slug: 'the-clock' },
  { title: 'The Garden', cover: '/images/the-garden.jpg', slug: 'the-garden' },
  { title: 'The Storm', cover: '/images/the-storm.jpg', slug: 'the-storm' },
  { title: 'The Path', cover: '/images/the-path.jpg', slug: 'the-path' },
  // ... add up to 10
]

export default function BooksSection() {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-10 text-center">Our Modern Fables</h2>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.2 } }
          }}
        >
          {books.map(book => (
            <BookCard key={book.slug} title={book.title} cover={book.cover} slug={book.slug} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}