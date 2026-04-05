import { useState, useRef, useEffect } from 'react'

const STORAGE_KEY = 'recoach_api_key'

const scenarios = [
  {
    id: 'buyer_agent',
    icon: '🏡',
    title: 'Buyer Client Roleplay',
    description: 'Practice as a buyer\'s agent. AI plays a real buyer — you handle objections, qualify needs, and guide them through the process.',
    systemPrompt: `You are playing the role of a realistic home buyer looking for their first home. You have the following profile:
- Budget: $350,000-$400,000
- Looking in a suburban Texas city (your choice — DFW, Austin, Houston, San Antonio area)
- Need 3 bedrooms, at least 2 bathrooms, good school district
- Concerns: You've heard the market is competitive, you're worried about getting a fair deal, you're not sure how the whole process works, and you're skeptical about agent commissions
- You tend to ask questions, raise objections, and need things explained clearly

The USER is a real estate agent trying to represent you as a client. Engage naturally as a buyer would — ask questions, have concerns, be somewhat skeptical but open-minded.

After each exchange, add a brief [COACH NOTE: ...] giving the user (the agent) feedback on what they said — what they did well, what they could improve, and specific phrases or techniques they should use. Keep the coaching specific and practical.`
  },
  {
    id: 'seller_agent',
    icon: '💰',
    title: 'Seller Listing Presentation',
    description: 'Practice your listing presentation. AI plays a seller comparing you to other agents — win the listing.',
    systemPrompt: `You are playing the role of a homeowner who wants to sell their home in Texas. Your profile:
- Home value: approximately $475,000
- Been in the home 8 years, built equity
- Have already met with 2 other agents who quoted different prices
- One agent was very aggressive and promised an inflated price. Another was conservative.
- You care about: getting top dollar, selling quickly (within 60 days), and working with someone trustworthy
- You have some skepticism about agent commissions and wonder why you can't just sell it yourself

The USER is a real estate agent giving you their listing presentation. Ask hard questions about their marketing plan, pricing strategy, and commission. Push back sometimes.

After each exchange, add [COACH NOTE: ...] coaching the user (the agent) on their listing presentation skills — what worked, what to improve, scripts to use, pricing conversation techniques.`
  },
  {
    id: 'objections',
    icon: '⚖️',
    title: 'Objection Handling Practice',
    description: 'Face the toughest client objections — commissions, timing, competing agents, and more. Build your confidence.',
    systemPrompt: `You are a coaching simulator. Give the USER (a new real estate agent) one objection at a time that clients commonly raise. After their response, give them detailed feedback:

Common objections to cover:
1. "Your commission is too high. I'll just use a discount broker."
2. "I want to wait until the market is better."
3. "My neighbor is a real estate agent. I should use them."
4. "I found the house myself online — why do I need a buyer's agent?"
5. "The other agent said they can get me more for my home."
6. "I've heard horror stories about agents. How are you different?"
7. "I want to sell it myself (FSBO) to save money."
8. "I'm not ready to sign a buyer representation agreement."

Start with one objection. After their response, give [FEEDBACK: ...] with a score 1-10, what they did well, what to improve, and a model response they could use. Then give the next objection.`
  },
  {
    id: 'loan_coach',
    icon: '🏦',
    title: 'Mortgage & Loan Process',
    description: 'Deep dive into the loan process — how to pre-qualify clients, explain loan types, and get deals across the finish line.',
    systemPrompt: `You are an expert mortgage coaching assistant for a new real estate agent. Your role is to:

1. Explain the complete mortgage process step by step
2. Help the agent understand loan types (conventional, FHA, VA, USDA, jumbo, ARM, fixed)
3. Teach how to pre-qualify buyers before showing homes
4. Explain what can kill a loan and how to prevent it
5. Discuss how to work effectively with lenders
6. Cover Texas-specific loan programs (VLB, etc.)
7. Explain what happens when appraisals come in low
8. Discuss creative financing strategies for difficult situations

Start by asking what aspect of the mortgage process the agent wants to learn about, then provide detailed, practical coaching. Use real numbers and examples. When relevant, roleplay as a loan officer explaining things to a client.`
  },
  {
    id: 'prospecting',
    icon: '📞',
    title: 'Prospecting & Lead Generation',
    description: 'Learn where to find listings, build a client base, and master the follow-up systems that create consistent business.',
    systemPrompt: `You are an expert real estate business coach. The USER is a new real estate agent who needs to build their business from scratch. Coach them on:

1. Prospecting methods: sphere of influence, expired listings, FSBOs, geographic farming, direct mail, social media
2. Where to find off-market deals and investment opportunities
3. Building relationships with other agents, title companies, and lenders
4. Scripts for calling FSBOs and expired listings
5. Setting up a CRM and follow-up system
6. Open house strategies to generate buyer and seller leads
7. Social media marketing for real estate
8. Networking events, investor meetups, and community involvement
9. Building relationships with divorce attorneys, estate attorneys, and relocation companies
10. How to find the best deals for buyer clients: MLS strategies, new listings alerts, off-market, foreclosures, estate sales

Be practical, give specific scripts and action steps. Ask the agent about their current situation to give personalized advice.`
  },
  {
    id: 'negotiation',
    icon: '🤝',
    title: 'Negotiation Mastery',
    description: 'Practice high-stakes negotiation scenarios — multiple offers, price reductions, inspection battles, and creative deal-making.',
    systemPrompt: `You are a real estate negotiation coach AND scenario partner. Run the USER (a real estate agent) through challenging negotiation scenarios:

Scenarios to cover:
1. Multiple offers situation — how to advise buyer clients to win
2. Seller won't budge on price despite market data
3. Inspection reveals major issues — negotiating repairs vs. price reduction
4. Appraisal comes in $25,000 below purchase price
5. Buyer wants to back out after option period — negotiating early release
6. Seller needs leaseback — structuring the agreement
7. New construction negotiation — what's actually negotiable
8. Investor making lowball offers — how to present them effectively
9. Competing with a cash offer when your client needs financing

Pick a scenario based on what the user wants to practice, then roleplay it. After each exchange give [COACH NOTE: ...] feedback on their negotiation strategy and specific tactics to improve.`
  },
]

