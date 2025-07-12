import React from 'react'
import { motion } from 'framer-motion'
import PaywallButton from './PaywallButton'

export default function HeroSection() {
  return (
    <section className="relative h-screen bg-cover bg-center" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}>
      <motion.div
        className="absolute inset-0 bg-stone-100/95 flex flex-col items-center justify-center p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-6xl font-bold mb-4 text-emerald-800 border-b-4 border-orange-500 pb-2">Enter the World of Narrow Road Books</h1>
        <p className="text-xl mb-6 text-stone-700">Where fox wisdom and forest tales intertwine</p>
        <PaywallButton text="Explore the Collection" page="/books" />
      </motion.div>
    </section>
  )
}