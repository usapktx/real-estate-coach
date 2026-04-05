const features = [
  {
    id: 'exam',
    icon: '📝',
    title: 'Exam Prep',
    description: 'Practice with 125+ real-style Texas TREC exam questions. Get instant feedback and explanations. New questions every test — no repetition.',
    badge: 'Texas Priority',
    badgeColor: 'bg-blue-100 text-blue-700',
    highlights: ['125+ exam-style questions', 'Timed test mode', 'Detailed explanations', 'Score analysis']
  },
  {
    id: 'glossary',
    icon: '📚',
    title: 'Real Estate Glossary',
    description: 'Master 60+ essential real estate terms and industry slang. Know what professionals really mean when they say "ARM," "NOI," or "pocket listing."',
    badge: 'Field Ready',
    badgeColor: 'bg-green-100 text-green-700',
    highlights: ['60+ terms with examples', 'Category filters', 'When & how to use each term', 'Transaction slang explained']
  },
  {
    id: 'transaction',
    icon: '🔄',
    title: 'Transaction Flow',
    description: 'Understand the complete buyer and seller journey — every step, every party, every deadline. Know exactly who does what and when.',
    badge: 'Step by Step',
    badgeColor: 'bg-purple-100 text-purple-700',
    highlights: ['12-step buyer journey', '10-step seller journey', 'All parties explained', 'Agent tips for each step']
  },
  {
    id: 'coach',
    icon: '🤖',
    title: 'AI Coach',
    description: 'Practice real client scenarios with AI. Roleplay as a buyer\'s agent, seller\'s agent, or get coached on loan processes, prospecting, and negotiations.',
    badge: 'Powered by Claude AI',
    badgeColor: 'bg-orange-100 text-orange-700',
    highlights: ['Client roleplay scenarios', 'Objection handling', 'Loan process coaching', 'Listing & prospecting tips']
  },
]

const stats = [
  { value: '125+', label: 'Exam Questions' },
  { value: '60+', label: 'Glossary Terms' },
  { value: '22', label: 'Transaction Steps' },
  { value: '10', label: 'Topic Areas' },
]

export default function Home({ setActiveSection }) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Hero */}
      <div className="text-center mb-14">
        <div className="inline-block bg-gold-100 text-gold-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
          Texas TREC Focused • All USA States Covered
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-navy-900 mb-4 leading-tight">
          Become a Real Estate Agent<br />
          <span className="text-gold-500">The Right Way</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
          Your complete training platform — from passing the licensing exam to closing your first deal.
          Study smarter with real exam questions, essential terminology, and AI-powered coaching.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={() => setActiveSection('exam')}
            className="btn-primary text-base px-6 py-3"
          >
            Start Practice Exam →
          </button>
          <button
            onClick={() => setActiveSection('coach')}
            className="btn-outline text-base px-6 py-3"
          >
            Try AI Coach
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
        {stats.map(s => (
          <div key={s.label} className="card text-center py-5">
            <div className="text-3xl font-extrabold text-navy-700">{s.value}</div>
            <div className="text-gray-500 text-sm mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-2 gap-6 mb-14">
        {features.map(f => (
          <div
            key={f.id}
            className="card hover:shadow-lg transition-shadow duration-200 cursor-pointer border border-transparent hover:border-navy-200"
            onClick={() => setActiveSection(f.id)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="text-4xl">{f.icon}</div>
              <span className={`badge ${f.badgeColor}`}>{f.badge}</span>
            </div>
            <h3 className="text-xl font-bold text-navy-800 mb-2">{f.title}</h3>
            <p className="text-gray-600 text-sm mb-4">{f.description}</p>
            <ul className="space-y-1">
              {f.highlights.map(h => (
                <li key={h} className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-4 h-4 rounded-full bg-navy-100 text-navy-700 flex items-center justify-center text-xs flex-shrink-0">✓</span>
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <span className="text-navy-600 text-sm font-semibold hover:text-navy-800">
                Open {f.title} →
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Texas Focus Banner */}
      <div className="bg-navy-800 text-white rounded-2xl p-8 text-center">
        <div className="text-4xl mb-3">⭐</div>
        <h2 className="text-2xl font-bold mb-3">Texas TREC Exam Focus</h2>
        <p className="text-gray-300 max-w-2xl mx-auto text-sm leading-relaxed">
          Our exam questions are based on the Texas Real Estate Commission (TREC) licensing exam format —
          covering all 6 required courses: Principles of Real Estate I & II, Law of Agency, Law of Contracts,
          Promulgated Contract Forms, and Real Estate Finance. Questions also cover national topics tested
          on the PSI/Pearson VUE national exam portion.
        </p>
      </div>
    </div>
  )
}
