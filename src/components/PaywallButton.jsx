// src/components/PaywallButton.jsx
import React from 'react'

export default function PaywallButton({ text, page }) {
  return (
    <button
      onClick={() => window.location.href = page}
      className="px-8 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-medium transition-colors shadow-lg hover:shadow-orange-500/25"
    >
      {text}
    </button>
  )
}