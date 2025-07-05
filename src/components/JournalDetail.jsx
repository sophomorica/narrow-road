// src/components/JournalDetail.jsx
import React from 'react'
import { useParams } from 'react-router-dom'
import journalsData from '../data/journals.json'
import PaywallButton from './PaywallButton'

export default function JournalDetail() {
  const { slug } = useParams()
  const journal = journalsData.find(j => j.slug === slug)
  if (!journal) return <div className="p-8 text-center">Journal not found</div>

  return (
    <section className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-8">
      <div className="max-w-3xl">
        <h1 className="text-5xl font-bold mb-6">{journal.title}</h1>
        <img src={journal.cover} alt={journal.title} className="w-full mb-6 rounded-2xl shadow-2xl" />
        <p className="mb-6">{journal.description}</p>
        <PaywallButton text="Purchase & Read" page={`/checkout?journal=${slug}`} />
      </div>
    </section>
  )
}
