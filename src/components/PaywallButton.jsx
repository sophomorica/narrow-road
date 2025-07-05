// src/components/PaywallButton.jsx
import React from 'react'

export default function PaywallButton({ text, page }) {
  return (
    <button
      onClick={() => window.location.href = page}
      className="px-8 py-3 bg-purple-600 hover:bg-purple-700 rounded-full font-medium transition-colors"
    >
      {text}
    </button>
  )
}