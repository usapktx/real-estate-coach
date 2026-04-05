import { useState, useEffect, useRef } from 'react'
import { getRandomQuestions, getTopics } from '../data/examQuestions'

const QUESTIONS_PER_TEST = 25
const STORAGE_KEY = 'recoach_used_question_ids'
const TIMER_SECONDS = 75 * 60 // 75 minutes for 25 questions

function getUsedIds() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') } catch { return [] }
}
function saveUsedIds(ids) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
}

export default function ExamPrep() {
  const [phase, setPhase] = useState('config') // config | test | review | results
  const [questions, setQuestions] = useState([])
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({}) // { questionId: selectedIndex }
  const [revealed, setRevealed] = useState({}) // { questionId: true }
  const [filterTopic, setFilterTopic] = useState('All')
  const [timerEnabled, setTimerEnabled] = useState(true)
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS)
  const [testComplete, setTestComplete] = useState(false)
  const timerRef = useRef(null)

  const topics = ['All', ...getTopics()]

  useEffect(() => {
    if (phase === 'test' && timerEnabled && !testComplete) {
      timerRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            clearInterval(timerRef.current)
            finishTest()
            return 0
          }
          return t - 1
        })
      }, 1000)
    }
    return () => clearInterval(timerRef.current)
  }, [phase, timerEnabled, testComplete])

  function startTest() {
    const usedIds = getUsedIds()
    const selected = getRandomQuestions(QUESTIONS_PER_TEST, usedIds)
    setQuestions(selected)
    setAnswers({})
    setRevealed({})
    setCurrent(0)
    setTimeLeft(TIMER_SECONDS)
    setTestComplete(false)
    setPhase('test')
  }

  function handleAnswer(questionId, optionIndex) {
    if (revealed[questionId]) return
    setAnswers(prev => ({ ...prev, [questionId]: optionIndex }))
  }

  function submitAnswer(questionId) {
    if (answers[questionId] === undefined) return
    setRevealed(prev => ({ ...prev, [questionId]: true }))
  }

  function finishTest() {
    clearInterval(timerRef.current)
    setTestComplete(true)
    // Save used question IDs
    const usedIds = getUsedIds()
    const newIds = [...new Set([...usedIds, ...questions.map(q => q.id)])]
    saveUsedIds(newIds)
    setPhase('results')
  }

  function getScore() {
    return questions.reduce((acc, q) => {
      if (answers[q.id] === q.correct) return acc + 1
      return acc
    }, 0)
  }

  function formatTime(secs) {
    const m = Math.floor(secs / 60).toString().padStart(2, '0')
    const s = (secs % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  }

  const score = phase === 'results' ? getScore() : 0
  const scorePercent = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0
  const passed = scorePercent >= 70

  const topicBreakdown = () => {
    const map = {}
    questions.forEach(q => {
      if (!map[q.topic]) map[q.topic] = { correct: 0, total: 0 }
      map[q.topic].total++
      if (answers[q.id] === q.correct) map[q.topic].correct++
    })
    return map
  }

  // CONFIG screen
  if (phase === 'config') {
    const usedCount = getUsedIds().length
    return (
      <div className="max-w-2xl mx-auto px-4 py-10">
        <div className="card">
          <div className="text-center mb-8">
            <div className="text-5xl mb-3">📝</div>
            <h1 className="text-3xl font-bold text-navy-800">Practice Exam</h1>
            <p className="text-gray-500 mt-2">Simulate the real Texas TREC licensing exam experience</p>
          </div>

          <div className="bg-navy-50 rounded-xl p-5 mb-6 space-y-2 text-sm text-navy-700">
            <div className="flex justify-between"><span>Questions per test:</span><span className="font-bold">{QUESTIONS_PER_TEST}</span></div>
            <div className="flex justify-between"><span>Time limit:</span><span className="font-bold">75 minutes</span></div>
            <div className="flex justify-between"><span>Passing score:</span><span className="font-bold">70%</span></div>
            <div className="flex justify-between"><span>Questions used so far:</span><span className="font-bold">{usedCount} / 125</span></div>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Focus Topic (optional)</label>
              <select
                value={filterTopic}
                onChange={e => setFilterTopic(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy-400"
              >
                {topics.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>

            <label className="flex items-center gap-3 cursor-pointer">
              <div
                className={`w-11 h-6 rounded-full transition-colors relative ${timerEnabled ? 'bg-navy-600' : 'bg-gray-300'}`}
                onClick={() => setTimerEnabled(!timerEnabled)}
              >
                <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${timerEnabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </div>
              <span className="text-sm font-medium text-gray-700">Enable 75-minute timer</span>
            </label>
          </div>

          {usedCount > 100 && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-700 mb-4">
              You've used most questions. Some may repeat from earlier tests. {' '}
              <button onClick={() => { saveUsedIds([]); }} className="underline font-semibold">Reset question history</button>
            </div>
          )}

          <button onClick={startTest} className="btn-primary w-full py-3 text-base">
            Start Practice Exam
          </button>
        </div>
      </div>
    )
  }

  // RESULTS screen
  if (phase === 'results') {
    const breakdown = topicBreakdown()
    return (
      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="card mb-6">
          <div className="text-center mb-6">
            <div className="text-6xl mb-3">{passed ? '🎉' : '📖'}</div>
            <h2 className="text-3xl font-bold text-navy-800">{passed ? 'You Passed!' : 'Keep Studying'}</h2>
            <p className="text-gray-500 mt-1">Passing score is 70% or higher</p>
          </div>

          <div className="flex items-center justify-center mb-6">
            <div className={`text-6xl font-extrabold ${passed ? 'text-green-600' : 'text-red-500'}`}>
              {scorePercent}%
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6 text-center">
            <div className="bg-green-50 rounded-lg p-3">
              <div className="text-2xl font-bold text-green-700">{score}</div>
              <div className="text-xs text-green-600">Correct</div>
            </div>
            <div className="bg-red-50 rounded-lg p-3">
              <div className="text-2xl font-bold text-red-600">{questions.length - score}</div>
              <div className="text-xs text-red-500">Incorrect</div>
            </div>
            <div className="bg-navy-50 rounded-lg p-3">
              <div className="text-2xl font-bold text-navy-700">{questions.length}</div>
              <div className="text-xs text-navy-600">Total</div>
            </div>
          </div>

          {/* Topic breakdown */}
          <div>
            <h3 className="font-bold text-navy-700 mb-3">Performance by Topic</h3>
            <div className="space-y-2">
              {Object.entries(breakdown).map(([topic, { correct, total }]) => {
                const pct = Math.round((correct / total) * 100)
                return (
                  <div key={topic}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700">{topic}</span>
                      <span className={`font-semibold ${pct >= 70 ? 'text-green-600' : 'text-red-500'}`}>{correct}/{total} ({pct}%)</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${pct >= 70 ? 'bg-green-500' : 'bg-red-400'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={() => setPhase('review')} className="btn-outline flex-1 py-2.5">
            Review Answers
          </button>
          <button onClick={() => setPhase('config')} className="btn-primary flex-1 py-2.5">
            New Test
          </button>
        </div>
      </div>
    )
  }

  // REVIEW screen
  if (phase === 'review') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-navy-800">Answer Review</h2>
          <button onClick={() => setPhase('results')} className="btn-outline py-1.5 text-sm">
            ← Back to Results
          </button>
        </div>

        <div className="space-y-6">
          {questions.map((q, idx) => {
            const userAnswer = answers[q.id]
            const isCorrect = userAnswer === q.correct
            return (
              <div key={q.id} className={`card border-l-4 ${isCorrect ? 'border-green-500' : 'border-red-400'}`}>
                <div className="flex items-start gap-3 mb-3">
                  <span className={`text-lg ${isCorrect ? '✅' : '❌'}`}>{isCorrect ? '✅' : '❌'}</span>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">Q{idx + 1}: {q.question}</p>
                    <span className="badge bg-navy-100 text-navy-600 mt-1 inline-block">{q.topic}</span>
                  </div>
                </div>
                <div className="space-y-1.5 mb-3">
                  {q.options.map((opt, i) => (
                    <div key={i} className={`text-sm px-3 py-2 rounded-lg ${
                      i === q.correct ? 'bg-green-100 text-green-800 font-semibold' :
                      i === userAnswer && !isCorrect ? 'bg-red-100 text-red-700' : 'text-gray-600'
                    }`}>
                      {String.fromCharCode(65 + i)}. {opt}
                      {i === q.correct && ' ✓'}
                      {i === userAnswer && !isCorrect && ' (Your answer)'}
                    </div>
                  ))}
                </div>
                <div className="bg-blue-50 rounded-lg p-3 text-sm text-blue-800">
                  <span className="font-semibold">Explanation: </span>{q.explanation}
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-6 flex gap-3">
          <button onClick={() => setPhase('results')} className="btn-outline flex-1">← Results</button>
          <button onClick={() => setPhase('config')} className="btn-primary flex-1">New Test</button>
        </div>
      </div>
    )
  }

  // TEST screen
  const q = questions[current]
  if (!q) return null
  const isRevealed = revealed[q.id]
  const userAnswer = answers[q.id]
  const answered = Object.keys(answers).length
  const allAnswered = answered === questions.length

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Header bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="text-sm text-gray-500">
          Question <span className="font-bold text-navy-700">{current + 1}</span> of {questions.length}
        </div>
        <div className="flex items-center gap-4">
          {timerEnabled && (
            <div className={`font-mono font-bold text-sm px-3 py-1 rounded-lg ${timeLeft < 600 ? 'bg-red-100 text-red-700' : 'bg-navy-100 text-navy-700'}`}>
              ⏱ {formatTime(timeLeft)}
            </div>
          )}
          <div className="text-sm text-gray-500">{answered} answered</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-gray-200 rounded-full mb-6 overflow-hidden">
        <div
          className="h-full bg-navy-600 rounded-full transition-all"
          style={{ width: `${((current + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question card */}
      <div className="card mb-4">
        <div className="flex items-center gap-2 mb-4">
          <span className="badge bg-navy-100 text-navy-600">{q.topic}</span>
          {q.state === 'Texas' && <span className="badge bg-amber-100 text-amber-700">Texas-Specific</span>}
        </div>

        <p className="text-gray-900 font-semibold text-base mb-5">{q.question}</p>

        <div className="space-y-2.5">
          {q.options.map((opt, i) => {
            let style = 'border border-gray-200 text-gray-700 hover:border-navy-400 hover:bg-navy-50'
            if (isRevealed) {
              if (i === q.correct) style = 'border-2 border-green-500 bg-green-50 text-green-800 font-semibold'
              else if (i === userAnswer && userAnswer !== q.correct) style = 'border-2 border-red-400 bg-red-50 text-red-700'
              else style = 'border border-gray-200 text-gray-400'
            } else if (userAnswer === i) {
              style = 'border-2 border-navy-500 bg-navy-50 text-navy-800'
            }

            return (
              <button
                key={i}
                onClick={() => handleAnswer(q.id, i)}
                disabled={isRevealed}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-all duration-150 ${style}`}
              >
                <span className="font-bold mr-2">{String.fromCharCode(65 + i)}.</span> {opt}
              </button>
            )
          })}
        </div>

        {!isRevealed && (
          <button
            onClick={() => submitAnswer(q.id)}
            disabled={userAnswer === undefined}
            className="btn-primary mt-5 w-full py-2.5"
          >
            Submit Answer
          </button>
        )}

        {isRevealed && (
          <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <span>{userAnswer === q.correct ? '✅' : '❌'}</span>
              <span className="font-bold text-blue-800 text-sm">
                {userAnswer === q.correct ? 'Correct!' : `Incorrect. The correct answer is ${String.fromCharCode(65 + q.correct)}.`}
              </span>
            </div>
            <p className="text-blue-800 text-sm leading-relaxed">{q.explanation}</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setCurrent(c => Math.max(0, c - 1))}
          disabled={current === 0}
          className="btn-outline px-4 py-2 text-sm disabled:opacity-40"
        >
          ← Prev
        </button>

        <div className="flex-1 flex flex-wrap gap-1.5 justify-center">
          {questions.map((_, i) => {
            const qId = questions[i].id
            const isAnswered = answers[qId] !== undefined
            const isCurrent = i === current
            return (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-7 h-7 text-xs font-bold rounded-lg transition-colors ${
                  isCurrent ? 'bg-navy-700 text-white' :
                  isAnswered ? (revealed[qId] ? (answers[qId] === questions[i].correct ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-700') : 'bg-navy-200 text-navy-700') :
                  'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {i + 1}
              </button>
            )
          })}
        </div>

        {current < questions.length - 1 ? (
          <button
            onClick={() => setCurrent(c => Math.min(questions.length - 1, c + 1))}
            className="btn-outline px-4 py-2 text-sm"
          >
            Next →
          </button>
        ) : (
          <button
            onClick={finishTest}
            className="btn-secondary px-4 py-2 text-sm"
          >
            Finish Test
          </button>
        )}
      </div>

      {allAnswered && (
        <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-3 text-center text-sm text-green-700">
          All questions answered! {' '}
          <button onClick={finishTest} className="font-bold underline">See Results</button>
        </div>
      )}
    </div>
  )
}
