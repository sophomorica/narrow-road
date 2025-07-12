// src/components/BookCard.jsx
import React from 'react'
import { motion } from 'framer-motion'
import PaywallButton from './PaywallButton'

export default function BookCard({ title, cover, slug }) {
  return (
    <motion.div
      className="rounded-2xl overflow-hidden shadow-2xl bg-stone-50 text-stone-800 hover:shadow-orange-600/50 transform hover:scale-105 transition-transform border-2 border-orange-200"
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <img src={cover} alt={title} className="w-full h-64 object-cover" />
      <div className="p-6">
        <h3 className="text-2xl font-semibold mb-4 text-emerald-800">{title}</h3>
        <PaywallButton text="Read Now" page={`#/checkout?book=${slug}`} />
      </div>
    </motion.div>
  )
}