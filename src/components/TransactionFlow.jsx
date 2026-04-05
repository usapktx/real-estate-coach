import { useState } from 'react'
import { buyerJourney, sellerJourney, transactionParties } from '../data/transactionSteps'

export default function TransactionFlow() {
  const [view, setView] = useState('buyer') // buyer | seller | parties
  const [expanded, setExpanded] = useState(null)

  const journey = view === 'buyer' ? buyerJourney : sellerJourney

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="section-title">Real Estate Transaction Flow</h1>
        <p className="section-subtitle">Master the complete journey — from first contact to keys in hand. Know every step, every party, every deadline.</p>

        {/* View toggle */}
        <div className="flex gap-2 flex-wrap">
          {[
            { id: 'buyer', label: '🏡 Buyer\'s Journey', count: buyerJourney.length },
            { id: 'seller', label: '💰 Seller\'s Journey', count: sellerJourney.length },
            { id: 'parties', label: '👥 Transaction Parties', count: transactionParties.length },
          ].map(v => (
            <button
              key={v.id}
              onClick={() => { setView(v.id); setExpanded(null) }}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                view === v.id ? 'bg-navy-700 text-white' : 'border border-gray-200 text-gray-600 hover:border-navy-300'
              }`}
            >
              {v.label} <span className="ml-1 text-xs opacity-70">{v.count} steps</span>
            </button>
          ))}
        </div>
      </div>

      {/* PARTIES view */}
      {view === 'parties' && (
        <div className="space-y-4">
          {transactionParties.map((p, i) => (
            <div
              key={i}
              className="card cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setExpanded(expanded === i ? null : i)}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-navy-800 text-base">{p.party}</h3>
                  <p className="text-gray-600 text-sm mt-1 line-clamp-2">{p.role}</p>
                </div>
                <span className={`text-gray-400 flex-shrink-0 transition-transform ${expanded === i ? 'rotate-180' : ''}`}>▼</span>
              </div>

              {expanded === i && (
                <div className="mt-4 border-t pt-4 grid sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <h4 className="font-bold text-navy-600 text-xs uppercase tracking-wide mb-1">Full Role</h4>
                    <p className="text-gray-700">{p.role}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-green-700 text-xs uppercase tracking-wide mb-1">Compensation</h4>
                    <p className="text-gray-700">{p.compensation}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-700 text-xs uppercase tracking-wide mb-1">Duties</h4>
                    <p className="text-gray-700">{p.duties}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-amber-700 text-xs uppercase tracking-wide mb-1">When to Contact</h4>
                    <p className="text-gray-700">{p.contactWhen}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* JOURNEY view */}
      {view !== 'parties' && (
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200 hidden md:block" />

          <div className="space-y-4">
            {journey.map((step, i) => (
              <div key={step.step} className="relative">
                {/* Step number circle */}
                <div className="hidden md:flex absolute left-4 top-6 w-8 h-8 rounded-full bg-navy-700 text-white text-sm font-bold items-center justify-center z-10">
                  {step.step}
                </div>

                <div
                  className="card md:ml-16 cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setExpanded(expanded === i ? null : i)}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="text-2xl">{step.icon}</span>
                        <h3 className="font-bold text-navy-800">{step.title}</h3>
                        <span className="badge bg-gray-100 text-gray-600 text-xs">{step.duration}</span>
                        <span className="md:hidden badge bg-navy-100 text-navy-700">Step {step.step}</span>
                      </div>
                      <p className="text-gray-600 text-sm line-clamp-2">{step.description}</p>
                    </div>
                    <span className={`text-gray-400 flex-shrink-0 transition-transform duration-200 ${expanded === i ? 'rotate-180' : ''}`}>▼</span>
                  </div>

                  {expanded === i && (
                    <div className="mt-5 border-t pt-5 space-y-4">
                      <p className="text-gray-700 text-sm">{step.description}</p>

                      {/* Actions */}
                      <div>
                        <h4 className="font-bold text-navy-700 text-xs uppercase tracking-wide mb-2">Action Items</h4>
                        <ul className="space-y-1.5">
                          {step.actions.map((action, ai) => (
                            <li key={ai} className="flex items-start gap-2 text-sm text-gray-700">
                              <span className="w-5 h-5 flex-shrink-0 rounded-full bg-navy-100 text-navy-700 flex items-center justify-center text-xs font-bold mt-0.5">
                                {ai + 1}
                              </span>
                              {action}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        {/* Parties */}
                        <div>
                          <h4 className="font-bold text-blue-700 text-xs uppercase tracking-wide mb-2">Parties Involved</h4>
                          <div className="flex flex-wrap gap-1.5">
                            {step.parties.map((p, pi) => (
                              <span key={pi} className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-lg">{p}</span>
                            ))}
                          </div>
                        </div>

                        {/* Common mistakes */}
                        {step.commonMistakes && (
                          <div>
                            <h4 className="font-bold text-red-600 text-xs uppercase tracking-wide mb-2">⚠ Common Mistakes</h4>
                            <p className="text-sm text-gray-700 bg-red-50 border border-red-100 rounded-lg p-2.5">{step.commonMistakes}</p>
                          </div>
                        )}
                      </div>

                      {/* Agent tips */}
                      {step.agentTips && (
                        <div className="bg-gold-50 border-l-4 border-gold-400 rounded-r-xl p-3">
                          <h4 className="font-bold text-gold-700 text-xs uppercase tracking-wide mb-1">💡 Agent Pro Tip</h4>
                          <p className="text-sm text-gray-800">{step.agentTips}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
