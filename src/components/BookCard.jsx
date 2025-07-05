// src/components/BookCard.jsx
import React from 'react'
import { motion } from 'framer-motion'
import PaywallButton from './PaywallButton'
import { Link } from 'react-router-dom'

export default function BookCard({ title, cover, slug }) {
  return (
    <motion.div
      className="rounded-2xl overflow-hidden shadow-2xl bg-white text-gray-900 hover:shadow-purple-700/50 transform hover:scale-105 transition-transform"
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <Link to={`/books/${slug}`}>
        <img src={cover} alt={title} className="w-full h-64 object-cover" />
        <div className="p-6">
          <h3 className="text-2xl font-semibold mb-4">{title}</h3>
          <PaywallButton text="Read Now" page={`/books/${slug}`} />
        </div>
      </Link>
    </motion.div>
  )
}