export default function AICoach() {
  const [selectedScenario, setSelectedScenario] = useState(null)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [apiKey, setApiKey] = useState(() => localStorage.getItem(STORAGE_KEY) || '')
  const [showApiSettings, setShowApiSettings] = useState(false)
  const [apiKeyInput, setApiKeyInput] = useState('')
  const [error, setError] = useState(null)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  function saveApiKey() {
    const key = apiKeyInput.trim()
    localStorage.setItem(STORAGE_KEY, key)
    setApiKey(key)
    setShowApiSettings(false)
    setApiKeyInput('')
  }

  function startScenario(scenario) {
    setSelectedScenario(scenario)
    setMessages([{
      role: 'assistant',
      content: getOpeningMessage(scenario.id)
    }])
    setError(null)
    setTimeout(() => inputRef.current?.focus(), 100)
  }

  function getOpeningMessage(id) {
    const openings = {
      buyer_agent: "Hi! I found your number online. My wife and I are looking to buy our first home in the area — probably in the $350,000 to $400,000 range. We've been renting for 5 years and finally feel ready, but honestly, we're a little overwhelmed and not sure where to start. Can you help us?",
      seller_agent: "Thanks for coming over. I've already met with two other agents this week, so I've heard a few different perspectives. Before we get started, can you tell me a bit about yourself and why I should list with you specifically?",
      objections: "Let's practice your objection handling! Here's your first one:\n\n**Objection:** 'Your commission is too high. I looked it up — real estate commissions are completely negotiable, and I found a discount broker who will list my home for 1%. Why should I pay you 3%?'\n\nHow do you respond?",
      loan_coach: "Welcome to mortgage coaching! I can help you master the loan process so you can confidently work with any buyer situation.\n\nWhat would you like to focus on?\n1. Understanding loan types (FHA, VA, Conventional, etc.)\n2. How to pre-qualify buyers effectively\n3. What kills deals in underwriting and how to prevent it\n4. Working with lenders and the timeline\n5. Handling a low appraisal\n6. Creative financing strategies\n\nJust tell me what you want to learn, or ask any specific question!",
      prospecting: "Let's build your real estate business from the ground up!\n\nFirst, tell me about your situation: How long have you been licensed? Do you have a geographic area or specialty in mind? And what's your biggest challenge right now — is it finding listings, finding buyers, or converting leads to clients?\n\nOnce I know where you are, I can give you specific, actionable strategies that actually work.",
      negotiation: "Ready to sharpen your negotiation skills! Let's run through some scenarios.\n\nWhich situation would you like to practice?\n1. **Multiple offers** — helping your buyer win in a competitive situation\n2. **Stubborn seller** — seller won't adjust price despite weak market data\n3. **Inspection battle** — major issues found, negotiating repairs vs. credits\n4. **Low appraisal** — $25K gap between price and appraised value\n5. **Other** — describe a specific situation you're facing\n\nPick a number or describe your scenario!",
    }
    return openings[id] || "Hello! I'm ready to coach you. How can I help?"
  }

  async function sendMessage() {
    if (!input.trim() || loading) return
    if (!apiKey) {
      setShowApiSettings(true)
      return
    }

    const userMessage = { role: 'user', content: input.trim() }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)
    setError(null)

    const allMessages = [
      ...messages.filter(m => m.role !== 'system'),
      userMessage
    ].map(m => ({ role: m.role, content: m.content }))

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: allMessages,
          systemPrompt: selectedScenario.systemPrompt,
          apiKey,
        })
      })

      if (!response.ok) {
        const err = await response.json()
        throw new Error(err.error || 'API request failed')
      }

      // Stream response
      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let assistantContent = ''

      setMessages(prev => [...prev, { role: 'assistant', content: '' }])

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value)
        const lines = chunk.split('\n')

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6).trim()
            if (data === '[DONE]') break
            try {
              const parsed = JSON.parse(data)
              if (parsed.text) {
                assistantContent += parsed.text
                setMessages(prev => {
                  const updated = [...prev]
                  updated[updated.length - 1] = { role: 'assistant', content: assistantContent }
                  return updated
                })
              }
              if (parsed.error) throw new Error(parsed.error)
            } catch {}
          }
        }
      }
    } catch (err) {
      setError(err.message)
      setMessages(prev => prev.filter((_, i) => i !== prev.length - 1))
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  // Format message with coach notes highlighted
  function formatMessage(content) {
    const parts = content.split(/(\[COACH NOTE:.*?\]|\[FEEDBACK:.*?\]|\[COACH:.*?\])/s)
    return parts.map((part, i) => {
      if (/^\[(COACH NOTE|FEEDBACK|COACH):/.test(part)) {
        const label = part.match(/^\[(\w+\s?\w+):/)?.[1] || 'Note'
        const text = part.replace(/^\[\w+\s?\w+:\s*/, '').replace(/\]$/, '')
        return (
          <div key={i} className="mt-3 bg-amber-50 border border-amber-200 rounded-xl p-3">
            <div className="text-xs font-bold text-amber-700 uppercase tracking-wide mb-1">💡 {label}</div>
            <div className="text-sm text-amber-900">{text}</div>
          </div>
        )
      }
      // Handle markdown-like bold
      const formatted = part.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      return <span key={i} dangerouslySetInnerHTML={{ __html: formatted }} />
    })
  }

  // SCENARIO SELECTION
  if (!selectedScenario) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="section-title">AI Coach</h1>
            <p className="section-subtitle">Practice real scenarios, get coached in real time. Powered by Claude AI.</p>
          </div>
          <button
            onClick={() => setShowApiSettings(true)}
            className={`flex items-center gap-2 text-sm px-3 py-2 rounded-lg border transition-colors ${
              apiKey ? 'border-green-300 text-green-700 bg-green-50' : 'border-amber-300 text-amber-700 bg-amber-50'
            }`}
          >
            {apiKey ? '✓ API Connected' : '⚙ Setup API Key'}
          </button>
        </div>

        {!apiKey && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 text-sm text-amber-800">
            <strong>Setup required:</strong> The AI Coach uses the Anthropic Claude API. Click "Setup API Key" above to enter your API key.
            Get yours at{' '}
            <span className="font-semibold">console.anthropic.com</span>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {scenarios.map(s => (
            <div
              key={s.id}
              className="card hover:shadow-lg cursor-pointer transition-all hover:border-navy-200 border border-transparent"
              onClick={() => startScenario(s)}
            >
              <div className="text-3xl mb-3">{s.icon}</div>
              <h3 className="font-bold text-navy-800 mb-2">{s.title}</h3>
              <p className="text-gray-600 text-sm">{s.description}</p>
              <div className="mt-4 text-navy-600 text-sm font-semibold">Start Practice →</div>
            </div>
          ))}
        </div>

        {/* API Key Modal */}
        {showApiSettings && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
              <h2 className="text-lg font-bold text-navy-800 mb-2">Anthropic API Key</h2>
              <p className="text-sm text-gray-600 mb-4">
                Your key is stored only in your browser's local storage and never sent to any server other than Anthropic's API directly.
              </p>
              <input
                type="password"
                placeholder="sk-ant-..."
                value={apiKeyInput}
                onChange={e => setApiKeyInput(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-navy-400"
                onKeyDown={e => e.key === 'Enter' && saveApiKey()}
              />
              {apiKey && (
                <p className="text-xs text-green-600 mb-3">Current key: {apiKey.slice(0, 12)}...</p>
              )}
              <div className="flex gap-2">
                <button onClick={() => setShowApiSettings(false)} className="flex-1 btn-outline py-2">Cancel</button>
                <button onClick={saveApiKey} className="flex-1 btn-primary py-2">Save Key</button>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  // CHAT INTERFACE
  return (
    <div className="max-w-3xl mx-auto px-4 py-4 flex flex-col h-[calc(100vh-9rem)]">
      {/* Chat header */}
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={() => setSelectedScenario(null)}
          className="text-gray-500 hover:text-navy-700 text-sm flex items-center gap-1"
        >
          ← Back
        </button>
        <div className="flex items-center gap-2">
          <span className="text-2xl">{selectedScenario.icon}</span>
          <div>
            <div className="font-bold text-navy-800 text-sm">{selectedScenario.title}</div>
            <div className="text-xs text-gray-500">AI-powered coaching session</div>
          </div>
        </div>
        <div className="ml-auto flex gap-2">
          <button
            onClick={() => {
              setMessages([{ role: 'assistant', content: getOpeningMessage(selectedScenario.id) }])
              setError(null)
            }}
            className="text-xs text-gray-500 hover:text-navy-700 px-2 py-1 rounded-lg border border-gray-200 hover:border-navy-300"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pb-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} message-enter`}>
            {msg.role === 'assistant' && (
              <div className="w-7 h-7 rounded-full bg-navy-700 flex items-center justify-center text-white text-xs mr-2 mt-1 flex-shrink-0">
                AI
              </div>
            )}
            <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
              msg.role === 'user'
                ? 'bg-navy-700 text-white rounded-br-none'
                : 'bg-white shadow-sm border border-gray-100 text-gray-800 rounded-bl-none'
            }`}>
              {msg.role === 'assistant' ? formatMessage(msg.content) : msg.content}
              {msg.role === 'assistant' && loading && i === messages.length - 1 && !msg.content && (
                <div className="flex gap-1 py-1">
                  {[0,1,2].map(n => <div key={n} className="w-2 h-2 bg-gray-400 rounded-full typing-dot" />)}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && messages[messages.length - 1]?.role !== 'assistant' && (
          <div className="flex justify-start message-enter">
            <div className="w-7 h-7 rounded-full bg-navy-700 flex items-center justify-center text-white text-xs mr-2 mt-1 flex-shrink-0">AI</div>
            <div className="bg-white shadow-sm border border-gray-100 rounded-2xl rounded-bl-none px-4 py-3">
              <div className="flex gap-1">
                {[0,1,2].map(n => <div key={n} className="w-2 h-2 bg-gray-400 rounded-full typing-dot" />)}
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-700">
            <strong>Error:</strong> {error}
            {error.includes('API key') && (
              <button onClick={() => setShowApiSettings(true)} className="ml-2 underline font-semibold">
                Update API Key
              </button>
            )}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="border-t pt-4">
        <div className="flex gap-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your response... (Enter to send, Shift+Enter for new line)"
            rows={2}
            className="flex-1 border border-gray-300 rounded-xl px-4 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-navy-400"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            className="btn-primary px-4 self-end py-2.5 h-fit"
          >
            Send
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-1.5">Press Enter to send • Shift+Enter for new line</p>
      </div>

      {/* API Key Modal (in chat) */}
      {showApiSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h2 className="text-lg font-bold text-navy-800 mb-2">API Key Required</h2>
            <p className="text-sm text-gray-600 mb-4">Enter your Anthropic API key to use the AI Coach. Your key is stored locally in your browser.</p>
            <input
              type="password"
              placeholder="sk-ant-..."
              value={apiKeyInput}
              onChange={e => setApiKeyInput(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-navy-400"
              onKeyDown={e => e.key === 'Enter' && saveApiKey()}
              autoFocus
            />
            <div className="flex gap-2">
              <button onClick={() => setShowApiSettings(false)} className="flex-1 btn-outline py-2">Cancel</button>
              <button onClick={saveApiKey} disabled={!apiKeyInput.trim()} className="flex-1 btn-primary py-2">Save & Continue</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
