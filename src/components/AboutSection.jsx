// src/components/AboutSection.jsx
import React from 'react'
import { motion } from 'framer-motion'

export default function AboutSection({ standalone = false }) {
  const classes = standalone
    ? 'min-h-screen flex items-center justify-center bg-gray-900 text-white'
    : 'py-20 bg-gray-800 text-white'

  return (
    <section className={classes}>
      <div className="container mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-4"
        >
          About the Road
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-lg max-w-2xl mx-auto"
        >
          Every fable you read here is a spark of an ancient campfire, rekindled for the modern mind. Explore tales that blend magic, wisdom, and wonder.
        </motion.p>
      </div>
    </section>
  )
}
