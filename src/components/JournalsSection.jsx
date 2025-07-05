// src/components/JournalsSection.jsx
import React from 'react'
import PaywallButton from './PaywallButton'

export default function JournalsSection() {
  return (
    <section className="py-20 bg-gray-100 text-gray-900">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-6">Prompt Journals</h2>
        <p className="mb-8">Dive deeper into your creativity with our guided prompt journals.</p>
        <PaywallButton text="Unlock Journals" page="#/checkout?product=journals" />
      </div>
    </section>
  )
}