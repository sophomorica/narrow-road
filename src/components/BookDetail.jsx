// src/components/BookDetail.jsx
import React from 'react'
import { useParams } from 'react-router-dom'
import booksData from '../data/books.json'
import PaywallButton from './PaywallButton'

export default function BookDetail() {
  const { slug } = useParams()
  const book = booksData.find(b => b.slug === slug)
  if (!book) return <div className="p-8 text-center">Book not found</div>

  return (
    <section className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-8">
      <div className="max-w-3xl">
        <h1 className="text-5xl font-bold mb-6">{book.title}</h1>
        <img src={book.cover} alt={book.title} className="w-full mb-6 rounded-2xl shadow-2xl" />
        <p className="mb-6">{book.description}</p>
        <PaywallButton text="Purchase & Read" page={`/checkout?book=${slug}`} />
      </div>
    </section>
  )
}