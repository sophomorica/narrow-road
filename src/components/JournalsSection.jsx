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
    <section className="py-20 bg-stone-100">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-10 text-center text-emerald-800 border-b-2 border-orange-500 pb-4 inline-block w-full">Prompt Journals</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {published.map(j => (
            <div key={j.slug} className="rounded-2xl overflow-hidden shadow-lg bg-stone-50 border-2 border-orange-200">
              <img src={j.cover} alt={j.title} className="w-full h-80 object-contain bg-white" />
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-4">{j.title}</h3>
                {j.slug === 'creative-morning-pages' ? (
                  <a href="https://www.amazon.com/Verses-Jane-Austen-Creative-Journal/dp/B0FCMZSWQG/ref=cm_cr_arp_d_product_top?ie=UTF8" target="_blank" rel="noopener noreferrer">
                    <PaywallButton text="Buy on Amazon" page="#" />
                  </a>
                ) : (
                  <Link to={`/journals/${j.slug}`}>
                    <PaywallButton text="Read Now" page={`/journals/${j.slug}`} />
                  </Link>
                )}
              </div>
            </div>
          ))}
          {upcoming.map(j => (
            <div key={j.slug} className="rounded-2xl overflow-hidden shadow-lg bg-stone-50 border-2 border-orange-200 flex flex-col items-center justify-center p-6">
              <h3 className="text-2xl font-semibold mb-4 text-emerald-800">{j.title}</h3>
              <p className="mb-4 text-stone-600">Coming {j.eta}</p>
              <form onSubmit={handleNotify} className="flex flex-col items-center w-full">
                <input
                  type="email"
                  placeholder="Your best email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full mb-4 px-4 py-2 border-2 border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-stone-50"
                />
                <button type="submit" className="px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-full shadow-lg hover:shadow-orange-500/25 transition-colors">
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
