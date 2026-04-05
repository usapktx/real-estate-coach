import { useState } from 'react'
import Navigation from './components/Navigation'
import Home from './components/Home'
import ExamPrep from './components/ExamPrep'
import Glossary from './components/Glossary'
import TransactionFlow from './components/TransactionFlow'
import AICoach from './components/AICoach'

export default function App() {
  const [activeSection, setActiveSection] = useState('home')

  const sections = {
    home: <Home setActiveSection={setActiveSection} />,
    exam: <ExamPrep />,
    glossary: <Glossary />,
    transaction: <TransactionFlow />,
    coach: <AICoach />,
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="flex-1">
        {sections[activeSection]}
      </main>
      <footer className="bg-navy-900 text-gray-400 text-center py-4 text-sm">
        <p>RealEstate Pro Coach &mdash; Your path to becoming a licensed real estate agent</p>
      </footer>
    </div>
  )
}
