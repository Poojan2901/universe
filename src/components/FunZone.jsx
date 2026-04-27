import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import QuizGame from './games/QuizGame'
import CardGame from './games/CardGame'
import SecretReveal from './games/SecretReveal'

const tabs = [
  { id: 'quiz',  label: '❤️ Do You Know Me?',   desc: 'Answer questions about me' },
  { id: 'cards', label: '🧠 Memory Game',        desc: 'Match the pairs' },
]

export default function FunZone() {
  const [activeTab, setActiveTab] = useState('quiz')
  const [unlockedCount, setUnlockedCount] = useState(0)

  const handleUnlock = () => setUnlockedCount(c => Math.min(c + 1, 2))

  return (
    <section className="relative bg-black min-h-screen px-6 py-24 overflow-hidden">

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.06) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="text-pink-400/60 text-xs tracking-widest uppercase mb-4">
            ✦ Fun Zone ✦
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
            Let's play 🎮
          </h2>
          <p className="text-white/30 text-sm">
            Win games, unlock secrets 🔓
          </p>
        </motion.div>

        {/* Tab selector */}
        <div className="flex gap-3 mb-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex-1 py-3 px-4 rounded-2xl text-sm transition-all duration-300 text-left"
              style={{
                background: activeTab === tab.id
                  ? 'rgba(236,72,153,0.12)'
                  : 'rgba(255,255,255,0.03)',
                border: `1px solid ${activeTab === tab.id
                  ? 'rgba(236,72,153,0.35)'
                  : 'rgba(255,255,255,0.08)'}`,
                color: activeTab === tab.id ? '#f9a8d4' : 'rgba(255,255,255,0.4)',
              }}
            >
              <div className="font-medium text-xs mb-0.5">{tab.label}</div>
              <div className="text-xs opacity-60">{tab.desc}</div>
            </button>
          ))}
        </div>

        {/* Game panel */}
        <motion.div
          className="rounded-3xl p-6"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'quiz' && (
                <QuizGame onComplete={handleUnlock} />
              )}
              {activeTab === 'cards' && (
                <CardGame onComplete={handleUnlock} />
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Secret reveal */}
        <SecretReveal unlockedCount={unlockedCount} />

      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-black pointer-events-none" />
    </section>
  )
}