import { useState, useMemo } from 'react'
import { glossaryTerms, getCategories } from '../data/glossaryTerms'

export default function Glossary() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [expandedId, setExpandedId] = useState(null)

  const categories = ['All', ...getCategories()]

  const filtered = useMemo(() => {
    return glossaryTerms.filter(t => {
      const matchSearch = !search || (
        t.term.toLowerCase().includes(search.toLowerCase()) ||
        t.definition.toLowerCase().includes(search.toLowerCase()) ||
        t.usage?.toLowerCase().includes(search.toLowerCase())
      )
      const matchCat = selectedCategory === 'All' || t.category === selectedCategory
      return matchSearch && matchCat
    })
  }, [search, selectedCategory])

  const categoryColors = {
    'Financing': 'bg-blue-100 text-blue-700',
    'Contracts': 'bg-purple-100 text-purple-700',
    'Agency': 'bg-green-100 text-green-700',
    'Valuation': 'bg-amber-100 text-amber-700',
    'Title & Closing': 'bg-red-100 text-red-700',
    'Investment': 'bg-emerald-100 text-emerald-700',
    'Professional Slang': 'bg-pink-100 text-pink-700',
    'Texas Specific': 'bg-orange-100 text-orange-700',
    'Legal': 'bg-indigo-100 text-indigo-700',
    'Distressed Property': 'bg-gray-100 text-gray-600',
  }

  function getCategoryColor(cat) {
    return categoryColors[cat] || 'bg-navy-100 text-navy-600'
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="section-title">Real Estate Glossary</h1>
        <p className="section-subtitle">Master the terms professionals use daily — definitions, context, and real examples</p>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            <input
              type="text"
              placeholder="Search terms, definitions..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-400"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors border ${
                  selectedCategory === cat
                    ? 'bg-navy-700 text-white border-navy-700'
                    : 'border-gray-200 text-gray-600 hover:border-navy-300 hover:text-navy-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-2">{filtered.length} terms found</p>
      </div>

      {/* Terms Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map(term => {
          const isExpanded = expandedId === term.id
          return (
            <div
              key={term.id}
              className={`card cursor-pointer transition-all duration-200 hover:shadow-lg ${isExpanded ? 'md:col-span-2' : ''}`}
              onClick={() => setExpandedId(isExpanded ? null : term.id)}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h3 className="font-bold text-navy-800 text-base">{term.term}</h3>
                    <span className={`badge ${getCategoryColor(term.category)}`}>{term.category}</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">{term.definition}</p>
                </div>
                <span className={`text-gray-400 transition-transform duration-200 flex-shrink-0 ${isExpanded ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </div>

              {isExpanded && (
                <div className="mt-4 space-y-4 border-t pt-4" onClick={e => e.stopPropagation()}>
                  {/* Full definition */}
                  <div>
                    <h4 className="text-xs font-bold text-navy-600 uppercase tracking-wider mb-1">Definition</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">{term.definition}</p>
                  </div>

                  {/* When to use */}
                  {term.usage && (
                    <div>
                      <h4 className="text-xs font-bold text-green-700 uppercase tracking-wider mb-1">When & How to Use</h4>
                      <p className="text-gray-700 text-sm leading-relaxed">{term.usage}</p>
                    </div>
                  )}

                  {/* Real example */}
                  {term.example && (
                    <div className="bg-amber-50 border-l-4 border-amber-400 rounded-r-lg p-3">
                      <h4 className="text-xs font-bold text-amber-700 uppercase tracking-wider mb-1">Real World Example</h4>
                      <p className="text-amber-900 text-sm leading-relaxed italic">"{term.example}"</p>
                    </div>
                  )}

                  {/* Related terms */}
                  {term.relatedTerms?.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold text-navy-600 uppercase tracking-wider mb-1.5">Related Terms</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {term.relatedTerms.map(rt => (
                          <button
                            key={rt}
                            onClick={() => { setSearch(rt); setExpandedId(null) }}
                            className="text-xs px-2 py-1 bg-navy-50 text-navy-600 rounded-lg hover:bg-navy-100 transition-colors"
                          >
                            {rt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <div className="text-4xl mb-3">🔍</div>
          <p>No terms found. Try a different search or category.</p>
        </div>
      )}
    </div>
  )
}
