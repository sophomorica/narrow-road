import React from 'react'
import { motion } from 'framer-motion'
import PaywallButton from './PaywallButton'

export default function HeroSection() {
  return (
    <section className="relative h-screen bg-cover bg-center" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}>
      <motion.div
        className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-6xl font-bold mb-4">Enter the World of Narrow Road Books</h1>
        <p className="text-xl mb-6">Where magic and story intertwine</p>
        <PaywallButton text="Explore the Collection" page="/books" />
      </motion.div>
    </section>
  )
}