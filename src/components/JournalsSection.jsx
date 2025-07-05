// src/components/JournalsSection.jsx
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import journalsData from '../data/journals.json'
import PaywallButton from './PaywallButton'

export default function JournalsSection() {
  const published = journalsData.filter(j => j.published)
  const upcoming = journalsData.filter(j => !j.published)
  const [email, setEmail] = useState('')

  function handleNotify(e) {
    e.preventDefault()
    // TODO: integrate with your API or Mailchimp
    alert(`Thanks! We'll notify you at ${email} when it's live.`)
    setEmail('')
  }

  return (
    <section className="py-20 bg-gray-100 text-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-10 text-center">Prompt Journals</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {published.map(j => (
            <div key={j.slug} className="rounded-2xl overflow-hidden shadow-lg bg-white">
              <img src={j.cover} alt={j.title} className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-4">{j.title}</h3>
                <Link to={`/journals/${j.slug}`}>
                  <PaywallButton text="Read Now" page={`/journals/${j.slug}`} />
                </Link>
              </div>
            </div>
          ))}
          {upcoming.map(j => (
            <div key={j.slug} className="rounded-2xl overflow-hidden shadow-lg bg-white flex flex-col items-center justify-center p-6">
              <h3 className="text-2xl font-semibold mb-4">{j.title}</h3>
              <p className="mb-4 text-gray-600">Coming {j.eta}</p>
              <form onSubmit={handleNotify} className="flex flex-col items-center w-full">
                <input
                  type="email"
                  placeholder="Your best email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full mb-4 px-4 py-2 border rounded"
                />
                <button type="submit" className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-full">
                  Notify Me
                </button>
              </form>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
