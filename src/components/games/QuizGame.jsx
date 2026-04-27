import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { quizQuestions } from '../../data/games'

export default function QuizGame({ onComplete }) {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const [showReaction, setShowReaction] = useState(false)
  const [finished, setFinished] = useState(false)

  const q = quizQuestions[current]

  const handleAnswer = (index) => {
    if (selected !== null) return
    setSelected(index)
    const correct = index === q.correct
    if (correct) setScore(s => s + 1)
    setShowReaction(true)

    setTimeout(() => {
      setShowReaction(false)
      setSelected(null)
      if (current + 1 >= quizQuestions.length) {
        setFinished(true)
        if (correct || score + 1 >= 3) onComplete?.()
      } else {
        setCurrent(c => c + 1)
      }
    }, 2000)
  }

  if (finished) {
    const percent = Math.round((score / quizQuestions.length) * 100)
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
      >
        <div className="text-5xl mb-4">{percent >= 80 ? '🥺' : percent >= 60 ? '😊' : '😅'}</div>
        <h3 className="text-2xl font-light text-white mb-2">
          {score} / {quizQuestions.length} correct
        </h3>
        <p className="text-white/50 text-sm mb-6">
          {percent >= 80
            ? "You know me so well it's scary 💜"
            : percent >= 60
            ? "Pretty good… but there's more to learn 😌"
            : "We need to talk more 😭"}
        </p>
        {percent >= 60 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="px-4 py-3 rounded-2xl text-sm text-pink-300 border border-pink-400/30 bg-pink-400/5 max-w-xs mx-auto"
          >
            🔓 Secret message unlocked! Scroll down to read it.
          </motion.div>
        )}
      </motion.div>
    )
  }

  return (
    <div>
      {/* Progress */}
      <div className="flex gap-1.5 mb-6">
        {quizQuestions.map((_, i) => (
          <div
            key={i}
            className="h-1 flex-1 rounded-full transition-all duration-500"
            style={{
              background: i < current
                ? '#ec4899'
                : i === current
                ? '#f9a8d4'
                : 'rgba(255,255,255,0.1)'
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.35 }}
        >
          <p className="text-xs text-pink-400/60 tracking-widest uppercase mb-3">
            Question {current + 1} of {quizQuestions.length}
          </p>
          <h3 className="text-xl text-white font-light leading-snug mb-6">
            {q.question}
          </h3>

          <div className="grid grid-cols-1 gap-3">
            {q.options.map((opt, i) => {
              const isSelected = selected === i
              const isCorrect = i === q.correct
              const showResult = selected !== null

              let borderColor = 'rgba(255,255,255,0.1)'
              let bg = 'rgba(255,255,255,0.03)'
              let textColor = 'rgba(255,255,255,0.7)'

              if (showResult) {
                if (isCorrect) { borderColor = '#10b981'; bg = 'rgba(16,185,129,0.1)'; textColor = '#6ee7b7' }
                else if (isSelected) { borderColor = '#ef4444'; bg = 'rgba(239,68,68,0.1)'; textColor = '#fca5a5' }
              } else if (isSelected) {
                borderColor = '#ec4899'
                bg = 'rgba(236,72,153,0.1)'
              }

              return (
                <motion.button
                  key={i}
                  whileHover={selected === null ? { scale: 1.02 } : {}}
                  whileTap={selected === null ? { scale: 0.98 } : {}}
                  onClick={() => handleAnswer(i)}
                  className="text-left px-4 py-3 rounded-2xl text-sm transition-all duration-300"
                  style={{ border: `1px solid ${borderColor}`, background: bg, color: textColor }}
                >
                  {opt}
                </motion.button>
              )
            })}
          </div>

          <AnimatePresence>
            {showReaction && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 text-sm text-white/60 italic text-center"
              >
                {q.reaction}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}