'use client'

import { useState } from 'react'
import { ApiSection } from '@/components/api-section'

export default function ApiReference() {
  const [activeLanguage, setActiveLanguage] = useState<'js' | 'go'>('js')

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1>API Reference</h1>

      <p className="text-lg mb-8">
        Complete documentation for all functions and data structures in degache.
      </p>

      {/* Language Selector */}
      <div className="flex mb-8 border-b border-gray-200 dark:border-gray-700">
        <button
          className={`px-6 py-3 text-sm font-medium border-b-2 ${
            activeLanguage === 'js'
              ? 'border-primary text-primary'
              : 'border-transparent text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
          }`}
          onClick={() => setActiveLanguage('js')}
        >
          JavaScript/TypeScript
        </button>
        <button
          className={`px-6 py-3 text-sm font-medium border-b-2 ${
            activeLanguage === 'go'
              ? 'border-primary text-primary'
              : 'border-transparent text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
          }`}
          onClick={() => setActiveLanguage('go')}
        >
          Go
        </button>
      </div>

      <ApiSection language={activeLanguage} />
    </div>
  )
}
