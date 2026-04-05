import { useState } from 'react'

const navItems = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'exam', label: 'Exam Prep', icon: '📝' },
  { id: 'glossary', label: 'Glossary', icon: '📚' },
  { id: 'transaction', label: 'Transaction Flow', icon: '🔄' },
  { id: 'coach', label: 'AI Coach', icon: '🤖' },
]

export default function Navigation({ activeSection, setActiveSection }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-navy-800 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setActiveSection('home')}
          >
            <div className="w-8 h-8 bg-gold-500 rounded-lg flex items-center justify-center text-lg font-bold text-navy-900">
              RE
            </div>
            <span className="font-bold text-lg tracking-tight">
              Pro<span className="text-gold-400">Coach</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  activeSection === item.id
                    ? 'bg-gold-500 text-navy-900'
                    : 'text-gray-300 hover:bg-navy-700 hover:text-white'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-navy-700 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className={`w-5 h-0.5 bg-white mb-1 transition-transform ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
            <div className={`w-5 h-0.5 bg-white mb-1 transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
            <div className={`w-5 h-0.5 bg-white transition-transform ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-3 space-y-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => { setActiveSection(item.id); setMenuOpen(false) }}
                className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-gold-500 text-navy-900'
                    : 'text-gray-300 hover:bg-navy-700'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
